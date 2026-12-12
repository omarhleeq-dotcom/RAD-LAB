-- Promoted from supabase/staged/single-student-v2.sql (RAD-107/RAD-108).
begin;
set local lock_timeout = '5s';
set local statement_timeout = '30s';

do $$ begin
  if to_regclass('assess.assignment_windows') is null
     or to_regprocedure('assess.quiz_recipient_v1(uuid)') is null then
    raise exception 'RAD-105 migrations required before assigning single student v2' using errcode = '55000';
  end if;
end $$;

create or replace function assess.assign_student_v2(p_draft uuid, p_revision integer, p_student uuid, p_operation uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  version_id_to_assign uuid;
  opened_at timestamptz;
begin
  perform pg_advisory_xact_lock(hashtextextended('rad062-capacity', 0));
  perform assess.scope_enter_v1(true);
  if not public.is_owner() then
    raise exception 'owner required' using errcode = '42501';
  end if;
  if p_operation is null then
    raise exception 'operation required' using errcode = '22023';
  end if;

  -- Use the same installed publication and revision digest as quiz_publish_v1.
  select v.id into version_id_to_assign
  from assess.authoring_publication_links l
  join assess.authoring_revisions r on r.draft_id = l.draft_id
    and r.revision = l.draft_revision and r.digest = l.source_digest
  join assess.versions v on v.id = l.version_id
  join assess.publications pub on pub.version_id = v.id
  join assess.content_submissions c on c.version_id = v.id and c.state = 'installed'
  where l.draft_id = p_draft and l.draft_revision = p_revision
    and v.schema_version = 2 and v.available
  for share of l, r, v, pub, c;
  if not found then
    raise exception 'installed reviewed revision required' using errcode = '55000';
  end if;

  lock table assess.consents in share mode;
  perform 1 from public.profiles where user_id = p_student
    and assess.quiz_recipient_v1(p_student) for share;
  if not found then
    raise exception 'eligible student required' using errcode = '42501';
  end if;

  if exists (select 1 from assess.assignments where id = p_operation) then
    if exists (
      select 1 from assess.assignments a
      join assess.assignment_windows w on w.assignment_id = a.id
      join assess.targets t on t.assignment_id = a.id
      where a.id = p_operation and a.owner_id = auth.uid()
        and a.audience = 'groups' and a.version_id = version_id_to_assign
      group by a.id having count(*) = 1 and bool_and(t.user_id = p_student)
    ) then
      return p_operation;
    end if;
    raise exception 'operation already used' using errcode = '23505';
  end if;

  insert into assess.assignments(id, owner_id, version_id, audience)
    values (p_operation, auth.uid(), version_id_to_assign, 'groups');
  insert into assess.targets(assignment_id, user_id) values (p_operation, p_student);
  opened_at := clock_timestamp();
  insert into assess.assignment_windows(assignment_id, opens_at, closes_at)
    values (p_operation, opened_at, opened_at + interval '2 hours');
  perform assess.s2_audit_v1('window', jsonb_build_object('assignmentId', p_operation,
    'opensAt', opened_at, 'closesAt', opened_at + interval '2 hours'));
  return p_operation;
end $$;

revoke all on function assess.assign_student_v2(uuid, integer, uuid, uuid)
  from public, anon, authenticated, service_role, assess_worker, assess_authoring_bridge;
do $$ begin
  if exists(select 1 from pg_roles where rolname = 'assess_grading_worker') then
    revoke all on function assess.assign_student_v2(uuid, integer, uuid, uuid) from assess_grading_worker;
  end if;
end $$;
grant execute on function assess.assign_student_v2(uuid, integer, uuid, uuid) to authenticated;
commit;

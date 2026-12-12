-- Owner-only v2 authoring drafts page for in-app installation (RAD-108).
begin;
set local lock_timeout = '5s';
set local statement_timeout = '30s';

do $$ begin
  if to_regprocedure('assess.install_draft_v2(uuid,integer)') is null then
    raise exception 'RAD-107 install_draft_v2 migration required before RAD-108 drafts page' using errcode = '55000';
  end if;
end $$;

create or replace function assess.selfservice_drafts_page_v1(p_after uuid default null, p_limit integer default 50)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  rows jsonb;
  ts timestamptz;
begin
  perform assess.scope_enter_v1(false);
  if not exists(
    select 1 from assess.consents
    where user_id = auth.uid() and version = 'assess-written-2026-11-02-v3'
  ) or not exists(
    select 1 from public.profiles
    where user_id = auth.uid() and consent_version is not null and consented_at is not null
  ) then
    raise exception 'consent required' using errcode = '42501';
  end if;
  if not public.is_owner() then
    raise exception 'owner required' using errcode = '42501';
  end if;
  if p_limit is null or p_limit not between 1 and 100 then
    raise exception 'invalid page' using errcode = '22023';
  end if;

  ts := clock_timestamp();
  select coalesce(jsonb_agg(to_jsonb(q) order by q.id), '[]'::jsonb) into rows from (
    select
      d.id,
      d.revision,
      coalesce(d.document->>'name', '') as name,
      d.track,
      case
        when coalesce(d.document->'policy'->>'durationSeconds', '') ~ '^[1-9][0-9]*$'
             and (d.document->'policy'->>'durationSeconds')::integer between 1 and 604800
        then (d.document->'policy'->>'durationSeconds')::integer
        else null
      end as "durationSeconds",
      case
        when jsonb_typeof(d.document->'items') = 'array' then jsonb_array_length(d.document->'items')
        else 0
      end as "itemCount",
      (
        d.track = 'mixed'
        and d.refs = '[]'::jsonb
        and r.draft_id is not null
        and r.document = d.document
        and r.refs = d.refs
        and coalesce(d.document->'policy'->>'durationSeconds', '') ~ '^[1-9][0-9]*$'
        and (d.document->'policy'->>'durationSeconds')::integer between 1 and 604800
        and coalesce(d.document->'policy'->>'maxAttempts', '') ~ '^[1-9][0-9]*$'
        and (d.document->'policy'->>'maxAttempts')::integer between 1 and 1000
        and coalesce(d.document->'policy'->>'gradeVisibility', '') in ('hidden', 'after-submission')
        and jsonb_typeof(d.document->'items') = 'array'
        and jsonb_array_length(d.document->'items') > 0
        and not exists(
          select 1 from jsonb_array_elements(d.document->'items') it
          where coalesce(it->>'type', '') not in ('single-choice', 'written-answer')
        )
      ) as "directInstallable",
      inst.version_id as "installedVersionId"
    from assess.authoring_drafts d
    left join assess.authoring_revisions r
      on r.draft_id = d.id and r.revision = d.revision
    left join lateral (
      select v.id as version_id
      from assess.authoring_publication_links l
      join assess.versions v on v.id = l.version_id and v.available and v.schema_version = 2
      join assess.content_submissions c on c.version_id = v.id and c.state = 'installed'
      where l.draft_id = d.id and l.draft_revision = d.revision and l.source_digest = r.digest
      limit 1
    ) inst on true
    where d.writer_id is not null
      and d.document->>'schemaVersion' = '2'
      and (p_after is null or d.id > p_after)
    order by d.id
    limit p_limit
  ) q;

  return jsonb_build_object(
    'version', 1,
    'rows', rows,
    'serverTime', ts,
    'next', case when jsonb_array_length(rows) = p_limit then rows->-1->>'id' else null end
  );
end $$;

revoke all on function assess.selfservice_drafts_page_v1(uuid, integer)
  from public, anon, authenticated, service_role, assess_worker, assess_authoring_bridge;
do $$ begin
  if exists(select 1 from pg_roles where rolname = 'assess_grading_worker') then
    revoke all on function assess.selfservice_drafts_page_v1(uuid, integer) from assess_grading_worker;
  end if;
end $$;
grant execute on function assess.selfservice_drafts_page_v1(uuid, integer) to authenticated;
notify pgrst, 'reload schema';
commit;

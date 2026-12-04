-- Add the signed-in, read-only REST readiness endpoint after the original six migrations.
begin;
set local lock_timeout='5s';
set local statement_timeout='30s';
set local search_path='';
do $pre$ begin
 if not coalesce((select count(*)=1 and bool_and(singleton and not enabled) from assess.launch_gate),false)
    or to_regprocedure('assess.worker_health_v2()') is null
 then raise exception 'RAD105 REST readiness requires the closed S4 schema' using errcode='55000'; end if;
end $pre$;

create function assess.selfservice_rest_ready_v1() returns jsonb
language sql stable security invoker set search_path='' as $$
 with required(signature,arguments) as (values
  ('assignment_close_v2(uuid,integer)',array['p_assignment','p_revision']),
  ('assignment_schedule_v2(uuid,integer,timestamptz,timestamptz)',array['p_assignment','p_revision','p_opens','p_closes']),
  ('assignment_status_v1(uuid,uuid,integer)',array['p_assignment','p_after','p_limit']),
  ('attempt_eligibility_page_v1(uuid,uuid,integer)',array['p_assignment','p_after','p_limit']),
  ('command_v2(uuid,uuid,integer,jsonb)',array['p_session','p_operation','p_revision','p_action']),
  ('extra_time_v1(uuid,uuid,integer)',array['p_assignment','p_student','p_seconds']),
  ('history_page_v2(uuid,integer)',array['p_after','p_limit']),
  ('new_attempt_v1(uuid,uuid)',array['p_assignment','p_session']),
  ('owner_resume_v1(text)',array['p_confirm']),
  ('pool_recommendation_v1(uuid)',array['p_version']),
  ('quiz_capability_v1()',array[]::text[]),
  ('quiz_close_v1(uuid,integer)',array['p_assignment','p_revision']),
  ('quiz_permission_v1(uuid,boolean)',array['p_supervisor','p_enabled']),
  ('quiz_permissions_v1(uuid,integer)',array['p_after','p_limit']),
  ('quiz_publish_v1(uuid,uuid,timestamptz,timestamptz)',array['p_version','p_operation','p_opens','p_closes']),
  ('read_mixed_session_v2(uuid)',array['p_session']),
  ('read_practical_session_v2(uuid)',array['p_session']),
  ('selfservice_metadata_page_v1(text,uuid,integer)',array['p_kind','p_after','p_limit']),
  ('start_v2(uuid,uuid)',array['p_assignment','p_operation']),
  ('student_exams_page_v1(uuid,integer)',array['p_after','p_limit']),
  ('witness_accept_v1(text)',array['p_confirm'])
 )
 select jsonb_build_object('version',1,'routes',coalesce(jsonb_agg(p.proname order by p.proname),'[]'::jsonb))
 from required r
 join pg_proc p on p.oid=to_regprocedure('assess.'||r.signature)
 where current_user='authenticated' and auth.uid() is not null and p.prokind='f'
   and coalesce(p.proargnames,array[]::text[])=r.arguments
   and has_function_privilege(p.oid,'EXECUTE')
   and not exists(select from pg_proc other where other.pronamespace=p.pronamespace
                  and other.proname=p.proname and other.oid<>p.oid)
$$;
revoke all on function assess.selfservice_rest_ready_v1() from public,anon,authenticated,service_role,assess_worker,assess_authoring_bridge;
grant execute on function assess.selfservice_rest_ready_v1() to authenticated;
notify pgrst, 'reload schema';
commit;

-- Promoted from supabase/staged/install-candidate-v2.sql (RAD-107/RAD-108).
begin;
set local lock_timeout = '5s';
set local statement_timeout = '30s';

do $$ begin
  if to_regclass('assess.content_candidates_v2') is null
     or to_regclass('assess.assignment_windows') is null
     or to_regprocedure('assess.random_pool_maximum_v1(jsonb,jsonb,jsonb)') is null then
    raise exception 'RAD-062 and RAD-105 migrations required before installing staged v2 installer' using errcode = '55000';
  end if;
end $$;

create or replace function assess.install_candidate_v2(p_candidate uuid, p_specs jsonb default null, p_views jsonb default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_cand assess.content_candidates_v2;
  v_draft assess.authoring_drafts;
  v_rev assess.authoring_revisions;
  v_a jsonb;
  v_pub_item jsonb;
  v_key_item jsonb;
  v_rev_item jsonb;
  v_prov_row assess.authoring_provenance_v2;
  v_item_id text;
  v_item_type text;
  v_item_prov jsonb;
  v_hydrated_keys jsonb := '[]'::jsonb;
  v_specs jsonb := '{}'::jsonb;
  v_pub_doc jsonb;
  v_link assess.authoring_publication_links;
  v_version_id uuid;
  v_item_count integer;
  v_idx integer;
  v_expected_max numeric;
begin
  perform pg_advisory_xact_lock(hashtextextended('rad062-capacity', 0));
  perform assess.scope_enter_v1(true);
  if not public.is_owner() then
    raise exception 'owner required' using errcode = '42501';
  end if;
  if p_candidate is null then
    raise exception 'candidate required' using errcode = '22023';
  end if;

  select * into v_cand from assess.content_candidates_v2 where id = p_candidate for update;
  if v_cand.id is null then
    raise exception 'candidate not found' using errcode = '55000';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('rad062-draft:' || v_cand.draft_id::text, 0));

  select * into v_draft from assess.authoring_drafts where id = v_cand.draft_id for share;
  if v_draft.id is null or v_draft.writer_id is null or v_draft.document->>'schemaVersion' is distinct from '2' then
    raise exception 'v2 draft author required' using errcode = '55000';
  end if;
  select * into v_rev from assess.authoring_revisions
    where draft_id = v_cand.draft_id and revision = v_cand.revision for share;
  if v_rev.draft_id is null or v_rev.digest is distinct from v_cand.source_digest then
    raise exception 'revision digest mismatch' using errcode = '40001';
  end if;

  v_a := v_cand.document->'assessment';
  if v_cand.document->>'schemaVersion' is distinct from '2'
     or exists(select 1 from jsonb_object_keys(v_cand.document) v_f where v_f not in ('schemaVersion', 'assessment', 'itemMarks', 'privateItems'))
     or v_a is null or jsonb_typeof(v_a) is distinct from 'object'
     or v_a->>'schemaVersion' is distinct from '2'
     or exists(select 1 from jsonb_object_keys(v_a) v_f where v_f not in ('schemaVersion', 'ref', 'name', 'policy', 'maximum', 'track', 'items', 'randomPool'))
     or v_a->'ref' is distinct from jsonb_build_object('id', v_cand.draft_id, 'version', v_cand.revision::text)
     or v_a->>'track' is distinct from v_draft.track
     or v_draft.track not in ('mixed', 'full-practical')
     or length(btrim(coalesce(v_a->>'name', ''))) not between 1 and 200
     or v_a->'name' is distinct from v_rev.document->'name'
     or v_a->'policy' is distinct from v_rev.document->'policy'
     or v_a->'randomPool' is distinct from v_rev.document->'randomPool' then
    raise exception 'invalid v2 candidate metadata' using errcode = '22023';
  end if;

  if coalesce(v_a->'policy'->>'durationSeconds', '') !~ '^[1-9][0-9]*$'
     or (v_a->'policy'->>'durationSeconds')::integer not between 1 and 604800
     or coalesce(v_a->'policy'->>'maxAttempts', '') !~ '^[1-9][0-9]*$'
     or (v_a->'policy'->>'maxAttempts')::integer not between 1 and 1000
     or coalesce(v_a->'policy'->>'gradeVisibility', '') not in ('hidden', 'after-submission') then
    raise exception 'valid timed policy required' using errcode = '22023';
  end if;

  if exists(select 1 from assess.versions where assessment_id = v_cand.draft_id and owner_id <> v_draft.writer_id) then
    raise exception 'assessment owner mismatch' using errcode = '42501';
  end if;

  if p_specs is not null and jsonb_typeof(p_specs) is distinct from 'object' then
    raise exception 'invalid specs object' using errcode = '22023';
  end if;
  if p_views is not null and jsonb_typeof(p_views) is distinct from 'object' then
    raise exception 'invalid views object' using errcode = '22023';
  end if;
  if v_draft.track = 'mixed' and p_views is not null then
    raise exception 'mixed views denied' using errcode = '22023';
  end if;
  if v_draft.track = 'full-practical' and (p_views is null or pg_column_size(p_views) > 2000000) then
    raise exception 'practical views required' using errcode = '22023';
  end if;

  if jsonb_typeof(v_a->'items') is distinct from 'array'
     or jsonb_typeof(v_cand.document->'privateItems') is distinct from 'array'
     or jsonb_typeof(v_cand.document->'itemMarks') is distinct from 'array'
     or jsonb_typeof(v_rev.document->'items') is distinct from 'array' then
    raise exception 'invalid candidate arrays' using errcode = '22023';
  end if;

  v_item_count := jsonb_array_length(v_a->'items');
  if v_item_count = 0
     or jsonb_array_length(v_cand.document->'privateItems') <> v_item_count
     or jsonb_array_length(v_cand.document->'itemMarks') <> v_item_count
     or jsonb_array_length(v_rev.document->'items') <> v_item_count then
    raise exception 'item count mismatch' using errcode = '22023';
  end if;

  v_expected_max := assess.random_pool_maximum_v1(v_a->'randomPool', v_a->'items', v_cand.document->'itemMarks');
  if coalesce(v_a->>'maximum', '') !~ '^(0|[1-9][0-9]{0,8})(\.[0-9]{1,6})?$'
     or (v_a->>'maximum')::numeric is distinct from v_expected_max then
    raise exception 'pool maximum mismatch' using errcode = '22023';
  end if;

  for v_idx in 0 .. v_item_count - 1 loop
    v_pub_item := v_a->'items'->v_idx;
    v_key_item := v_cand.document->'privateItems'->v_idx;
    v_rev_item := v_rev.document->'items'->v_idx;
    v_item_id := v_rev_item->>'id';
    v_item_type := v_rev_item->>'type';

    if v_pub_item->'ref' is distinct from jsonb_build_object('id', v_item_id, 'version', v_cand.revision::text)
       or v_key_item->'ref' is distinct from v_pub_item->'ref'
       or (v_cand.document->'itemMarks'->v_idx->'item') is distinct from v_pub_item->'ref'
       or v_pub_item->>'type' is distinct from v_item_type
       or v_key_item->>'type' is distinct from v_item_type then
      raise exception 'candidate item identity mismatch' using errcode = '22023';
    end if;

    select * into v_prov_row from assess.authoring_provenance_v2
      where draft_id = v_cand.draft_id and revision = v_cand.revision and item_id = v_item_id for share;
    if v_prov_row.draft_id is null then
      raise exception 'item provenance missing' using errcode = '55000';
    end if;

    if v_item_type in ('single-choice', 'written-answer') then
      v_item_prov := (v_rev_item->'provenance') || jsonb_build_object('authorDisplayName', null);
      perform assess.validate_provenance_v2(v_item_prov, v_item_type, false);
      v_hydrated_keys := v_hydrated_keys || jsonb_build_array(v_key_item || jsonb_build_object('provenance', v_item_prov));
      if p_specs is not null and p_specs ? v_item_id and p_specs->v_item_id is distinct from '{}'::jsonb then
        raise exception 'invalid non-simulator spec' using errcode = '22023';
      end if;
      v_specs := v_specs || jsonb_build_object(v_item_id, '{}'::jsonb);
    elsif v_item_type in ('simulator-part', 'full-practical') then
      if v_prov_row.reviewed_key is null or v_prov_row.reviewed_by is null or v_prov_row.reviewed_at is null then
        raise exception 'real pinned simulator review required' using errcode = '55000';
      end if;
      if p_specs is null or not (p_specs ? v_item_id) or jsonb_typeof(p_specs->v_item_id) is distinct from 'object' then
        raise exception 'simulator specs required' using errcode = '22023';
      end if;
      if v_item_type = 'full-practical' and (p_views is null or not (p_views ? v_item_id) or jsonb_typeof(p_views->v_item_id) is distinct from 'object') then
        raise exception 'practical view required' using errcode = '22023';
      end if;
      if v_key_item is distinct from (v_prov_row.reviewed_key - 'provenance') then
        raise exception 'pinned simulator key mismatch' using errcode = '22023';
      end if;
      v_item_prov := jsonb_set(
        v_prov_row.reviewed_key->'provenance',
        '{review}',
        (v_prov_row.reviewed_key->'provenance'->'review') || jsonb_build_object('reviewedBy', v_prov_row.reviewed_by, 'reviewedAt', v_prov_row.reviewed_at)
      );
      perform assess.validate_provenance_v2(v_item_prov, v_item_type, false);
      v_hydrated_keys := v_hydrated_keys || jsonb_build_array(v_key_item || jsonb_build_object('provenance', v_item_prov));
      v_specs := v_specs || jsonb_build_object(v_item_id, p_specs->v_item_id);
    else
      raise exception 'unsupported item' using errcode = '22023';
    end if;
  end loop;

  if p_specs is not null and exists(select 1 from jsonb_object_keys(p_specs) v_k where not (v_specs ? v_k)) then
    raise exception 'unknown spec key' using errcode = '22023';
  end if;
  if v_draft.track = 'full-practical' and exists(select 1 from jsonb_object_keys(p_views) v_k where not (v_specs ? v_k)) then
    raise exception 'unknown view key' using errcode = '22023';
  end if;

  v_pub_doc := jsonb_set(v_cand.document, '{privateItems}', v_hydrated_keys);
  if octet_length(v_pub_doc::text) > 2000000 or pg_column_size(v_pub_doc) > 2000000 then
    raise exception 'publication limit' using errcode = '22023';
  end if;

  select * into v_link from assess.authoring_publication_links
    where draft_id = v_cand.draft_id and draft_revision = v_cand.revision for share;
  if v_link.version_id is not null then
    if v_link.source_digest = v_cand.source_digest
       and exists(
         select 1 from assess.versions v
         join assess.publications p on p.version_id = v.id
         join assess.content_submissions c on c.version_id = v.id and c.state = 'installed'
         where v.id = v_link.version_id and v.owner_id = v_draft.writer_id
           and v.assessment_id = v_cand.draft_id and v.version = v_cand.revision::text
           and v.track = v_draft.track and v.schema_version = 2 and v.available
           and p.document = v_pub_doc and p.specs = v_specs
           and (v_draft.track <> 'full-practical' or exists(
             select 1 from assess.practical_presentations pp where pp.version_id = v.id and pp.views = p_views
           ))
       ) then
      return v_link.version_id;
    end if;
    raise exception 'publication link conflict' using errcode = '40001';
  end if;

  if exists(select 1 from assess.versions where assessment_id = v_cand.draft_id and version = v_cand.revision::text) then
    raise exception 'version already exists' using errcode = '40001';
  end if;

  insert into assess.versions(owner_id, assessment_id, version, name, track, schema_version, available)
    values(v_draft.writer_id, v_cand.draft_id, v_cand.revision::text, v_a->>'name', v_draft.track, 2, true)
    returning id into v_version_id;
  insert into assess.publications(version_id, document, specs)
    values(v_version_id, v_pub_doc, v_specs);
  if v_draft.track = 'full-practical' then
    insert into assess.practical_presentations(version_id, views)
      values(v_version_id, p_views);
  end if;
  insert into assess.content_submissions(version_id, document, state)
    values(v_version_id, null, 'installed');
  insert into assess.authoring_publication_links(version_id, draft_id, draft_revision, source_digest)
    values(v_version_id, v_cand.draft_id, v_cand.revision, v_cand.source_digest);
  return v_version_id;
end $$;

create or replace function assess.install_draft_v2(p_draft uuid, p_revision integer)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_draft assess.authoring_drafts;
  v_rev assess.authoring_revisions;
  v_item jsonb;
  v_prov assess.authoring_provenance_v2;
  v_ref jsonb;
  v_pub_item jsonb;
  v_pub_items jsonb := '[]'::jsonb;
  v_marks jsonb := '[]'::jsonb;
  v_keys jsonb := '[]'::jsonb;
  v_key jsonb;
  v_max numeric;
  v_scale integer := 0;
  v_opt jsonb;
  v_assessment jsonb;
  v_cand_doc jsonb;
  v_cand_id uuid;
begin
  perform pg_advisory_xact_lock(hashtextextended('rad062-capacity', 0));
  perform assess.scope_enter_v1(true);
  if not public.is_owner() then
    raise exception 'owner required' using errcode = '42501';
  end if;
  if p_draft is null or p_revision is null or p_revision not between 1 and 100 then
    raise exception 'invalid draft revision' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('rad062-draft:' || p_draft::text, 0));
  select * into v_draft from assess.authoring_drafts where id = p_draft for update;
  if v_draft.id is null or v_draft.writer_id is null or v_draft.document->>'schemaVersion' is distinct from '2' then
    raise exception 'v2 draft not found' using errcode = '55000';
  end if;
  if v_draft.revision is distinct from p_revision then
    raise exception 'draft changed' using errcode = '40001';
  end if;

  select * into v_rev from assess.authoring_revisions
    where draft_id = v_draft.id and revision = v_draft.revision for share;
  if v_rev.draft_id is null or v_rev.document is distinct from v_draft.document or v_rev.refs is distinct from v_draft.refs then
    raise exception 'revision changed' using errcode = '40001';
  end if;

  perform assess.validate_draft_v2(v_rev.document, v_rev.refs);
  if v_draft.track <> 'mixed' or v_rev.refs is distinct from '[]'::jsonb then
    raise exception 'simulator items require bridge staging' using errcode = '55000';
  end if;
  if jsonb_array_length(v_rev.document->'items') = 0 then
    raise exception 'empty draft items' using errcode = '22023';
  end if;
  if coalesce(v_rev.document->'policy'->>'durationSeconds', '') !~ '^[1-9][0-9]*$'
     or (v_rev.document->'policy'->>'durationSeconds')::integer not between 1 and 604800
     or coalesce(v_rev.document->'policy'->>'maxAttempts', '') !~ '^[1-9][0-9]*$'
     or (v_rev.document->'policy'->>'maxAttempts')::integer not between 1 and 1000
     or coalesce(v_rev.document->'policy'->>'gradeVisibility', '') not in ('hidden', 'after-submission') then
    raise exception 'valid timed policy required' using errcode = '22023';
  end if;

  for v_item in select value from jsonb_array_elements(v_rev.document->'items') loop
    if v_item->>'type' not in ('single-choice', 'written-answer') then
      raise exception 'simulator items require bridge staging' using errcode = '55000';
    end if;
    if coalesce(v_item->>'id', '') !~ '^[a-zA-Z0-9][a-zA-Z0-9_.:-]*$'
       or length(v_item->>'id') > 100
       or (v_item->>'id') in ('constructor', 'prototype')
       or jsonb_typeof(v_item->'prompt') is distinct from 'string'
       or length(v_item->>'prompt') > 10000
       or length(btrim(v_item->>'prompt', E' \t\n\r\f\v')) = 0 then
      raise exception 'invalid authored item identity or prompt' using errcode = '22023';
    end if;
    if coalesce(v_item->>'maximum', '') !~ '^(0|[1-9][0-9]{0,8})(\.[0-9]{1,6})?$' then
      raise exception 'invalid decimal points' using errcode = '22023';
    end if;
    v_scale := greatest(v_scale, length(pg_catalog.split_part(v_item->>'maximum', '.', 2)));

    if v_item->>'type' = 'single-choice' then
      if jsonb_typeof(v_item->'options') is distinct from 'array'
         or jsonb_array_length(v_item->'options') not between 2 and 50 then
        raise exception 'invalid single-choice options' using errcode = '22023';
      end if;
      for v_opt in select value from jsonb_array_elements(v_item->'options') loop
        if jsonb_typeof(v_opt) is distinct from 'object'
           or exists(select 1 from jsonb_object_keys(v_opt) v_ok where v_ok not in ('id', 'text'))
           or jsonb_typeof(v_opt->'id') is distinct from 'string'
           or length(v_opt->>'id') not between 1 and 100
           or length(btrim(v_opt->>'id', E' \t\n\r\f\v')) = 0
           or jsonb_typeof(v_opt->'text') is distinct from 'string'
           or length(v_opt->>'text') not between 1 and 5000
           or length(btrim(v_opt->>'text', E' \t\n\r\f\v')) = 0 then
          raise exception 'invalid single-choice option' using errcode = '22023';
        end if;
      end loop;
      if (select count(distinct v_o->>'id') from jsonb_array_elements(v_item->'options') v_o) <> jsonb_array_length(v_item->'options')
         or jsonb_typeof(v_item->'correctOptionId') is distinct from 'string'
         or not exists(select 1 from jsonb_array_elements(v_item->'options') v_o where v_o->>'id' = v_item->>'correctOptionId') then
        raise exception 'invalid single-choice answer key' using errcode = '22023';
      end if;
    end if;

    select * into v_prov from assess.authoring_provenance_v2
      where draft_id = v_draft.id and revision = v_draft.revision and item_id = v_item->>'id' for share;
    if v_prov.draft_id is null then
      raise exception 'item provenance missing' using errcode = '55000';
    end if;
    perform assess.validate_provenance_v2(
      (v_item->'provenance') || jsonb_build_object('authorDisplayName', v_prov.author_display_name),
      v_item->>'type',
      false
    );

    v_ref := jsonb_build_object('id', v_item->>'id', 'version', v_draft.revision::text);
    v_pub_item := jsonb_build_object(
      'schemaVersion', 2,
      'ref', v_ref,
      'prompt', v_item->'prompt',
      'contentLanguage', 'en',
      'type', v_item->'type'
    );
    v_key := jsonb_build_object(
      'schemaVersion', 2,
      'ref', v_ref,
      'type', v_item->'type'
    );
    if v_item->>'type' = 'single-choice' then
      v_pub_item := v_pub_item || jsonb_build_object('options', v_item->'options');
      if v_item ? 'shuffleOptions' then
        v_pub_item := v_pub_item || jsonb_build_object('shuffleOptions', v_item->'shuffleOptions');
      end if;
      v_key := v_key || jsonb_build_object('correctOptionId', v_item->'correctOptionId');
    end if;

    v_pub_items := v_pub_items || jsonb_build_array(v_pub_item);
    v_marks := v_marks || jsonb_build_array(jsonb_build_object('item', v_ref, 'maximum', v_item->'maximum'));
    v_keys := v_keys || jsonb_build_array(v_key);
  end loop;

  v_max := assess.random_pool_maximum_v1(v_rev.document->'randomPool', v_rev.document->'items');
  if v_max is null or v_max <= 0 or v_max >= 1000000000 then
    raise exception 'invalid pool maximum' using errcode = '22023';
  end if;

  v_assessment := jsonb_build_object(
    'schemaVersion', 2,
    'ref', jsonb_build_object('id', v_draft.id, 'version', v_draft.revision::text),
    'name', v_rev.document->'name',
    'policy', v_rev.document->'policy',
    'track', v_rev.document->'track',
    'maximum', pg_catalog.round(v_max, v_scale)::text,
    'items', v_pub_items
  );
  if v_rev.document ? 'randomPool' then
    v_assessment := v_assessment || jsonb_build_object('randomPool', v_rev.document->'randomPool');
  end if;
  v_cand_doc := jsonb_build_object(
    'schemaVersion', 2,
    'assessment', v_assessment,
    'itemMarks', v_marks,
    'privateItems', v_keys
  );

  select id into v_cand_id from assess.content_candidates_v2
    where draft_id = v_draft.id and revision = v_draft.revision for update;
  if v_cand_id is not null then
    if not exists(
      select 1 from assess.content_candidates_v2
      where id = v_cand_id and document = v_cand_doc and source_digest = v_rev.digest
    ) then
      raise exception 'candidate changed' using errcode = '40001';
    end if;
  else
    insert into assess.content_candidates_v2(draft_id, revision, source_digest, document)
      values(v_draft.id, v_draft.revision, v_rev.digest, v_cand_doc)
      returning id into v_cand_id;
  end if;

  return assess.install_candidate_v2(v_cand_id);
end $$;

revoke all on function assess.install_candidate_v2(uuid, jsonb, jsonb), assess.install_draft_v2(uuid, integer)
  from public, anon, authenticated, service_role, assess_worker, assess_authoring_bridge;
do $$ begin
  if exists(select 1 from pg_roles where rolname = 'assess_grading_worker') then
    revoke all on function assess.install_candidate_v2(uuid, jsonb, jsonb), assess.install_draft_v2(uuid, integer) from assess_grading_worker;
  end if;
end $$;
grant execute on function assess.install_candidate_v2(uuid, jsonb, jsonb), assess.install_draft_v2(uuid, integer) to authenticated;
commit;

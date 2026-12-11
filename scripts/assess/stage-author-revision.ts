import type { BridgeConnection } from '../../src/features/assess/server-authoring-bridge-postgres';
import { postgresAuthoringBridgeV2 } from '../../src/features/assess/server-authoring-bridge-v2-postgres';
import { authoringBridgeV2, publicationFromDraftV2 } from '../../src/features/assess/server-authoring-bridge-v2';
import { validatePublicationV2 } from '../../src/features/assess/server-validation-v2';
import { localPartCatalog } from '../../src/features/authoring-review/catalog';

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

async function resolveOwnerDraft(connect: () => Promise<BridgeConnection>, owner: string, draft: string) {
  if (!uuid.test(owner)) throw Error('owner_required');
  const lookup = await connect();
  try {
    await lookup.query('begin read only');
    let ok = false;
    try {
      await lookup.query('set local role authenticated');
      await lookup.query("select set_config('request.jwt.claim.sub', $1, true)", [owner]);
      const check = await lookup.query<{ ok: boolean }>('select public.is_owner() ok');
      ok = check.rows[0]?.ok === true;
      await lookup.query('commit');
    } catch (error) {
      await lookup.query('rollback').catch(() => {});
      throw error;
    }
    if (!ok) throw Error('owner_required');
    const { rows } = await lookup.query<{ writer_id: string | null; group_id: string }>(
      'select writer_id, group_id from assess.authoring_drafts where id = $1',
      [draft]
    );
    if (!rows[0] || !rows[0].writer_id) throw Error('draft_not_found');
    return { author: rows[0].writer_id, group: rows[0].group_id };
  } finally {
    await lookup.end();
  }
}

export async function stageCandidate(connect: () => Promise<BridgeConnection>, owner: string, draft: string, revision: number) {
  // Verify the caller is an approved owner, then discover the draft's bound author/group.
  // The bridge locks and checks the group, author and current revision again.
  const { author, group } = await resolveOwnerDraft(connect, owner, draft);
  const port = postgresAuthoringBridgeV2(connect, author, group);
  return (await authoringBridgeV2(port, localPartCatalog()).stage(draft, revision)).candidate;
}

export async function stageAndInstallCandidate(connect: () => Promise<BridgeConnection>, owner: string, draft: string, revision: number) {
  if (!uuid.test(draft) || !Number.isSafeInteger(revision) || revision < 1 || revision > 100) {
    throw Error('invalid_authoring_revision');
  }
  const { author, group } = await resolveOwnerDraft(connect, owner, draft);
  const parts = localPartCatalog();
  const port = postgresAuthoringBridgeV2(connect, author, group);
  const { candidate, specs } = await port.transaction(draft, revision, async (stored, submit) => {
    if (stored.snapshot.document.id !== draft || stored.snapshot.document.revision !== revision) {
      throw Error('authoring_revision_changed');
    }
    const publication = publicationFromDraftV2(stored, parts);
    const validated = validatePublicationV2(publication);
    const candidateId = await submit(publication);
    return { candidate: candidateId, specs: validated.specs };
  });

  const installer = await connect();
  try {
    await installer.query('begin');
    try {
      await installer.query('set local role authenticated');
      await installer.query("select set_config('request.jwt.claim.sub', $1, true)", [owner]);
      const { rows } = await installer.query<{ v: string }>(
        'select assess.install_candidate_v2($1, $2, null) v',
        [candidate, JSON.stringify(specs)]
      );
      await installer.query('commit');
      return { candidate, version: rows[0]!.v };
    } catch (error) {
      await installer.query('rollback').catch(() => {});
      throw error;
    }
  } finally {
    await installer.end();
  }
}

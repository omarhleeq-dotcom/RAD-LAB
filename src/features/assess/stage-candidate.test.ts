import { build } from 'esbuild';
import { expect, it } from 'vitest';
import { stageCandidate } from '../../../scripts/assess/stage-author-revision';
import { id, syntheticDraft } from './rad062-test-fixture';
import { selfServiceS3Fixture } from './selfservice-fixture';

it('requires an approved owner session, stages only the named revision, reuses its candidate on retry, and bundles cleanly', async () => {
  const { outputFiles } = await build({
    entryPoints: ['scripts/assess/stage-author-revision.ts'],
    tsconfig: 'tsconfig.json',
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    logLevel: 'silent',
  });
  expect(outputFiles[0]?.contents.byteLength).toBeGreaterThan(0);

  const db = await selfServiceS3Fixture();
  try {
    const draft = syntheticDraft(80);
    draft.name = 'Test 3';
    for (let n = 0; n < 3; n++) {
      draft.revision = n;
      await db.save(draft);
    }
    const stage = (actor: number, draftId: string, revision: number) =>
      stageCandidate(() => db.connect(), id(actor), draftId, revision);

    // Neither the student nor the supervisor/author token is accepted; only the owner is authorized.
    await expect(stage(3, draft.id, 3)).rejects.toThrow('owner_required');
    await expect(stage(2, draft.id, 3)).rejects.toThrow('owner_required');
    await expect(stage(1, id(99), 3)).rejects.toThrow('draft_not_found');
    await expect(stage(1, draft.id, 2)).rejects.toMatchObject({ code: '40001' });

    const candidate = await stage(1, draft.id, 3);
    expect(await stage(1, draft.id, 3)).toBe(candidate);
    const rows = (await db.admin.query('select id, revision from assess.content_candidates_v2 where draft_id=$1', [draft.id])).rows;
    expect(rows).toEqual([{ id: candidate, revision: 3 }]);
    expect((await db.admin.query('select id from assess.versions where assessment_id=$1', [draft.id])).rowCount).toBe(0);
  } finally {
    await db.close();
  }
}, 300000);

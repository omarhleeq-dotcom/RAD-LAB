import { expect, it } from 'vitest';
import { stageCandidate } from '../../../scripts/assess/stage-author-revision';
import { id, syntheticDraft } from './rad062-test-fixture';
import { selfServiceS3Fixture } from './selfservice-fixture';

it('stages only the named author revision and reuses its candidate on retry', async () => {
  const db = await selfServiceS3Fixture();
  try {
    const draft = syntheticDraft(80);
    draft.name = 'Test 3';
    for (let n = 0; n < 3; n++) {
      draft.revision = n;
      await db.save(draft);
    }
    const stage = (author: number, revision: number) => stageCandidate(
      () => db.connect(), id(author), draft.id, revision
    );
    await expect(stage(3, 3)).rejects.toThrow('draft_not_owned');
    await expect(stage(2, 2)).rejects.toMatchObject({ code: '40001' });
    const candidate = await stage(2, 3);
    expect(await stage(2, 3)).toBe(candidate);
    const rows = (await db.admin.query('select id, revision from assess.content_candidates_v2 where draft_id=$1', [draft.id])).rows;
    expect(rows).toEqual([{ id: candidate, revision: 3 }]);
    expect((await db.admin.query('select id from assess.versions where assessment_id=$1', [draft.id])).rowCount).toBe(0);
  } finally {
    await db.close();
  }
}, 300000);

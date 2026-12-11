import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { mixedFixture } from '../../../scripts/assess/d-fixture';
import { stageAndInstallCandidate, stageCandidate } from '../../../scripts/assess/stage-author-revision';
import { localPartCatalog } from '../authoring-review/catalog';
import type { AuthoringDraftV2 } from './contracts-v2';
import { id, syntheticDraft } from './rad062-test-fixture';
import { selfServiceS3Fixture } from './selfservice-fixture';
import { studentExamKind, type WindowInfo } from './selfservice/student-state';
import type { GradingClaimV2 } from './server-contracts-v2';
import { gradePublicationV2 } from './server-grader-v2';
import { validatePublicationV2 } from './server-validation-v2';

type MetadataPage = { rows: { id: string; name: string; track: string; durationSeconds: number }[] };
type ExamRow = WindowInfo & { id: string; name: string; sessionId: string | null };
type ExamsPage = { serverTime: string; rows: ExamRow[] };
type StartPayload = { attemptId: string; ack: { revision: number; state: string }; assessment: { items: { ref: { id: string; version: string }; type: string }[] } };

async function setupStagedV2() {
  const db = await selfServiceS3Fixture();
  await db.admin.query(readFileSync('supabase/staged/install-candidate-v2.sql', 'utf8'));
  await db.admin.query(readFileSync('supabase/staged/single-student-v2.sql', 'utf8'));
  // Close the fixture's older group assignment so open exam counts reflect only newly installed exams.
  await db.admin.query('update assess.assignments set closed_at = now() where id = $1', [id(51)]);
  return db;
}

function timedMcqDraft(draftNumber: number, name: string, poolSize?: number): AuthoringDraftV2 {
  const base = syntheticDraft(draftNumber);
  const template = base.items[0]!;
  return {
    ...base,
    name,
    policy: { durationSeconds: 3600, maxAttempts: 1, gradeVisibility: 'after-submission' },
    ...(poolSize ? { randomPool: { version: 1, size: poolSize } } : {}),
    items: [0, 1, 2].map(n => ({ ...structuredClone(template), id: `q${n}` })),
  };
}

it('Scenario A: full chain from draft_save_v2 through stageAndInstallCandidate, owner listing, single-student assign, student attempt, worker grade, and history without manual SQL inserts', async () => {
  const db = await setupStagedV2();
  try {
    const draft = timedMcqDraft(80, 'Test 3', 2);
    for (let n = 0; n < 3; n++) {
      draft.revision = n;
      await db.save(draft);
    }

    const beforeVersions = await db.rpc<MetadataPage>(1, 'selfservice_metadata_page_v1', ['versions', null, 50]);
    expect(beforeVersions.rows.some(r => r.name === 'Test 3')).toBe(false);
    await expect(db.rpc(1, 'assign_student_v2', [draft.id, 3, id(3), id(70)])).rejects.toMatchObject({ code: '55000' });

    const { candidate, version } = await stageAndInstallCandidate(() => db.connect(), id(1), draft.id, 3);
    expect(await db.rpc(1, 'install_candidate_v2', [candidate, null, null])).toBe(version);
    await expect(db.rpc(2, 'install_candidate_v2', [candidate, null, null])).rejects.toMatchObject({ code: '42501' });
    await expect(db.rpc(3, 'install_candidate_v2', [candidate, null, null])).rejects.toMatchObject({ code: '42501' });

    const pubRow = (await db.admin.query<{ document: unknown }>(
      'select document from assess.publications where version_id = $1',
      [version]
    )).rows[0]!;
    const validated = validatePublicationV2(pubRow.document);
    expect(validated.publication.privateItems.every(k =>
      k.provenance.kind === 'uploader-authored' && k.provenance.authorDisplayName === null
    )).toBe(true);

    for (const actor of [1, 2]) {
      const page = await db.rpc<MetadataPage>(actor, 'selfservice_metadata_page_v1', ['versions', null, 50]);
      expect(page.rows).toContainEqual({ id: version, name: 'Test 3', track: 'mixed', durationSeconds: 3600 });
    }

    await expect(db.rpc(1, 'assign_student_v2', [draft.id, 3, id(3), id(70)])).resolves.toBe(id(70));
    const openFor = async (student: number) => {
      const page = await db.rpc<ExamsPage>(student, 'student_exams_page_v1', [null, 50]);
      return page.rows.filter(r => !r.sessionId && studentExamKind({ ...r, now: page.serverTime }, null) === 'open');
    };
    expect(await openFor(3)).toHaveLength(1);
    expect(await openFor(2)).toHaveLength(0);

    await expect(db.rpc(2, 'start_v2', [id(70), id(71)])).rejects.toMatchObject({ code: '42501' });
    const started = await db.rpc<StartPayload>(3, 'start_v2', [id(70), id(71)]);
    expect(started.assessment.items).toHaveLength(2);

    const mixed = await db.rpc<StartPayload>(3, 'read_mixed_session_v2', [started.attemptId]);
    let revision = mixed.ack.revision;
    for (let i = 0; i < mixed.assessment.items.length; i++) {
      const item = mixed.assessment.items[i]!;
      const ack = await db.rpc<{ revision: number }>(3, 'command_v2', [
        started.attemptId,
        id(120 + i),
        revision,
        { type: 'save', item: item.ref, answer: { type: 'single-choice', optionId: 'a' } },
      ]);
      revision = ack.revision;
    }
    await db.rpc(3, 'command_v2', [started.attemptId, id(130), revision, { type: 'submit' }]);

    const claim = await db.rpc<GradingClaimV2>('worker', 'claim_v2', []);
    expect(claim.attemptId).toBe(started.attemptId);
    const grade = gradePublicationV2(claim.publication, claim.answers, claim.locked);
    expect(grade).toEqual({ numerator: '2', denominator: '1' });

    await db.rpc('worker', 'finish_v2', [claim.attemptId, claim.token, grade.numerator, grade.denominator]);
    const expectedResult = { name: 'Test 3', track: 'mixed', grade: { visibility: 'shown', earned: '2.00', maximum: '2.00' } };
    expect(await db.rpc(3, 'result_v2', [started.attemptId])).toMatchObject(expectedResult);
    expect((await db.rpc<{ rows: unknown[] }>(3, 'history_page_v2', [null, 50])).rows[0]).toMatchObject(expectedResult);
  } finally {
    await db.close();
  }
}, 300000);

it('Scenario B: install_draft_v2 direct SQL, untimed rejection, JSONB parity, quiz_publish_v1, and end-to-end grading', async () => {
  const db = await setupStagedV2();
  try {
    // 1. Untimed draft must be rejected so Management.tsx never receives null durationSeconds.
    const untimed = syntheticDraft(81);
    untimed.name = 'Untimed Draft';
    await db.save(untimed);
    await expect(db.rpc(1, 'install_draft_v2', [untimed.id, 1])).rejects.toMatchObject({ code: '22023' });

    // 2. Direct SQL install_draft_v2 on timed MCQ draft + parity with stageCandidate + quiz_publish_v1 flow.
    const direct = timedMcqDraft(82, 'Test Direct');
    await db.save(direct);
    await expect(db.rpc(2, 'install_draft_v2', [direct.id, 1])).rejects.toMatchObject({ code: '42501' });
    await expect(db.rpc(3, 'install_draft_v2', [direct.id, 1])).rejects.toMatchObject({ code: '42501' });

    const version2 = await db.rpc<string>(1, 'install_draft_v2', [direct.id, 1]);
    expect(await db.rpc(1, 'install_draft_v2', [direct.id, 1])).toBe(version2);

    const stagedCand = await stageCandidate(() => db.connect(), id(1), direct.id, 1);
    const dbCand = (await db.admin.query<{ id: string }>(
      'select id from assess.content_candidates_v2 where draft_id = $1 and revision = 1',
      [direct.id]
    )).rows[0]!.id;
    expect(stagedCand).toBe(dbCand);

    const aid = await db.rpc<string>(1, 'quiz_publish_v1', [
      version2,
      id(75),
      new Date().toISOString(),
      new Date(Date.now() + 3600_000).toISOString(),
    ]);
    const started = await db.rpc<StartPayload>(3, 'start_v2', [aid, id(76)]);
    let rev = started.ack.revision;
    for (let i = 0; i < started.assessment.items.length; i++) {
      const ack = await db.rpc<{ revision: number }>(3, 'command_v2', [
        started.attemptId,
        id(140 + i),
        rev,
        { type: 'save', item: started.assessment.items[i]!.ref, answer: { type: 'single-choice', optionId: 'a' } },
      ]);
      rev = ack.revision;
    }
    await db.rpc(3, 'command_v2', [started.attemptId, id(150), rev, { type: 'submit' }]);

    const claim = await db.rpc<GradingClaimV2>('worker', 'claim_v2', []);
    expect(claim.attemptId).toBe(started.attemptId);
    const grade = gradePublicationV2(claim.publication, claim.answers, claim.locked);
    expect(grade).toEqual({ numerator: '3', denominator: '1' });
    await db.rpc('worker', 'finish_v2', [claim.attemptId, claim.token, grade.numerator, grade.denominator]);
    expect(await db.rpc(3, 'result_v2', [started.attemptId])).toMatchObject({
      name: 'Test Direct',
      grade: { visibility: 'shown', earned: '3.00', maximum: '3.00' },
    });
  } finally {
    await db.close();
  }
}, 300000);

it('Scenario C: simulator-part fails closed on install_draft_v2 and installs with valid specs via stageAndInstallCandidate', async () => {
  const db = await setupStagedV2();
  try {
    const simKey = mixedFixture().privateItems[1]!;
    if (simKey.type !== 'simulator-part') throw Error('fixture');
    const part = localPartCatalog().find(
      p => p.caseRef.id === simKey.caseRef.id && p.ruleId === simKey.criteria[0]!.ruleId && p.part === simKey.criteria[0]!.part
    )!;
    await db.admin.query(
      'insert into assess.authoring_references values($1,$2,$3,$4,$5,$6,true)',
      [part.id, 'simulator-part', part.caseRef.version, part.caseRef.id, part.caseRef.version, simKey.evaluatorVersion]
    );
    const simDraft: AuthoringDraftV2 = {
      schemaVersion: 2,
      id: id(83),
      revision: 0,
      track: 'mixed',
      name: 'Test Simulator',
      policy: { durationSeconds: 3600, maxAttempts: 1, gradeVisibility: 'hidden' },
      items: [{ id: 'sim', type: 'simulator-part', prompt: 'SYNTHETIC sim', maximum: '1', partId: part.id, provenance: { kind: 'simulator-reviewed' } }],
    };
    await db.call('draft_save_v2', [db.group, simDraft.id, 0, simDraft, JSON.stringify([{ key: part.id, revision: part.caseRef.version }])]);
    const { review, ...privateKey } = simKey;
    const reviewed = { ...privateKey, schemaVersion: 2, ref: { id: 'sim', version: '1' }, provenance: { kind: 'simulator-reviewed', review } };
    await db.admin.query('select assess.record_simulator_review_v2($1,1,$2,$3,$4)', [simDraft.id, 'sim', id(3), reviewed]);

    await expect(db.rpc(1, 'install_draft_v2', [simDraft.id, 1])).rejects.toMatchObject({ code: '55000' });
    const simInstalled = await stageAndInstallCandidate(() => db.connect(), id(1), simDraft.id, 1);
    const versions = await db.rpc<MetadataPage>(1, 'selfservice_metadata_page_v1', ['versions', null, 50]);
    expect(versions.rows).toContainEqual({ id: simInstalled.version, name: 'Test Simulator', track: 'mixed', durationSeconds: 3600 });

    await db.rpc(1, 'assign_student_v2', [simDraft.id, 1, id(3), id(77)]);
    const simStart = await db.rpc<{ attemptId: string }>(3, 'start_v2', [id(77), id(78)]);
    const simView = await db.rpc<{ views: Record<string, { controls: Record<string, unknown> }> }>(3, 'read_mixed_session_v2', [simStart.attemptId]);
    expect(Object.keys(simView.views.sim!.controls)).toEqual(simKey.mutablePaths);
  } finally {
    await db.close();
  }
}, 300000);

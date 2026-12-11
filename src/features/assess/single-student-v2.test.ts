import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { selfServiceS3Fixture, id } from './selfservice-fixture';
import { studentExamKind, type WindowInfo } from './selfservice/student-state';

it('opens one reviewed v2 exam only for its selected student', async () => {
  const db = await selfServiceS3Fixture();
  try {
    await db.admin.query(readFileSync('supabase/staged/single-student-v2.sql', 'utf8'));
    // Close the fixture's older group assignment before measuring all open exams.
    await db.admin.query('update assess.assignments set closed_at = now() where id = $1', [id(51)]);
    const revision = (await db.admin.query(
      'select draft_id, revision from assess.authoring_revisions where draft_id = $1 order by revision desc limit 1', [id(10)]
    )).rows[0];
    const args = [revision.draft_id, revision.revision, id(3), id(70)];
    await expect(db.rpc(1, 'assign_student_v2', args)).rejects.toMatchObject({ code: '55000' });
    await db.admin.query("insert into assess.content_submissions(version_id,state) values($1,'installed')", [id(50)]);
    await db.admin.query(`insert into assess.authoring_publication_links
      select $1, draft_id, revision, digest from assess.authoring_revisions
      where draft_id = $2 and revision = $3`, [id(50), revision.draft_id, revision.revision]);
    await expect(db.rpc(2, 'assign_student_v2', args)).rejects.toMatchObject({ code: '42501' });
    await expect(db.rpc(1, 'assign_student_v2', args)).resolves.toBe(id(70));
    await expect(db.rpc(1, 'assign_student_v2', args)).resolves.toBe(id(70));
    await expect(db.rpc(1, 'assign_student_v2', [args[0], args[1], id(2), id(70)]))
      .rejects.toMatchObject({ code: '23505' });

    async function openNow(student: number) {
      const page = await db.rpc<{ serverTime: string; rows: (WindowInfo & { sessionId: string | null })[] }>(
        student, 'student_exams_page_v1', [null, 50]
      );
      return page.rows.filter(row => !row.sessionId &&
        studentExamKind({ ...row, now: page.serverTime }, null) === 'open').length;
    }
    expect(await openNow(3)).toBe(1);
    expect(await openNow(2)).toBe(0);
    await expect(db.rpc(2, 'start_v2', [id(70), id(71)])).rejects.toMatchObject({ code: '42501' });
    await expect(db.rpc(3, 'start_v2', [id(70), id(72)])).resolves.toMatchObject({
      attemptId: expect.any(String)
    });
  } finally {
    await db.close();
  }
}, 300000);

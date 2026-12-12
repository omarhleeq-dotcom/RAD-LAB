import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, it } from 'vitest';
import type { Client as PgClient } from 'pg';
import { mixedFixture } from '../../../scripts/assess/d-fixture';
import { localPartCatalog } from '../authoring-review/catalog';
import type { AuthoringDraftV2 } from './contracts-v2';
import { id, syntheticDraft } from './rad062-test-fixture';
import { selfServiceS3Fixture } from './selfservice-fixture';
import { createOwnerDraftInstallPort, parseOwnerDraftPage, type OwnerDraftPage } from './selfservice/draft-install';

const { openLocalDatabase } = await import('../../../scripts/assess/' + 'local-database.mjs') as {
 openLocalDatabase: (user: string, opts: { through: string; locale: string }) => Promise<{
  query: (sql: string, args?: unknown[]) => Promise<Record<string, unknown>[]>;
  exec: (sql: string) => Promise<void>;
  close: () => Promise<void>;
 }>;
};
const { checks, manifest } = await import('../../../scripts/assess/' + 'rad062-db-day.mjs') as {
 checks: (db: PgClient, files?: string[]) => Promise<{ checks_passed: number }>;
 manifest: () => { checks: string[] };
};

async function setupPromotedDb() {
 const db = await selfServiceS3Fixture();
 for (const file of [
  '20261212000100_rad107_single_student_v2.sql',
  '20261212000200_rad107_install_candidate_v2.sql',
  '20261212000300_rad108_owner_drafts_page.sql',
 ]) {
  await db.admin.query(readFileSync(`supabase/migrations/${file}`, 'utf8'));
 }
 return db;
}

it('lists only safe metadata via selfservice_drafts_page_v1, rejects non-owners/bad pages, and installs timed MCQ drafts directly for owner Management', async () => {
 const db = await setupPromotedDb();
 try {
  const untimed = syntheticDraft(80);
  untimed.name = 'SYNTHETIC untimed';
  await db.save(untimed);

  const timed: AuthoringDraftV2 = {
   ...syntheticDraft(81),
   name: 'SYNTHETIC timed quiz',
   policy: { durationSeconds: 1800, maxAttempts: 1, gradeVisibility: 'hidden' },
  };
  await db.save(timed);

  await expect(db.rpc(2, 'selfservice_drafts_page_v1', [null, 50])).rejects.toMatchObject({ code: '42501' });
  await expect(db.rpc(3, 'selfservice_drafts_page_v1', [null, 50])).rejects.toMatchObject({ code: '42501' });
  await expect(db.rpc(1, 'selfservice_drafts_page_v1', [null, 0])).rejects.toMatchObject({ code: '22023' });
  await expect(db.rpc(1, 'selfservice_drafts_page_v1', [null, 101])).rejects.toMatchObject({ code: '22023' });

  const page1 = await db.rpc<OwnerDraftPage & { version: number; serverTime: string }>(1, 'selfservice_drafts_page_v1', [null, 1]);
  expect(page1.rows).toHaveLength(1);
  expect(page1.next).toBe(page1.rows[0]!.id);
  const full = parseOwnerDraftPage(await db.rpc(1, 'selfservice_drafts_page_v1', [null, 50]));
  expect(JSON.stringify(full)).not.toContain('prompt');
  expect(JSON.stringify(full)).not.toContain('correctOptionId');

  expect(full.rows.find(r => r.id === untimed.id)).toEqual({
   id: untimed.id, revision: 1, name: 'SYNTHETIC untimed', track: 'mixed',
   durationSeconds: null, itemCount: 1, directInstallable: false, installedVersionId: null,
  });
  expect(full.rows.find(r => r.id === timed.id)).toEqual({
   id: timed.id, revision: 1, name: 'SYNTHETIC timed quiz', track: 'mixed',
   durationSeconds: 1800, itemCount: 1, directInstallable: true, installedVersionId: null,
  });

  const port = createOwnerDraftInstallPort(
   after => db.rpc(1, 'selfservice_drafts_page_v1', [after, 50]),
   (draftId, rev) => db.rpc(1, 'install_draft_v2', [draftId, rev]),
  );
  const versionId = await port.install(timed.id, 1);
  const afterInstall = await port.list();
  expect(afterInstall.rows.find(r => r.id === timed.id)?.installedVersionId).toBe(versionId);

  const ownerVersions = await db.rpc<{ rows: { id: string; name: string; durationSeconds: number }[] }>(1, 'selfservice_metadata_page_v1', ['versions', null, 50]);
  expect(ownerVersions.rows).toContainEqual({ id: versionId, name: 'SYNTHETIC timed quiz', track: 'mixed', durationSeconds: 1800 });

  await expect(db.rpc(1, 'assign_student_v2', [timed.id, 1, id(3), id(91)])).resolves.toBe(id(91));
  await expect(port.install(untimed.id, 1)).rejects.toMatchObject({ kind: 'invalid' });
 } finally {
  await db.close();
 }
}, 300000);

it('marks simulator-part drafts as directInstallable=false and verifies latest promoted readiness check + ACL', async () => {
 const db = await setupPromotedDb();
 try {
  const simKey = mixedFixture().privateItems[1]!;
  if (simKey.type !== 'simulator-part') throw Error('fixture');
  const part = localPartCatalog().find(p => p.caseRef.id === simKey.caseRef.id && p.ruleId === simKey.criteria[0]!.ruleId && p.part === simKey.criteria[0]!.part)!;
  await db.admin.query('insert into assess.authoring_references values($1,$2,$3,$4,$5,$6,true)', [part.id, 'simulator-part', part.caseRef.version, part.caseRef.id, part.caseRef.version, simKey.evaluatorVersion]);
  const simDraft: AuthoringDraftV2 = {
   schemaVersion: 2, id: id(82), revision: 0, track: 'mixed', name: 'SYNTHETIC sim draft',
   policy: { durationSeconds: 1800, maxAttempts: 1, gradeVisibility: 'hidden' },
   items: [{ id: 'sim', type: 'simulator-part', prompt: 'SYNTHETIC sim', maximum: '1', partId: part.id, provenance: { kind: 'simulator-reviewed' } }],
  };
  await db.call('draft_save_v2', [db.group, simDraft.id, 0, simDraft, JSON.stringify([{ key: part.id, revision: part.caseRef.version }])]);
  const page = parseOwnerDraftPage(await db.rpc(1, 'selfservice_drafts_page_v1', [null, 50]));
  expect(page.rows.find(r => r.id === simDraft.id)).toEqual({
   id: simDraft.id, revision: 1, name: 'SYNTHETIC sim draft', track: 'mixed',
   durationSeconds: 1800, itemCount: 1, directInstallable: false, installedVersionId: null,
  });
 } finally {
  await db.close();
 }

 const fresh = await openLocalDatabase('postgres', { through: 'latest', locale: 'C' });
 try {
  await fresh.exec('alter table auth.users add column banned_until timestamptz; create table auth.sessions(user_id uuid); create table auth.refresh_tokens(user_id uuid);');
  const require = createRequire('/tmp/radlab-ops-postgres/package.json');
  const { Client } = require('pg') as { Client: typeof PgClient };
  const [cfg] = await fresh.query("select current_setting('unix_socket_directories') host, current_setting('port') port, current_database() database") as { host: string; port: string; database: string }[];
  const client = new Client({ host: cfg!.host, port: Number(cfg!.port), user: 'postgres', database: cfg!.database, password: '', ssl: false });
  await client.connect();
  try {
   expect(await checks(client)).toEqual({ checks_passed: manifest().checks.length });
   await client.query('grant execute on function assess.selfservice_drafts_page_v1(uuid, integer) to anon');
   await expect(checks(client, ['supabase/checks/selfservice-v2-install-rad085-review-ready.sql'])).rejects.toThrow('required_check_failed:supabase/checks/selfservice-v2-install-rad085-review-ready.sql');
  } finally {
   await client.end();
  }
 } finally {
  await fresh.close();
 }
}, 300000);

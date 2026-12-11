// Owner-laptop CLI. Only committed candidate/version UUIDs go to stdout.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import pg from 'pg';
import { assertPrivate, connectionEnv, loadConfig } from '../ops/laptop-backup-lib.mjs';
import { assertPublishableKey } from '../pages/headers.mjs';

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
let step = 'usage: node scripts/assess/stage-candidate.mjs DRAFT_UUID REVISION [--install]';
try {
  const [draft, revision, flag] = process.argv.slice(2);
  const install = flag === '--install';
  if ((process.argv.length !== 4 && !(process.argv.length === 5 && install)) || !uuid.test(draft) || !/^(?:[1-9][0-9]?|100)$/.test(revision)) throw Error();

  step = 'check laptop configuration, pgpass, CA and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY';
  const config = loadConfig();
  const conn = connectionEnv(config);
  assertPrivate(conn.PGPASSFILE, false);
  process.env.PGPASSFILE = conn.PGPASSFILE;
  const ca = readFileSync(conn.PGSSLROOTCERT, 'utf8');
  const key = assertPublishableKey(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (!key) throw Error();

  step = 'verify the owner session with the configured project';
  const token = execFileSync('bash', ['-c',
    'IFS= read -rsp "Owner access token: " token </dev/tty || exit 1; echo >&2; printf %s "$token"'
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
  if (!token) throw Error();
  const response = await fetch(`https://${config.projectRef}.supabase.co/auth/v1/user`, {
    headers: { apikey: key, Authorization: `Bearer ${token}` }, redirect: 'error', signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw Error();
  const { id: owner } = await response.json();
  if (!uuid.test(owner)) throw Error();

  step = 'build the authoring bridge (install project dependencies with npm ci)';
  const { outputFiles } = await build({
    entryPoints: [fileURLToPath(new URL('./stage-author-revision.ts', import.meta.url))],
    tsconfig: fileURLToPath(new URL('../../tsconfig.json', import.meta.url)),
    bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent'
  });
  const { stageCandidate, stageAndInstallCandidate } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
  const connect = async () => {
    const client = new pg.Client({ host: conn.PGHOST, port: Number(conn.PGPORT), database: conn.PGDATABASE,
      user: conn.PGUSER, ssl: { ca, rejectUnauthorized: true }, connectionTimeoutMillis: 15000,
      statement_timeout: 30000, application_name: 'stage-v2-candidate' });
    await client.connect();
    return client;
  };
  if (install) {
    step = 'check database connectivity, owner role, staged installer, active supervisor group and reviewed item prerequisites';
    const result = await stageAndInstallCandidate(connect, owner, draft, Number(revision));
    if (!uuid.test(result.candidate) || !uuid.test(result.version)) throw Error();
    console.log(JSON.stringify(result));
  } else {
    step = 'check database connectivity, owner role, active supervisor group and reviewed item prerequisites';
    const candidate = await stageCandidate(connect, owner, draft, Number(revision));
    if (!uuid.test(candidate)) throw Error();
    console.log(candidate);
  }
} catch (error) {
  if (error.message === 'owner_required') step = 'owner account required for this token';
  if (error.message === 'draft_not_found') step = 'draft not found';
  if (error.code === '42501') step = 'verify owner role, author appointment, draft access and database bridge permissions';
  if (error.code === '55000') step = 'verify group expiry, installed staged SQL and pinned content reviews';
  if (error.code === '40001') step = 'draft revision, candidate or publication changed; verify the requested revision';
  if (error.code === '22023') step = 'verify timed exam policy (duration 1..604800s) and item specs';
  // PostgreSQL and validation errors can contain private item material.
  console.error('STOP: ' + step);
  process.exitCode = 1;
}

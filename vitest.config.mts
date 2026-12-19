import { defineConfig } from "vitest/config";
import { existsSync, globSync } from "node:fs";
import path from "node:path";

// Complementary lanes: no test is skipped. All local DB fixtures/wrappers run with DB tools.
// Unknown/new assess or review tests conservatively join the DB lane.
const databaseGlobs = [
 "src/features/assess/**/*.test.ts", "src/features/pilot-db/**/*.test.ts",
 "src/features/authoring-review/**/*.test.ts", "src/features/supervisor-review/**/*.test.ts",
 "src/features/pilot/{db-day-wiring,owner-dashboard-db,profile-read,saved-training}.test.ts",
 "src/features/supervisor/{appointment-read,p1-wiring}.test.ts",
];
// RAD-115: proven non-DB Assess/review tests run in the unit lane (16 pure logic + 5 jsdom UI +
// 5 authoring-review + 3 supervisor-review = 29 files). Listing a file here requires proving zero
// PGlite, pg, embedded PostgreSQL, docker, or SQL usage (docs/archive/reports/2026-12/RAD-115_BATCH6_CI_DB_SPEEDUP_2026-12-19.md).
const pureNonDbTests = [
 ...[
  "authoring-visibility", "batch3-assess-network", "database-size", "history-data",
  "import-parser", "import-validator", "manual-grading-browser", "manual-grading-panel",
  "manual-grading-rejection", "manual-grading", "owner-assignments-ui",
  "owner-draft-install-ui", "policies", "practical-grader", "practical-presentation",
  "practical-state", "rule-parts", "selfservice-s3-ui", "server-authoring-bridge",
  "server-grader", "ui-language",
 ].map(name => `src/features/assess/${name}.test.ts`),
 ...["practical", "review", "scene", "session-recovery", "sql-invalidation"]
  .map(name => `src/features/authoring-review/${name}.test.ts`),
 ...["review", "session-invalidation", "usability"]
  .map(name => `src/features/supervisor-review/${name}.test.ts`),
];
const root = import.meta.dirname;
for (const file of pureNonDbTests) if (!existsSync(path.join(root, file))) throw new Error(`Stale pure non-DB test: ${file}`);
const pure = new Set(pureNonDbTests);
const databaseTests = [...new Set(databaseGlobs.flatMap(glob => globSync(glob, { cwd: root })))]
 .map(file => file.replaceAll("\\", "/")).filter(file => !pure.has(file)).sort();
if (databaseTests.length === 0) throw new Error("DB lane resolved no test files");
const lane = process.env.CI_TEST_LANE;
if (lane !== undefined && lane !== "unit" && lane !== "db") throw new Error("Unknown CI_TEST_LANE");
const shardSpec = process.env.CI_DB_SHARD;
if (shardSpec !== undefined && lane !== "db") throw new Error("CI_DB_SHARD requires CI_TEST_LANE=db");

// RAD-116: measured DB test durations (seconds) used for deterministic Greedy LPT sharding.
// Unknown/new DB tests default to weight 2 and are distributed across shards with alphabetical tie-breaking.
const dbShardWeights: Record<string, number> = {
  "src/features/assess/rad062-supervisor-grading.test.ts": 131,
  "src/features/assess/manual-grading-m09.test.ts": 110,
  "src/features/assess/rad085-review-fixes.test.ts": 64,
  "src/features/assess/rad062-supervisor-locks.test.ts": 63,
  "src/features/assess/rad059-alternate.test.ts": 51,
  "src/features/assess/rad085-d3-db.test.ts": 24,
  "src/features/assess/rad062-supervisor-catalogue.test.ts": 17,
};
const DEFAULT_DB_WEIGHT = 2;

function selectDbShard(files: string[], spec: string | undefined): string[] {
  if (spec === undefined) return files;
  const match = /^([1-9]\d*)\/([1-9]\d*)$/.exec(spec);
  if (!match) throw new Error(`Invalid CI_DB_SHARD: ${spec}`);
  const index = Number(match[1]);
  const total = Number(match[2]);
  if (!Number.isSafeInteger(index) || !Number.isSafeInteger(total) || index > total) {
    throw new Error(`Out-of-range CI_DB_SHARD: ${spec}`);
  }
  const buckets: { files: string[]; load: number }[] = Array.from({ length: total }, () => ({ files: [], load: 0 }));
  const ordered = [...files].sort((a, b) => (dbShardWeights[b] ?? DEFAULT_DB_WEIGHT) - (dbShardWeights[a] ?? DEFAULT_DB_WEIGHT) || a.localeCompare(b));
  for (const file of ordered) {
    let target = buckets[0]!;
    for (let i = 1; i < buckets.length; i++) {
      if (buckets[i]!.load < target.load) target = buckets[i]!;
    }
    target.files.push(file);
    target.load += dbShardWeights[file] ?? DEFAULT_DB_WEIGHT;
  }
  const chosen = buckets[index - 1]!.files.sort();
  if (chosen.length === 0) throw new Error(`DB shard ${spec} resolved no test files`);
  return chosen;
}

const dbTestsToRun = lane === "db" ? selectDbShard(databaseTests, shardSpec) : databaseTests;

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: { setupFiles: ["src/features/assess/historical-migrations-setup.ts"], environment: "node", include: lane === "db" ? dbTestsToRun : ["src/**/*.test.ts"], exclude: lane === "unit" ? databaseTests : [] },
});

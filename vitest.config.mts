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
export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: { setupFiles: ["src/features/assess/historical-migrations-setup.ts"], environment: "node", include: lane === "db" ? databaseTests : ["src/**/*.test.ts"], exclude: lane === "unit" ? databaseTests : [] },
});

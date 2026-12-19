import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
// @ts-expect-error ESM script outside TypeScript app source.
import { inspectBrowserBoundaries } from "../../../scripts/pages/pilot-schema-gate.mjs";

const CONFIG_URL = pathToFileURL(resolve("vitest.config.mts")).href;
let seq = 0;

async function loadConfig(env: { CI_TEST_LANE?: string; CI_DB_SHARD?: string }) {
  const prevLane = process.env.CI_TEST_LANE;
  const prevShard = process.env.CI_DB_SHARD;
  if (env.CI_TEST_LANE === undefined) delete process.env.CI_TEST_LANE;
  else process.env.CI_TEST_LANE = env.CI_TEST_LANE;
  if (env.CI_DB_SHARD === undefined) delete process.env.CI_DB_SHARD;
  else process.env.CI_DB_SHARD = env.CI_DB_SHARD;
  try {
    const mod = await import(`${CONFIG_URL}?case=${++seq}`);
    return mod.default.test as { include: string[]; exclude: string[] };
  } finally {
    if (prevLane === undefined) delete process.env.CI_TEST_LANE;
    else process.env.CI_TEST_LANE = prevLane;
    if (prevShard === undefined) delete process.env.CI_DB_SHARD;
    else process.env.CI_DB_SHARD = prevShard;
  }
}

describe("Batch 9 DB sharding and schema-gate AST cache", () => {
  it("partitions the DB lane into 4 balanced non-overlapping shards and complements unit cleanly", async () => {
    const fullDb = (await loadConfig({ CI_TEST_LANE: "db" })).include;
    const unit = await loadConfig({ CI_TEST_LANE: "unit" });
    expect(fullDb.length).toBe(111);
    expect(unit.exclude).toEqual(fullDb);

    const shards: string[][] = [];
    for (const i of [1, 2, 3, 4]) {
      shards.push((await loadConfig({ CI_TEST_LANE: "db", CI_DB_SHARD: `${i}/4` })).include);
    }
    const combined = shards.flat();
    expect(combined.length).toBe(fullDb.length);
    expect(new Set(combined).size).toBe(fullDb.length);
    expect([...combined].sort()).toEqual([...fullDb].sort());

    const heaviest = [
      "src/features/assess/rad062-supervisor-grading.test.ts",
      "src/features/assess/manual-grading-m09.test.ts",
      "src/features/assess/rad085-review-fixes.test.ts",
      "src/features/assess/rad062-supervisor-locks.test.ts",
    ];
    const placedShards = heaviest.map((file) => shards.findIndex((s) => s.includes(file)));
    expect(placedShards.every((idx) => idx >= 0)).toBe(true);
    expect(new Set(placedShards).size).toBe(4);
  });

  it("fails closed on invalid or misplaced CI_DB_SHARD values", async () => {
    await expect(loadConfig({ CI_TEST_LANE: "db", CI_DB_SHARD: "0/4" })).rejects.toThrow("Invalid CI_DB_SHARD");
    await expect(loadConfig({ CI_TEST_LANE: "db", CI_DB_SHARD: "5/4" })).rejects.toThrow("Out-of-range CI_DB_SHARD");
    await expect(loadConfig({ CI_TEST_LANE: "db", CI_DB_SHARD: "abc" })).rejects.toThrow("Invalid CI_DB_SHARD");
    await expect(loadConfig({ CI_TEST_LANE: "unit", CI_DB_SHARD: "1/4" })).rejects.toThrow("CI_DB_SHARD requires CI_TEST_LANE=db");
  });

  it("busts pilot-schema-gate AST cache on any 1-byte source change", () => {
    const dir = mkdtempSync(join(tmpdir(), "radlab-ast-cache-"));
    try {
      mkdirSync(join(dir, "src"), { recursive: true });
      const file = join(dir, "src/Client.tsx");
      writeFileSync(file, `"use client"; export const x = 1;\n`);
      const first = inspectBrowserBoundaries(dir);
      expect(Object.keys(first.boundaries)).toEqual([]);

      // Mutate the exact same file path in place; the SHA-256 cache key must miss and catch the boundary.
      writeFileSync(file, `"use client"; export const x = fetch;\n`);
      const second = inspectBrowserBoundaries(dir);
      expect(Object.keys(second.boundaries)).toEqual(["src/Client.tsx"]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

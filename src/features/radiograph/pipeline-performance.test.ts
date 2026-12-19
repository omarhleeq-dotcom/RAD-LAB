import { describe, expect, it } from "vitest";
import { boxBlur } from "./pipeline";
import { createBoundedLumaCache, fillGrayscaleRgba, MAX_LUMA_CACHE_ENTRIES } from "./RadiographCanvas";

function referenceBoxBlur(src: Float32Array, w: number, h: number, rx: number, ry: number): Float32Array {
  let cur = src;
  if (rx > 0) {
    const out = new Float32Array(w * h);
    const n = 2 * rx + 1;
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let k = -rx; k <= rx; k++) sum += cur[row + Math.min(w - 1, Math.max(0, k))]!;
      for (let x = 0; x < w; x++) {
        out[row + x] = sum / n;
        sum += cur[row + Math.min(w - 1, x + rx + 1)]! - cur[row + Math.max(0, x - rx)]!;
      }
    }
    cur = out;
  }
  if (ry > 0) {
    const out = new Float32Array(w * h);
    const n = 2 * ry + 1;
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -ry; k <= ry; k++) sum += cur[Math.min(h - 1, Math.max(0, k)) * w + x]!;
      for (let y = 0; y < h; y++) {
        out[y * w + x] = sum / n;
        sum += cur[Math.min(h - 1, y + ry + 1) * w + x]! - cur[Math.max(0, y - ry) * w + x]!;
      }
    }
    cur = out;
  }
  return cur === src ? new Float32Array(src) : cur;
}

describe("Batch 7 radiograph engine optimizations", () => {
  it("row-major boxBlur matches the reference implementation bit-for-bit including clamped radii", () => {
    const cases: [number, number, number, number][] = [
      [1, 1, 0, 0],
      [7, 5, 0, 0],
      [7, 5, 2, 0],
      [7, 5, 0, 2],
      [7, 5, 2, 2],
      [7, 5, 10, 12],
      [17, 13, 3, 4],
    ];
    for (const [w, h, rx, ry] of cases) {
      const src = Float32Array.from({ length: w * h }, (_, i) => ((i * 37 + 13) % 256) + (i % 3) * 0.25);
      const expected = referenceBoxBlur(src, w, h, rx, ry);
      const actual = boxBlur(src, w, h, rx, ry);
      expect(Buffer.from(actual.buffer)).toEqual(Buffer.from(expected.buffer));
      expect(actual).not.toBe(src);
    }
  });

  it("fillGrayscaleRgba produces byte-identical opaque RGBA pixels for every 0..255 luminance value", () => {
    const luma = Uint8ClampedArray.from({ length: 256 }, (_, i) => i);
    const actual = new Uint8ClampedArray(256 * 4);
    fillGrayscaleRgba(luma, actual);
    const expected = new Uint8ClampedArray(256 * 4);
    for (let i = 0; i < 256; i++) {
      expected[i * 4] = i;
      expected[i * 4 + 1] = i;
      expected[i * 4 + 2] = i;
      expected[i * 4 + 3] = 255;
    }
    expect(Buffer.from(actual.buffer)).toEqual(Buffer.from(expected.buffer));
  });

  it("bounded LRU luma cache refreshes recency on hit, evicts oldest past cap, and drops rejected loads", async () => {
    expect(MAX_LUMA_CACHE_ENTRIES).toBe(4);
    const cache = createBoundedLumaCache<number>(4);
    for (const k of ["a", "b", "c", "d"]) await cache.getOrLoad(k, async () => k.charCodeAt(0));
    expect(cache.size()).toBe(4);
    // Refresh "a" so "b" becomes the oldest entry.
    expect(await cache.getOrLoad("a", async () => -1)).toBe("a".charCodeAt(0));
    await cache.getOrLoad("e", async () => "e".charCodeAt(0));
    expect(cache.size()).toBe(4);
    expect(cache.has("a")).toBe(true);
    expect(cache.has("b")).toBe(false);
    expect(cache.has("e")).toBe(true);

    // Rejected load must be evicted so a subsequent retry succeeds.
    await expect(cache.getOrLoad("bad", () => Promise.reject(new Error("boom")))).rejects.toThrow("boom");
    expect(cache.has("bad")).toBe(false);
    expect(await cache.getOrLoad("bad", async () => 42)).toBe(42);
  });
});

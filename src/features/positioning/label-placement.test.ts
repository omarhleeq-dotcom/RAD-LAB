import { describe, expect, it } from "vitest";
import { pairedCaptionSlots, placePill } from "./label-placement";

const slot = { x: 0, y: 0, width: 100, height: 80 };
const pill = { x: 20, y: 20, width: 30, height: 15 };

describe("placement in measured SVG units", () => {
  it("does not move a free label or mutate its authored position", () => {
    const frozen = Object.freeze({ ...pill });
    expect(placePill(frozen, slot, [{ x: 80, y: 20, width: 12, height: 12 }])).toEqual(pill);
  });
  it("fits an overflowing pill within its own slot", () => {
    expect(placePill({ ...pill, x: -5, y: 70 }, slot)).toEqual({ ...pill, x: 1, y: 64 });
  });
  it("chooses the near side of a handle at the measured width", () => {
    expect(placePill(pill, slot, [{ x: 45, y: 20, width: 18.5, height: 18.5 }])).toEqual({ ...pill, x: 14 });
  });
  it("can clear both edges at a corner", () => {
    const corner = [{ x: 0, y: 29, width: 100, height: 6 }, { x: 0, y: 0, width: 24, height: 80 }];
    expect(placePill(pill, slot, corner)).toEqual({ ...pill, x: 25, y: 13 });
  });
  it("keeps a visible bounded fallback when the whole region is occupied", () => {
    expect(placePill(pill, slot, [slot])).toEqual(pill);
  });
});

describe("paired captions", () => {
  it("keeps both boxes in the wrist crop after moving the ray and then shrinking the field", () => {
    const view = { x: -6, y: -6, width: 131.52, height: 149.28 };
    const { left, right } = pairedCaptionSlots(180, 228, view);
    expect(left.x + left.width).toBeLessThan(90);
    expect(right.x).toBeGreaterThan(90);
    for (const b of [left, right]) {
      expect(b.y + b.height).toBeLessThanOrEqual(view.y + view.height);
      expect(b.x + b.width).toBeLessThanOrEqual(view.x + view.width);
    }
  });

  it("reserves text space after dragging the ray into the lower left corner", () => {
    const view = { x: -6, y: -6, width: 101, height: 194 };
    const field = { x: 0, y: 120, width: 79, height: 120 };
    const { left, right } = pairedCaptionSlots(180, 240, view, undefined, field);
    expect(Math.min(left.width, right.width)).toBeGreaterThanOrEqual(44);
    expect(right.x + right.width).toBeLessThanOrEqual(view.x + view.width);
  });

  it("uses the free band in whole view, and keeps the order even at either extreme of a crop", () => {
    const band = { x: -30, y: 228, width: 240, height: 38 };
    const whole = pairedCaptionSlots(180, 228, undefined, band);
    expect(whole.left.y).toBe(228);
    expect(whole.right.y).toBe(228);
    for (const x of [0, 108]) {
      const { left, right } = pairedCaptionSlots(180, 228, { x, y: 0, width: 72, height: 100 });
      expect(left.width).toBeGreaterThan(0);
      expect(right.width).toBeGreaterThan(0);
      expect(left.x + left.width).toBeLessThan(right.x);
    }
  });
});

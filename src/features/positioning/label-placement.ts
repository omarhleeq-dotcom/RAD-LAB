import type { Box } from "@/features/simulation/coords";

// Label boxes and obstacles share the diagram's coordinates. A one-unit gap absorbs
// glyph rounding without changing the detector, the pointer mapping or stored values.
const GAP = 1;
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(n, hi));
export const touches = (a: Box, b: Box) =>
  a.x < b.x + b.width + GAP && a.x + a.width > b.x - GAP &&
  a.y < b.y + b.height + GAP && a.y + a.height > b.y - GAP;

/** Find the closest free position inside this label's own semantic region. If it is
 * completely occupied, keep the bounded position so the label is still readable. */
export function placePill(pill: Box, region: Box, obstacles: readonly Box[] = []) {
  const left = region.x + GAP, right = region.x + region.width - pill.width - GAP;
  const top = region.y + GAP, bottom = region.y + region.height - pill.height - GAP;
  const preferred = { ...pill, x: clamp(pill.x, left, right), y: clamp(pill.y, top, bottom) };
  const nearby = obstacles.filter(box => touches(region, box));
  if (!nearby.some(box => touches(preferred, box))) return preferred;

  // The nearest free point projects onto a boundary or the intersection of two boundaries.
  const xs = [preferred.x, left, right], ys = [preferred.y, top, bottom];
  for (const b of nearby) {
    xs.push(b.x - pill.width - GAP, b.x + b.width + GAP);
    ys.push(b.y - pill.height - GAP, b.y + b.height + GAP);
  }
  let best = preferred, distance = Infinity;
  for (const x of xs) for (const y of ys) {
    if (x < left || x > right || y < top || y > bottom) continue;
    const cost = (x - pill.x) ** 2 + (y - pill.y) ** 2;
    if (cost >= distance) continue;
    const candidate = { ...pill, x, y };
    if (nearby.some(box => touches(candidate, box))) continue;
    best = candidate;
    distance = cost;
  }
  return best;
}

/** Keep paired captions within the *current* crop. The detector stays fixed but
 * a phone can show only part of it after either a ray or a field-edge drag. */
export function pairedCaptionSlots(width: number, height: number, viewport?: Box, band?: Box, field?: Box) {
  const view = viewport ?? { x: 0, y: 0, width, height };
  const start = band?.x ?? Math.max(0, view.x);
  const end = band ? band.x + band.width : Math.min(width, view.x + view.width);
  const bottom = Math.min(height - 1, view.y + view.height);
  const top = Math.max(view.y, bottom - 132);
  const slot = band ?? { x: start, y: top, width: end - start, height: bottom - top };
  // Keep the physical order. A quarter of a narrow crop can leave only
  // a few units for the glyphs after padding. Share that crop evenly.
  const gap = 3;
  const axis = width / 2;
  const mid = Math.min(axis - start, end - axis) < 35 ? (start + end) / 2 : axis;
  const left = { ...slot, width: mid - gap - start };
  const right = { ...slot, x: mid + gap, width: end - mid - gap };
  if (field && !band) {
    // Prefer the illuminated side of the right edge if there is space.
    const available = field.x + field.width - 4 - right.x;
    if (available >= Math.max(48, right.width * 0.6)) right.width = Math.min(available, right.width);
  }
  return { left, right };
}

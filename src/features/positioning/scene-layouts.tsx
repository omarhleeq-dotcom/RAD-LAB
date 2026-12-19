"use client";

/**
 * Scene layouts barrel (S14-0). Re-exports `SecondViewProps` and the 15 family layouts used by synchronous consumers
 * (`scenes.tsx`, tests) while `/practice` lazy-loads one family at a time via `LazyPositioningScene`.
 */
export type { SecondViewProps } from "./scene-layout-types";
export { CHEST_AP_SUPINE_LAYOUT, CHEST_LATERAL_LAYOUT, CHEST_PA_LAYOUT } from "./family-chest";
export { WRIST_LATERAL_LAYOUT, WRIST_PA_LAYOUT } from "./family-wrist";
export { HAND_LATERAL_LAYOUT, HAND_PA_LAYOUT } from "./family-hand";
export { ELBOW_AP_LAYOUT, ELBOW_LATERAL_LAYOUT } from "./family-elbow";
export { ANKLE_AP_LAYOUT, ANKLE_LATERAL_LAYOUT, FOOT_AP_LAYOUT, FOOT_OBLIQUE_LAYOUT, KNEE_AP_LAYOUT, KNEE_LATERAL_LAYOUT } from "./family-lower-limb";

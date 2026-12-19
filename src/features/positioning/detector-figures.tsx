"use client";

/**
 * Detector-view figure registry (S14-0). Re-exports the shared types/scale and the 15 family figures for synchronous
 * consumers (`scenes.tsx`, `PracticalScene.tsx`, tests) while `/practice` lazy-loads one family at a time via `LazyPositioningScene`.
 */
import type { DetectorFigure } from "./detector-figure-shared";
import { CHEST_AP_FIGURE, CHEST_LATERAL_FIGURE, CHEST_PA_FIGURE } from "./figures-chest";
import { ELBOW_AP_FIGURE, ELBOW_LATERAL_FIGURE } from "./figures-elbow";
import { HAND_LATERAL_FIGURE, HAND_PA_FIGURE } from "./figures-hand";
import { ANKLE_AP_FIGURE, ANKLE_LATERAL_FIGURE, FOOT_AP_FIGURE, FOOT_OBLIQUE_FIGURE, KNEE_AP_FIGURE, KNEE_LATERAL_FIGURE } from "./figures-lower-limb";
import { WRIST_LATERAL_FIGURE, WRIST_PA_FIGURE } from "./figures-wrist";

export { U, type DetectorFigure, type FigureProps, type OrientationProps } from "./detector-figure-shared";
export {
  CHEST_PA_FIGURE,
  CHEST_AP_FIGURE,
  CHEST_LATERAL_FIGURE,
  WRIST_PA_FIGURE,
  WRIST_LATERAL_FIGURE,
  HAND_PA_FIGURE,
  HAND_LATERAL_FIGURE,
  ELBOW_AP_FIGURE,
  ELBOW_LATERAL_FIGURE,
  FOOT_AP_FIGURE,
  FOOT_OBLIQUE_FIGURE,
  KNEE_AP_FIGURE,
  KNEE_LATERAL_FIGURE,
  ANKLE_AP_FIGURE,
  ANKLE_LATERAL_FIGURE,
};

/** The registry. The AP supine scene draws the PA frontal figure on the detector view (its own part is the side view). */
export const DETECTOR_FIGURES: Readonly<Record<string, DetectorFigure>> = {
  "chest-pa": CHEST_PA_FIGURE,
  "chest-ap-supine": CHEST_AP_FIGURE,
  "chest-lateral": CHEST_LATERAL_FIGURE,
  "wrist-pa": WRIST_PA_FIGURE,
  "wrist-lateral": WRIST_LATERAL_FIGURE,
  "hand-pa": HAND_PA_FIGURE,
  "hand-lateral": HAND_LATERAL_FIGURE,
  "elbow-ap": ELBOW_AP_FIGURE,
  "elbow-lateral": ELBOW_LATERAL_FIGURE,
  "foot-ap": FOOT_AP_FIGURE,
  "foot-oblique": FOOT_OBLIQUE_FIGURE,
  "knee-ap": KNEE_AP_FIGURE,
  "knee-lateral": KNEE_LATERAL_FIGURE,
  "ankle-ap": ANKLE_AP_FIGURE,
  "ankle-lateral": ANKLE_LATERAL_FIGURE,
};

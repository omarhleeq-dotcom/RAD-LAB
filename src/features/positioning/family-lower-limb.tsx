"use client";

import { ANKLE_AP_FIGURE, ANKLE_LATERAL_FIGURE, FOOT_AP_FIGURE, FOOT_OBLIQUE_FIGURE, KNEE_AP_FIGURE, KNEE_LATERAL_FIGURE } from "./figures-lower-limb";
import { LowerLimbSideView } from "./LowerLimbSideView";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";

export const KNEE_AP_LAYOUT: SceneLayout = limbLayout(KNEE_AP_FIGURE, LowerLimbSideView, "Knee", "Ap", true);
export const KNEE_LATERAL_LAYOUT: SceneLayout = limbLayout(KNEE_LATERAL_FIGURE, LowerLimbSideView, "Knee", "Lateral", true);
export const FOOT_AP_LAYOUT: SceneLayout = limbLayout(FOOT_AP_FIGURE, LowerLimbSideView, "Foot", "Ap", true);
export const FOOT_OBLIQUE_LAYOUT: SceneLayout = limbLayout(FOOT_OBLIQUE_FIGURE, LowerLimbSideView, "Foot", "Oblique", true);
export const ANKLE_AP_LAYOUT: SceneLayout = limbLayout(ANKLE_AP_FIGURE, LowerLimbSideView, "Ankle", "Ap", true);
export const ANKLE_LATERAL_LAYOUT: SceneLayout = limbLayout(ANKLE_LATERAL_FIGURE, LowerLimbSideView, "Ankle", "Lateral", true);

const LOWER_LIMB_LAYOUTS = {
  "knee-ap": KNEE_AP_LAYOUT,
  "knee-lateral": KNEE_LATERAL_LAYOUT,
  "foot-ap": FOOT_AP_LAYOUT,
  "foot-oblique": FOOT_OBLIQUE_LAYOUT,
  "ankle-ap": ANKLE_AP_LAYOUT,
  "ankle-lateral": ANKLE_LATERAL_LAYOUT,
} as const;

export function LowerLimbFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof LOWER_LIMB_LAYOUTS }) {
  return <PositioningView {...props} layout={LOWER_LIMB_LAYOUTS[sceneId]} />;
}

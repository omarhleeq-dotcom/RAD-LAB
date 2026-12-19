"use client";

import { ElbowSideView } from "./ElbowSideView";
import { ELBOW_AP_FIGURE, ELBOW_LATERAL_FIGURE } from "./figures-elbow";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";

export const ELBOW_AP_LAYOUT: SceneLayout = limbLayout(ELBOW_AP_FIGURE, ElbowSideView, "Elbow", "Ap");
export const ELBOW_LATERAL_LAYOUT: SceneLayout = limbLayout(ELBOW_LATERAL_FIGURE, ElbowSideView, "Elbow", "Lateral");

const ELBOW_LAYOUTS = { "elbow-ap": ELBOW_AP_LAYOUT, "elbow-lateral": ELBOW_LATERAL_LAYOUT } as const;

export function ElbowFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof ELBOW_LAYOUTS }) {
  return <PositioningView {...props} layout={ELBOW_LAYOUTS[sceneId]} />;
}

"use client";

import { HAND_LATERAL_FIGURE, HAND_PA_FIGURE } from "./figures-hand";
import { HandSideView } from "./HandSideView";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";

export const HAND_PA_LAYOUT: SceneLayout = limbLayout(HAND_PA_FIGURE, HandSideView, "Hand", "Pa");
export const HAND_LATERAL_LAYOUT: SceneLayout = limbLayout(HAND_LATERAL_FIGURE, HandSideView, "Hand", "Lateral");

const HAND_LAYOUTS = { "hand-pa": HAND_PA_LAYOUT, "hand-lateral": HAND_LATERAL_LAYOUT } as const;

export function HandFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof HAND_LAYOUTS }) {
  return <PositioningView {...props} layout={HAND_LAYOUTS[sceneId]} />;
}

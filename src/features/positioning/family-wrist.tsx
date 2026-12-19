"use client";

import { WRIST_LATERAL_FIGURE, WRIST_PA_FIGURE } from "./figures-wrist";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";
import { WristSideView } from "./WristSideView";

export const WRIST_PA_LAYOUT: SceneLayout = limbLayout(WRIST_PA_FIGURE, WristSideView, "Wrist", "Pa");
export const WRIST_LATERAL_LAYOUT: SceneLayout = limbLayout(WRIST_LATERAL_FIGURE, WristSideView, "Wrist", "Lateral");

const WRIST_LAYOUTS = { "wrist-pa": WRIST_PA_LAYOUT, "wrist-lateral": WRIST_LATERAL_LAYOUT } as const;

export function WristFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof WRIST_LAYOUTS }) {
  return <PositioningView {...props} layout={WRIST_LAYOUTS[sceneId]} />;
}

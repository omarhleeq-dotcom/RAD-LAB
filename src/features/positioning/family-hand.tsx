"use client";

import type { SimulationSettings } from "@/domain/simulation";
import { makeSideOrientation, NoOrientation, type DetectorFigure } from "./detector-figure-shared";
import { HandDrawing } from "./HandFigure";
import { HandSideView } from "./HandSideView";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";

const HandPaOrientation = makeSideOrientation("sceneHand", "ulnarSide", "thumbSide");
const handAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "hand-lateral" ? "altHandLateral" : "altHandPa", { deg: String(s.rotationDeg) });

const HAND_PROJECTIONS: Record<string, DetectorFigure> = {};

export const HAND_PA_FIGURE: DetectorFigure = {
  altKey: "positioningHand.alt",
  midlineKey: "positioningHand.midline",
  alt: handAlt,
  Drawing: HandDrawing,
  Orientation: HandPaOrientation,
  axis: { top: "sceneHand.fingers", bottom: "sceneHand.forearm" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: HAND_PROJECTIONS,
};

export const HAND_LATERAL_FIGURE: DetectorFigure = {
  altKey: "positioningHand.alt",
  midlineKey: "positioningHand.midline",
  alt: handAlt,
  Drawing: HandDrawing,
  Orientation: NoOrientation,
  axis: { top: "sceneHand.fingers", bottom: "sceneHand.forearm" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: HAND_PROJECTIONS,
};

HAND_PROJECTIONS["hand-pa"] = HAND_PA_FIGURE;
HAND_PROJECTIONS["hand-lateral"] = HAND_LATERAL_FIGURE;

export const HAND_PA_LAYOUT: SceneLayout = limbLayout(HAND_PA_FIGURE, HandSideView, "Hand", "Pa");
export const HAND_LATERAL_LAYOUT: SceneLayout = limbLayout(HAND_LATERAL_FIGURE, HandSideView, "Hand", "Lateral");

const HAND_LAYOUTS = { "hand-pa": HAND_PA_LAYOUT, "hand-lateral": HAND_LATERAL_LAYOUT } as const;

export function HandFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof HAND_LAYOUTS }) {
  return <PositioningView {...props} layout={HAND_LAYOUTS[sceneId]} />;
}

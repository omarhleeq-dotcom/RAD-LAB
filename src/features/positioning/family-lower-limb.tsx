"use client";

import type { SimulationSettings } from "@/domain/simulation";
import { makeSideOrientation, type DetectorFigure } from "./detector-figure-shared";
import { LowerLimbDrawing } from "./LowerLimbFigure";
import { LowerLimbSideView } from "./LowerLimbSideView";
import { PositioningView } from "./PositioningView";
import { limbLayout, type SceneLayout, type SceneProps } from "./scene-layout-types";

const KneeApOrientation = makeSideOrientation("sceneKnee", "lateralSide", "medialSide");
const KneeLateralOrientation = makeSideOrientation("sceneKnee", "front", "back");
const FootOrientation = makeSideOrientation("sceneFoot", "medialSide", "lateralSide");
const AnkleApOrientation = makeSideOrientation("sceneAnkle", "medialSide", "lateralSide");
const AnkleLateralOrientation = makeSideOrientation("sceneAnkle", "front", "back");

const kneeAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "knee-lateral" ? "altKneeLateral" : "altKneeAp", { deg: String(s.rotationDeg) });
const footAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "foot-oblique" ? "altFootOblique" : "altFootAp", { deg: String(s.rotationDeg) });
const ankleAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "ankle-lateral" ? "altAnkleLateral" : "altAnkleAp", { deg: String(s.rotationDeg) });

const LOWER_LIMB_PROJECTIONS: Record<string, DetectorFigure> = {};

const lowerLimbFigure = (
  altKey: string,
  midlineKey: string,
  alt: DetectorFigure["alt"],
  Orientation: DetectorFigure["Orientation"],
  axis: NonNullable<DetectorFigure["axis"]>,
): DetectorFigure => ({
  altKey,
  midlineKey,
  alt,
  Drawing: LowerLimbDrawing,
  Orientation,
  axis,
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: LOWER_LIMB_PROJECTIONS,
});

export const KNEE_AP_FIGURE = lowerLimbFigure("positioningKnee.alt", "positioningKnee.midline", kneeAlt, KneeApOrientation, { top: "sceneKnee.femur", bottom: "sceneKnee.tibia" });
export const KNEE_LATERAL_FIGURE = lowerLimbFigure("positioningKnee.alt", "positioningKnee.midlineLateral", kneeAlt, KneeLateralOrientation, { top: "sceneKnee.femur", bottom: "sceneKnee.tibia" });
export const FOOT_AP_FIGURE = lowerLimbFigure("positioningFoot.alt", "positioningFoot.midline", footAlt, FootOrientation, { top: "sceneFoot.toes", bottom: "sceneFoot.heel" });
export const FOOT_OBLIQUE_FIGURE: DetectorFigure = { ...FOOT_AP_FIGURE };
export const ANKLE_AP_FIGURE = lowerLimbFigure("positioningAnkle.alt", "positioningAnkle.midline", ankleAlt, AnkleApOrientation, { top: "sceneAnkle.tibia", bottom: "sceneAnkle.foot" });
export const ANKLE_LATERAL_FIGURE = lowerLimbFigure("positioningAnkle.alt", "positioningAnkle.midlineLateral", ankleAlt, AnkleLateralOrientation, { top: "sceneAnkle.tibia", bottom: "sceneAnkle.foot" });

Object.assign(LOWER_LIMB_PROJECTIONS, {
  "knee-ap": KNEE_AP_FIGURE,
  "knee-lateral": KNEE_LATERAL_FIGURE,
  "foot-ap": FOOT_AP_FIGURE,
  "foot-oblique": FOOT_OBLIQUE_FIGURE,
  "ankle-ap": ANKLE_AP_FIGURE,
  "ankle-lateral": ANKLE_LATERAL_FIGURE,
});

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

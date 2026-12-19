"use client";
import { PositioningView } from "./PositioningView";
import type { SceneLayout, SceneProps } from "./scene-layout-types";
import { SHOULDER_FIGURE } from "./ShoulderFigure";
import { ShoulderSideView } from "./ShoulderSideView";

/** Shoulder Grashey (S-SHOULDER-3): detector view of the right shoulder + a plan view of the erect set-up (body turn and the arm choice). */
export const SHOULDER_LAYOUT: SceneLayout = { figure: SHOULDER_FIGURE, SecondView: ShoulderSideView, texts: { detectorCaption: "positioningShoulder.detectorCaption", secondViewCaption: "positioningShoulder.sideViewCaption", schematicNote: "positioningShoulder.schematicNote", rotationHelp: "positioningShoulder.rotationHelp", markerConvention: "positioningShoulder.markerConvention", markerHint: "positioningShoulder.markerHint", rotationLabel: "positioningShoulder.rotation" } };

/** Local font metrics keep the landscape diagram's label pills inside their margin slots (as the pelvis scene); no earlier scene changes. */
export function ShoulderScene(props: SceneProps) {
  return <div className="shoulder-scene">
    <style>{".shoulder-scene svg { font-family: Arial, sans-serif; }"}</style>
    <PositioningView {...props} layout={SHOULDER_LAYOUT} />
  </div>;
}

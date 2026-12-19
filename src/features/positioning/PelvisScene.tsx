"use client";
import { PELVIS_FIGURE } from "./PelvisFigure";
import { PelvisSideView } from "./PelvisSideView";
import { PositioningView } from "./PositioningView";
import type { SceneLayout, SceneProps } from "./scene-layout-types";

export const PELVIS_LAYOUT: SceneLayout = { figure: PELVIS_FIGURE, SecondView: PelvisSideView, texts: { detectorCaption: "positioningPelvis.detectorCaption", secondViewCaption: "positioningPelvis.sideViewCaption", schematicNote: "positioningPelvis.schematicNote", rotationHelp: "positioningPelvis.rotationHelp", markerConvention: "positioningPelvis.markerConvention", markerHint: "positioningPelvis.markerHint", rotationLabel: "positioningPelvis.rotation" } };

/** Local font metrics keep the new landscape diagram's label pills inside its
 * established margin slots. No earlier scene typography or shared layout changes.
 */
export function PelvisScene(props: SceneProps) {
  return <div className="pelvis-scene">
    <style>{".pelvis-scene svg { font-family: Arial, sans-serif; }"}</style>
    <PositioningView {...props} layout={PELVIS_LAYOUT} />
  </div>;
}

"use client";

import { ApSupineView } from "./ApSupineView";
import { CHEST_AP_FIGURE, CHEST_LATERAL_FIGURE, CHEST_PA_FIGURE } from "./figures-chest";
import { ApPatientCues, LateralPatientCues, PatientCues } from "./PatientCues";
import { PlanView } from "./PlanView";
import { PositioningView } from "./PositioningView";
import type { SceneLayout, SceneProps } from "./scene-layout-types";

export const CHEST_PA_LAYOUT: SceneLayout = {
  figure: CHEST_PA_FIGURE,
  SecondView: PlanView,
  positionView: "second",
  Cues: PatientCues,
  texts: {
    detectorCaption: "positioning.frontView",
    secondViewCaption: "positioning.topView",
    schematicNote: "positioning.schematicNote",
    rotationHelp: "positioning.rotationHelp",
    markerConvention: "positioning.markerConvention",
  },
};

export const CHEST_LATERAL_LAYOUT: SceneLayout = {
  figure: CHEST_LATERAL_FIGURE,
  SecondView: PlanView,
  positionView: "second",
  Cues: LateralPatientCues,
  texts: {
    detectorCaption: "positioningLateral.sideView",
    secondViewCaption: "positioning.topView",
    schematicNote: "positioningLateral.schematicNote",
    rotationHelp: "positioningLateral.rotationHelp",
    markerConvention: "positioningLateral.markerConvention",
  },
};

export const CHEST_AP_SUPINE_LAYOUT: SceneLayout = {
  figure: CHEST_AP_FIGURE,
  SecondView: ApSupineView,
  positionView: "second",
  Cues: ApPatientCues,
  texts: {
    detectorCaption: "positioningAp.frontView",
    secondViewCaption: "positioningAp.sideViewCaption",
    schematicNote: "positioningAp.schematicNote",
    rotationHelp: "positioningAp.rotationHelp",
    markerConvention: "positioningAp.markerConvention",
  },
};

const CHEST_LAYOUTS = {
  "chest-pa-frontal": CHEST_PA_LAYOUT,
  "chest-lateral": CHEST_LATERAL_LAYOUT,
  "chest-ap-supine": CHEST_AP_SUPINE_LAYOUT,
} as const;

export function ChestFamilyScene({ sceneId, ...props }: SceneProps & { sceneId: keyof typeof CHEST_LAYOUTS }) {
  return <PositioningView {...props} layout={CHEST_LAYOUTS[sceneId]} />;
}

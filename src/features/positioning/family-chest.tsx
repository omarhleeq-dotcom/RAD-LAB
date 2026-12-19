"use client";

import { useTranslations } from "next-intl";
import type { SimulationSettings } from "@/domain/simulation";
import { fitAnatomyBox, regionToRect } from "@/features/simulation/geometry";
import { ApSupineView } from "./ApSupineView";
import { U, type DetectorFigure, type FigureProps, type OrientationProps } from "./detector-figure-shared";
import { FrontalFigure } from "./FrontalFigure";
import { LateralFigure } from "./LateralFigure";
import { ApPatientCues, LateralPatientCues, PatientCues } from "./PatientCues";
import { PlanView } from "./PlanView";
import { PositioningView } from "./PositioningView";
import type { SceneLayout, SceneProps } from "./scene-layout-types";
import { SceneLabel } from "./SceneParts";
import { LABEL_SIZE } from "./scene-style";
import { rotationVisual, scapulaOffset } from "./visual-model";

const chinKey = (s: SimulationSettings) => (s.chinPosition === "tucked" ? "chinTucked" : "chinLifted");

function PaDrawing({ radCase, settings, H, W, showGuides, hands }: FigureProps & { hands?: "hips" }) {
  const a = radCase.radiograph ? fitAnatomyBox(radCase.radiograph, radCase.requiredAnatomy).landmarkCm : regionToRect(radCase.requiredAnatomy);
  const rv = rotationVisual(settings.rotationDeg);
  const thoraxScale = settings.projection === "lateral-left" ? 0.45 : rv.thoraxScale;
  const lungY = a.y1 * U, lungH = (a.y2 - a.y1) * U, lungW = ((a.x2 - a.x1) * U) / 2 - 8;
  return <FrontalFigure W={W} H={H} thoraxScale={thoraxScale} rv={rv} lungY={lungY} lungH={lungH} lungW={lungW} scapula={scapulaOffset(settings.shoulderPosition ?? "rolled-forward")} chin={settings.chinPosition ?? "elevated"} showGuides={showGuides} hands={hands} />;
}

/** The erect PA chest: hands on the hips (RAD-072 part 3b). The AP and the chest lateral's frontal fallback keep `PaDrawing` (arms at the sides). */
const PaHipsDrawing = (props: FigureProps) => <PaDrawing {...props} hands="hips" />;

function PaOrientation({ W, showGuides }: OrientationProps) {
  const ts = useTranslations("scene");
  return (
    showGuides && (
      <>
        <SceneLabel x={-24} y={-22} size={LABEL_SIZE.detector}>{ts("patientRight")}</SceneLabel>
        <SceneLabel x={W + 22} y={-22} size={LABEL_SIZE.detector} anchor="end">{ts("patientLeft")}</SceneLabel>
      </>
    )
  );
}

function LateralDrawing(props: FigureProps) {
  const { radCase, settings, H, W, showGuides } = props;
  if (settings.projection !== "lateral-left") return <PaDrawing {...props} />;
  const a = radCase.radiograph ? fitAnatomyBox(radCase.radiograph, radCase.requiredAnatomy).landmarkCm : regionToRect(radCase.requiredAnatomy);
  const lungY = a.y1 * U, lungH = (a.y2 - a.y1) * U;
  return (
    <LateralFigure
      W={W}
      H={H}
      region={{ x: a.x1 * U, y: lungY, w: (a.x2 - a.x1) * U, h: lungH }}
      rotationDeg={settings.rotationDeg}
      chin={settings.chinPosition ?? "elevated"}
      armsRaised={settings.choices?.arms === "raised"}
      showGuides={showGuides}
    />
  );
}

function LateralOrientation(props: OrientationProps) {
  const { W, projection } = props;
  const ts = useTranslations("scene");
  if (projection !== undefined && projection !== "lateral-left") return <PaOrientation {...props} />;
  return (
    <>
      <SceneLabel x={-24} y={-22} size={LABEL_SIZE.detector}>{ts("anterior")}</SceneLabel>
      <SceneLabel x={W + 22} y={-22} size={LABEL_SIZE.detector} anchor="end">{ts("posterior")}</SceneLabel>
    </>
  );
}

export const CHEST_PA_FIGURE: DetectorFigure = {
  altKey: "positioning.alt",
  midlineKey: "positioning.midline",
  alt: (ts, s) =>
    ts("altFrontal", { chin: ts(chinKey(s)), shoulders: ts(s.shoulderPosition === "rolled-forward" ? "shouldersRolled" : "shouldersRelaxed") }),
  Drawing: PaHipsDrawing,
  Orientation: PaOrientation,
};

export const CHEST_AP_FIGURE: DetectorFigure = { ...CHEST_PA_FIGURE, Drawing: PaDrawing };

export const CHEST_LATERAL_FIGURE: DetectorFigure = {
  altKey: "positioningLateral.alt",
  midlineKey: "positioningLateral.midline",
  alt: (ts, s) =>
    s.projection === "lateral-left"
      ? ts("altLateral", { arms: ts(s.choices?.arms === "raised" ? "armsRaised" : "armsLowered"), chin: ts(chinKey(s)) })
      : CHEST_PA_FIGURE.alt(ts, s),
  Drawing: LateralDrawing,
  Orientation: LateralOrientation,
};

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

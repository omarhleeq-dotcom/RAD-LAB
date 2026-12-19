"use client";

import { useTranslations } from "next-intl";
import type { SimulationSettings } from "@/domain/simulation";
import { makeSideOrientation, type DetectorFigure, type OrientationProps } from "./detector-figure-shared";
import { ElbowDrawing } from "./ElbowFigure";
import { SceneLabel } from "./SceneParts";
import { LABEL_SIZE } from "./scene-style";

const ElbowApOrientation = makeSideOrientation("sceneElbow", "medialSide", "lateralSide");

function ElbowLateralOrientation({ showGuides }: OrientationProps) {
  const ts = useTranslations("sceneElbow");
  return (
    showGuides && (
      <>
        <SceneLabel x={-24} y={-22} size={LABEL_SIZE.detector}>{ts("forearmSide")}</SceneLabel>
      </>
    )
  );
}

const elbowAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "elbow-lateral" ? "altElbowLateral" : "altElbowAp", { deg: String(s.rotationDeg) });

const ELBOW_PROJECTIONS: Record<string, DetectorFigure> = {};

export const ELBOW_AP_FIGURE: DetectorFigure = {
  altKey: "positioningElbow.alt",
  midlineKey: "positioningElbow.midline",
  alt: elbowAlt,
  Drawing: ElbowDrawing,
  Orientation: ElbowApOrientation,
  axis: { top: "sceneElbow.upperArm", bottom: "sceneElbow.forearm" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: ELBOW_PROJECTIONS,
};

export const ELBOW_LATERAL_FIGURE: DetectorFigure = {
  altKey: "positioningElbow.alt",
  midlineKey: "positioningElbow.midlineLateral",
  alt: elbowAlt,
  Drawing: ElbowDrawing,
  Orientation: ElbowLateralOrientation,
  axis: { top: "sceneElbow.upperArm", bottom: "sceneElbow.elbowPoint" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: ELBOW_PROJECTIONS,
};

ELBOW_PROJECTIONS["elbow-ap"] = ELBOW_AP_FIGURE;
ELBOW_PROJECTIONS["elbow-lateral"] = ELBOW_LATERAL_FIGURE;

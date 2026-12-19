"use client";

import type { SimulationSettings } from "@/domain/simulation";
import { makeSideOrientation, NoOrientation, type DetectorFigure } from "./detector-figure-shared";
import { WristDrawing } from "./WristFigure";

const WristPaOrientation = makeSideOrientation("sceneWrist", "ulnarSide", "thumbSide");
const wristAlt = (ts: (key: string, values?: Record<string, string>) => string, s: SimulationSettings) =>
  ts(s.projection === "wrist-lateral" ? "altWristLateral" : "altWristPa", { deg: String(s.rotationDeg) });

const WRIST_PROJECTIONS: Record<string, DetectorFigure> = {};

export const WRIST_PA_FIGURE: DetectorFigure = {
  altKey: "positioningWrist.alt",
  midlineKey: "positioningWrist.midline",
  alt: wristAlt,
  Drawing: WristDrawing,
  Orientation: WristPaOrientation,
  axis: { top: "sceneWrist.fingers", bottom: "sceneWrist.forearm" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: WRIST_PROJECTIONS,
};

export const WRIST_LATERAL_FIGURE: DetectorFigure = {
  altKey: "positioningWrist.alt",
  midlineKey: "positioningWrist.midline",
  alt: wristAlt,
  Drawing: WristDrawing,
  Orientation: NoOrientation,
  axis: { top: "sceneWrist.fingers", bottom: "sceneWrist.forearm" },
  crispMarker: true,
  marginGuideLabels: true,
  projectionFigures: WRIST_PROJECTIONS,
};

WRIST_PROJECTIONS["wrist-pa"] = WRIST_PA_FIGURE;
WRIST_PROJECTIONS["wrist-lateral"] = WRIST_LATERAL_FIGURE;

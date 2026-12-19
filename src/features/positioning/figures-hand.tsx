"use client";

import type { SimulationSettings } from "@/domain/simulation";
import { makeSideOrientation, NoOrientation, type DetectorFigure } from "./detector-figure-shared";
import { HandDrawing } from "./HandFigure";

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

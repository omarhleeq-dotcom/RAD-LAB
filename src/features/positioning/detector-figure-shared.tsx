"use client";

import type { ComponentType } from "react";
import { useTranslations } from "next-intl";
import type { RadCase } from "@/domain/case";
import type { SimulationSettings } from "@/domain/simulation";
import { SceneLabel } from "./SceneParts";
import { LABEL_SIZE } from "./scene-style";

/** Drawing scale: SVG units per detector cm (shared with the workspace). */
export const U = 10;

export interface FigureProps {
  /** Only the existing drawing geometry, never a grading rule or target. */
  radCase: Pick<RadCase, "detector" | "requiredAnatomy" | "requiredProjection"> & Partial<Pick<RadCase, "radiograph">>;
  settings: SimulationSettings;
  showGuides: boolean;
  /** Detector size in drawing units. */
  W: number;
  H: number;
}

export interface OrientationProps {
  W: number;
  showGuides: boolean;
  /** The selected projection, for the figures whose drawing follows it (RAD-072 1b, T1: the chest lateral exam). Others ignore it. */
  projection?: string;
}

export interface DetectorFigure {
  /** Full message path of the SVG's group label and of the midline guide label. */
  altKey: string;
  midlineKey: string;
  /** Text alternative of the drawing, built from the learner's own settings (`scene.alt*`). */
  alt: (ts: (key: string, values?: Record<string, string>) => string, settings: SimulationSettings) => string;
  /** The patient drawing, in detector space (never mirrored by RTL). */
  Drawing: ComponentType<FigureProps>;
  /** The side labels of the orientation row (Head / Feet are drawn by the workspace for every figure unless `axis` replaces them). */
  Orientation: ComponentType<OrientationProps>;
  /**
   * Optional (S14.1c): full message paths of the labels at the TOP and the BOTTOM of the detector view when "Head / Feet" is not the
   * patient's axis along it (a wrist: fingers toward the top, forearm toward the bottom). Absent = Head / Feet, as before.
   */
  axis?: { top: string; bottom: string };
  /**
   * Optional (S-VIS-1-1): draw the side marker as a small, crisp plate (one thin outline, no heavy stroke) so it does not read as a
   * doubled shadow on a small limb drawing. Visual only: the hit area, the position and the scoring are unchanged. Absent = the
   * shared marker of the chest scenes (byte-identical).
   */
  crispMarker?: boolean;
  /**
   * Optional (S-VIS-1-4): draw the midline and target-region guide labels small, in the free top margin band (right-aligned),
   * instead of inside the detector where they can sit on the anatomy, the crosshair or the field edge. Absent = the shared
   * placement of the chest scenes (byte-identical).
   */
  marginGuideLabels?: boolean;
  /**
   * Optional (Batch 5 split): family-local projection → figure lookup for margin-guide label switching, keeping `DetectorWorkspace`
   * free of the full `DETECTOR_FIGURES` barrel.
   */
  projectionFigures?: Readonly<Record<string, DetectorFigure>>;
}

export const NoOrientation = () => null;

/** Shared side-label pair for limb detector figures (`W + 24` margin; chest PA retains its exact `W + 22` in `family-chest.tsx`). */
export function makeSideOrientation(ns: string, leftKey: string, rightKey: string): ComponentType<OrientationProps> {
  return function SideOrientation({ W, showGuides }: OrientationProps) {
    const ts = useTranslations(ns as never) as unknown as (key: string) => string;
    return (
      showGuides && (
        <>
          <SceneLabel x={-24} y={-22} size={LABEL_SIZE.detector}>{ts(leftKey)}</SceneLabel>
          <SceneLabel x={W + 24} y={-22} size={LABEL_SIZE.detector} anchor="end">{ts(rightKey)}</SceneLabel>
        </>
      )
    );
  };
}

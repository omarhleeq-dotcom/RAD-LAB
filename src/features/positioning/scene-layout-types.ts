import type { ComponentType } from "react";
import type { RadCase } from "@/domain/case";
import type { SimulationMode, SimulationSettings } from "@/domain/simulation";
import type { DetectorSection, WorkspaceTab } from "@/features/simulation/workspace-tabs";
import type { DetectorFigure } from "./detector-figure-shared";
import type { CuesProps } from "./PatientCues";
import type { SceneEnlarge, SceneSlots } from "./PositioningView";

/** The second view beside the detector view (plan view from above, or a side view of the set-up). */
export interface SecondViewProps {
  radCase: RadCase;
  settings: SimulationSettings;
  showGuides: boolean;
}

/** Full message paths (`namespace.key`) of the texts that differ between scenes. */
export interface SceneTexts {
  /** Caption under the detector view. */
  detectorCaption: string;
  /** Caption under the second view. */
  secondViewCaption: string;
  schematicNote: string;
  rotationHelp: string;
  /** Marker-convention note (shown with the guides ON). */
  markerConvention: string;
  /** Optional (S14.1c): the marker hint and the rotation label when the common (chest-worded) ones do not fit, e.g. a limb. Absent = `positioning.markerHint` / `positioning.rotation`. */
  markerHint?: string;
  rotationLabel?: string;
}

export interface SceneLayout {
  figure: DetectorFigure;
  SecondView: ComponentType<SecondViewProps>;
  /** Phone (RAD-101 D4): the view shown in the Position and Patient-instructions steps, where rotation and the set-up are
   *  set. Absent = the detector view (it draws the rotation for limbs, pelvis and shoulder); "second" for the chest family. */
  positionView?: "second";
  /** The patient-cues panel (chin / shoulders). Absent (S14.1b) for a scene without those cues, e.g. a limb. */
  Cues?: ComponentType<CuesProps>;
  texts: SceneTexts;
}

export interface SceneProps {
  radCase: RadCase;
  settings: SimulationSettings;
  mode: SimulationMode;
  onChange: <K extends keyof SimulationSettings>(key: K, value: SimulationSettings[K]) => void;
  disabled: boolean;
  /** Phone layout (UI-3): portal targets for the control groups; omitted on desktop and in the scene-dom guards. */
  slots?: SceneSlots;
  /** Phone layout (UI-3): the "Enlarge scene" toggle of the scene header; omitted on desktop and in the scene-dom guards. */
  enlarge?: SceneEnlarge;
  /** Phone layout (RAD-101 D4): the open step; the scene view follows it. Omitted on desktop and in the scene-dom guards. */
  step?: WorkspaceTab;
  /** Phone layout (RAD-101 D3/D4): the open section of step 2 "Detector". */
  section?: DetectorSection;
}

/** Shared limb layout builder (identical message paths to the pre-split `scene-layouts.tsx` entries). */
export const limbLayout = (
  figure: DetectorFigure,
  SecondView: ComponentType<SecondViewProps>,
  ns: string,
  kind: string,
  rotationByKind = false,
): SceneLayout => ({
  figure,
  SecondView,
  texts: {
    detectorCaption: `positioning${ns}.detectorCaption${kind}`,
    secondViewCaption: `positioning${ns}.sideViewCaption`,
    schematicNote: `positioning${ns}.schematicNote`,
    rotationHelp: `positioning${ns}.rotationHelp${kind}`,
    markerConvention: `positioning${ns}.markerConvention`,
    markerHint: `positioning${ns}.markerHint`,
    rotationLabel: `positioning${ns}.rotation${rotationByKind ? kind : ""}`,
  },
});

import { PROJECTIONS } from "@/data/projections";
import type { SceneId } from "@/domain/exam";
import type { ProjectionId } from "@/domain/simulation";
import { wordingNsOf } from "@/features/radiograph/wording";

export type Messages = Record<string, unknown>;

const LAYOUT_NAMESPACES = ["common", "shell", "account", "terms", "rad085Disclosure"] as const;

export const ROUTE_NAMESPACES = {
  home: ["training", "home", "c2"],
  training: ["training", "categories"],
  modality: ["library", "training"],
  account: ["training", "supervisor"],
  supervisor: ["supervisor"],
  emergency: ["emergency", "assessConsentUi", "assessConsentV2", "assessHistory"],
  feedback: ["c2"],
  assess: ["assess", "assessImport", "manualGrading", "assessConsentUi", "assessConsentV2", "assessHistory", "workspace"],
  owner: [
    "owner",
    "ownerUx",
    "ownerAssignments",
    "training",
    "categories",
    "c2",
    "emergency",
    "supervisor",
    "assessAdmin",
    "assessContent",
    "assessImport",
    "manualGrading",
    "assessConsentUi",
    "assessConsentV2",
    "assessHistory",
  ],
  simulation: ["legacy"],
} as const satisfies Record<string, readonly string[]>;

const PRACTICE_BASE_NAMESPACES = [
  "notFound",
  "workspace",
  "result",
  "sex",
  "console",
  "patient",
  "technique",
  "categories",
  "evidence",
  "feedback",
  "positioning",
  "scene",
] as const;

const SCENE_NAMESPACES: Readonly<Record<SceneId, readonly string[]>> = {
  "chest-pa-frontal": [],
  "chest-lateral": ["positioningLateral"],
  "chest-ap-supine": ["positioningAp"],
  "pelvis-ap-supine": ["positioningPelvis", "scenePelvis"],
  "shoulder-grashey-erect": ["positioningShoulder", "sceneShoulder"],
  "wrist-pa": ["positioningWrist", "sceneWrist"],
  "wrist-lateral": ["positioningWrist", "sceneWrist"],
  "hand-pa": ["positioningHand", "sceneHand"],
  "hand-lateral": ["positioningHand", "sceneHand"],
  "elbow-ap": ["positioningElbow", "sceneElbow"],
  "elbow-lateral": ["positioningElbow", "sceneElbow"],
  "foot-ap": ["positioningFoot", "sceneFoot"],
  "foot-oblique": ["positioningFoot", "sceneFoot"],
  "knee-ap": ["positioningKnee", "sceneKnee"],
  "knee-lateral": ["positioningKnee", "sceneKnee"],
  "ankle-ap": ["positioningAnkle", "sceneAnkle"],
  "ankle-lateral": ["positioningAnkle", "sceneAnkle"],
};

const ALL_WORDING_NAMESPACES = new Set(
  Object.values(PROJECTIONS)
    .map((p) => p.wordingNs)
    .filter((ns): ns is string => Boolean(ns)),
);

export function pickNamespaces(all: Messages, namespaces: readonly string[]): Messages {
  const picked: Messages = {};
  for (const ns of namespaces) {
    if (Object.hasOwn(all, ns)) picked[ns] = all[ns];
  }
  return picked;
}

function asRecord(value: unknown): Messages | undefined {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Messages) : undefined;
}

export function layoutMessages(all: Messages): Messages {
  const base = pickNamespaces(all, LAYOUT_NAMESPACES);
  const emergency = asRecord(all.emergency);
  if (emergency && Object.hasOwn(emergency, "menuEntry")) {
    base.emergency = { menuEntry: emergency.menuEntry };
  }
  const supervisor = asRecord(all.supervisor);
  if (supervisor && Object.hasOwn(supervisor, "title")) {
    base.supervisor = { title: supervisor.title };
  }
  return base;
}

export function practiceMessages(all: Messages, sceneId: SceneId, projections: readonly (ProjectionId | undefined)[]): Messages {
  const sceneNs = Object.hasOwn(SCENE_NAMESPACES, sceneId) ? SCENE_NAMESPACES[sceneId]! : [];
  const base = pickNamespaces(all, [...PRACTICE_BASE_NAMESPACES, ...sceneNs]);
  const radAll = asRecord(all.radiograph);
  if (radAll) {
    const allowedWordings = new Set(projections.map((p) => wordingNsOf(p)).filter((ns): ns is string => Boolean(ns)));
    const radiograph: Messages = {};
    for (const [key, value] of Object.entries(radAll)) {
      if (!ALL_WORDING_NAMESPACES.has(key) || allowedWordings.has(key)) {
        radiograph[key] = value;
      }
    }
    base.radiograph = radiograph;
  }
  return base;
}

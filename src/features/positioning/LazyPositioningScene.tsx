"use client";

import dynamic from "next/dynamic";
import { getExamMeta } from "@/data/exams/meta";
import type { SceneId } from "@/domain/exam";
import type { SceneProps } from "./scene-layout-types";

const ChestFamily = dynamic(() => import("./family-chest").then((m) => m.ChestFamilyScene), { ssr: false });
const WristFamily = dynamic(() => import("./family-wrist").then((m) => m.WristFamilyScene), { ssr: false });
const HandFamily = dynamic(() => import("./family-hand").then((m) => m.HandFamilyScene), { ssr: false });
const ElbowFamily = dynamic(() => import("./family-elbow").then((m) => m.ElbowFamilyScene), { ssr: false });
const LowerLimbFamily = dynamic(() => import("./family-lower-limb").then((m) => m.LowerLimbFamilyScene), { ssr: false });
const PelvisFamily = dynamic(() => import("./PelvisScene").then((m) => m.PelvisScene), { ssr: false });
const ShoulderFamily = dynamic(() => import("./ShoulderScene").then((m) => m.ShoulderScene), { ssr: false });

/** Lazy family dispatcher for `/practice`: loads only the active exam's positioning family chunk. */
export function LazyPositioningScene(props: SceneProps) {
  const id: SceneId | undefined = getExamMeta(props.radCase.id.split("/")[0]!)?.sceneId;
  if (!id) return null;
  switch (id) {
    case "chest-pa-frontal":
    case "chest-lateral":
    case "chest-ap-supine":
      return <ChestFamily {...props} sceneId={id} />;
    case "wrist-pa":
    case "wrist-lateral":
      return <WristFamily {...props} sceneId={id} />;
    case "hand-pa":
    case "hand-lateral":
      return <HandFamily {...props} sceneId={id} />;
    case "elbow-ap":
    case "elbow-lateral":
      return <ElbowFamily {...props} sceneId={id} />;
    case "foot-ap":
    case "foot-oblique":
    case "knee-ap":
    case "knee-lateral":
    case "ankle-ap":
    case "ankle-lateral":
      return <LowerLimbFamily {...props} sceneId={id} />;
    case "pelvis-ap-supine":
      return <PelvisFamily {...props} />;
    case "shoulder-grashey-erect":
      return <ShoulderFamily {...props} />;
  }
}

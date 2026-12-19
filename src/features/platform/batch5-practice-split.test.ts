// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CASES, getCase } from "@/data/cases";
import { EXAMS } from "@/data/exams";
import { SCENE_IDS } from "@/domain/exam";
import { DETECTOR_FIGURES } from "@/features/positioning/detector-figures";
import { sceneIdOf } from "@/features/positioning/scenes";
import { useSimulationStore } from "@/stores/simulation-store";

const nav = vi.hoisted(() => ({ caseParam: null as string | null }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => ({ get: (key: string) => (key === "case" ? nav.caseParam : null) }),
}));
vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
vi.mock("@/i18n/navigation", () => ({ Link: ({ href, children }: { href: string; children: unknown }) => h("a", { href }, children as never) }));
vi.mock("@/features/simulation/SimulationWorkspace", () => ({
  SimulationWorkspace: ({ radCase, backHref }: { radCase?: { id: string }; backHref?: string }) =>
    h("div", { "data-testid": "ws", "data-case": radCase?.id ?? "", "data-back": backHref ?? "" }),
}));
vi.mock("@/features/positioning/family-chest", async (importOriginal) => ({ ...(await importOriginal<object>()), ChestFamilyScene: ({ sceneId }: { sceneId: string }) => h("div", { "data-scene": sceneId }) }));
vi.mock("@/features/positioning/family-wrist", async (importOriginal) => ({ ...(await importOriginal<object>()), WristFamilyScene: ({ sceneId }: { sceneId: string }) => h("div", { "data-scene": sceneId }) }));
vi.mock("@/features/positioning/family-hand", async (importOriginal) => ({ ...(await importOriginal<object>()), HandFamilyScene: ({ sceneId }: { sceneId: string }) => h("div", { "data-scene": sceneId }) }));
vi.mock("@/features/positioning/family-elbow", async (importOriginal) => ({ ...(await importOriginal<object>()), ElbowFamilyScene: ({ sceneId }: { sceneId: string }) => h("div", { "data-scene": sceneId }) }));
vi.mock("@/features/positioning/family-lower-limb", async (importOriginal) => ({ ...(await importOriginal<object>()), LowerLimbFamilyScene: ({ sceneId }: { sceneId: string }) => h("div", { "data-scene": sceneId }) }));
vi.mock("@/features/positioning/PelvisScene", () => ({ PelvisScene: () => h("div", { "data-scene": "pelvis-ap-supine" }) }));
vi.mock("@/features/positioning/ShoulderScene", () => ({ ShoulderScene: () => h("div", { "data-scene": "shoulder-grashey-erect" }) }));

import { PracticeEntry } from "./PracticeEntry";
import { LazyPositioningScene } from "@/features/positioning/LazyPositioningScene";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  nav.caseParam = null;
  useSimulationStore.setState({ activeCase: null, settings: null, result: null, phase: "setup", attempt: 1 });
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("Batch 5 /practice split invariants", () => {
  it("serializes every RadCase losslessly via JSON round-trip", () => {
    expect(CASES.length).toBe(EXAMS.length);
    for (const c of CASES) {
      const json = JSON.stringify(c);
      expect(JSON.parse(json), c.id).toEqual(c);
    }
  });

  it("matches sceneIdOf to EXAMS for every composed case", () => {
    for (const c of CASES) {
      const exam = EXAMS.find((e) => e.id === c.id.split("/")[0]);
      expect(exam, c.id).toBeDefined();
      expect(sceneIdOf(c), c.id).toBe(exam!.scene.id);
    }
  });

  it("covers every limb exam availableProjection inside its figure.projectionFigures map", () => {
    for (const exam of EXAMS) {
      const fig = DETECTOR_FIGURES[exam.scene.id];
      if (!fig?.marginGuideLabels) continue;
      expect(fig.projectionFigures, exam.id).toBeDefined();
      for (const proj of exam.availableProjections) {
        expect(fig.projectionFigures?.[proj], `${exam.id}:${proj}`).toBe(DETECTOR_FIGURES[proj]);
      }
    }
  });

  it("supports sync RadCase load and sequence-guarded async string fallback in simulation-store", async () => {
    const wrist = getCase("wrist-pa")!;
    const hand = getCase("hand-pa")!;
    useSimulationStore.getState().loadCase(wrist);
    expect(useSimulationStore.getState().activeCase?.id).toBe("wrist-pa");

    // Stale async string load superseded by synchronous loadCase must not overwrite activeCase.
    useSimulationStore.getState().loadCase("elbow-ap");
    useSimulationStore.getState().loadCase(hand);
    await new Promise((r) => setTimeout(r, 30));
    expect(useSimulationStore.getState().activeCase?.id).toBe("hand-pa");

    // Standalone async string load resolves normally when not superseded.
    useSimulationStore.getState().loadCase("elbow-ap");
    await vi.waitFor(() => expect(useSimulationStore.getState().activeCase?.id).toBe("elbow-ap"));
  });

  it("resolves default case, explicit ?case=, and unknown ?case= in PracticeEntry", async () => {
    const wrist = getCase("wrist-pa")!;
    const cases = [{ caseDefId: "default", radCase: wrist }, { caseDefId: "alt", radCase: { ...wrist, id: "wrist-pa/alt" } }];
    const renderEntry = () => act(async () => root.render(h(PracticeEntry, { modality: "xray", examId: "wrist-pa", defaultCaseId: "default", backHref: "/xray#category=upper", cases })));

    await renderEntry();
    expect(container.querySelector("[data-testid='ws']")?.getAttribute("data-case")).toBe("wrist-pa");
    expect(container.querySelector("[data-testid='ws']")?.getAttribute("data-back")).toBe("/xray#category=upper");

    nav.caseParam = "alt";
    await renderEntry();
    expect(container.querySelector("[data-testid='ws']")?.getAttribute("data-case")).toBe("wrist-pa/alt");

    nav.caseParam = "missing";
    await renderEntry();
    expect(container.querySelector("[data-testid='ws']")).toBeNull();
    expect(container.textContent).toContain("caseTitle");
  });

  it("dispatches every registered SceneId through LazyPositioningScene without throwing", async () => {
    expect([...SCENE_IDS].sort()).toEqual(EXAMS.map((e) => e.scene.id).sort());
    for (const exam of EXAMS) {
      const c = getCase(exam.id)!;
      await act(async () => {
        root.render(h(LazyPositioningScene, { radCase: c, settings: c.initialSettings, mode: "practice", onChange: () => {}, disabled: false }));
      });
      await vi.waitFor(() => expect(container.querySelector("[data-scene]")?.getAttribute("data-scene")).toBe(exam.scene.id));
    }
  });
});

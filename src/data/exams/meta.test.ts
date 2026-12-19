import { describe, expect, it } from "vitest";
import { EXAMS } from "./index";
import { EXAM_META, getExamMeta } from "./meta";

describe("EXAM_META parity with EXAMS", () => {
  it("lists every registered exam in exact order with matching metadata, critical findings, and rule labels", () => {
    expect(EXAM_META.map((e) => e.id)).toEqual(EXAMS.map((e) => e.id));
    for (const exam of EXAMS) {
      const meta = getExamMeta(exam.id);
      expect(meta, exam.id).toBeDefined();
      expect(meta?.id).toBe(exam.id);
      expect(meta?.sceneId).toBe(exam.scene.id);
      expect(meta?.modality).toBe(exam.modality);
      expect(meta?.title).toEqual(exam.title);
      expect(meta?.criticalLabels).toEqual(
        Object.fromEntries(exam.scoring.criticalFindings.map((f) => [f.id, f.label])),
      );
      expect(meta?.ruleLabels).toEqual(
        Object.fromEntries(exam.rules.map((r) => [r.id, r.label])),
      );
    }
  });

  it("returns undefined for unknown keys including Object prototype names", () => {
    expect(getExamMeta("non-existent-exam")).toBeUndefined();
    expect(getExamMeta("toString")).toBeUndefined();
    expect(getExamMeta("__proto__")).toBeUndefined();
  });
});

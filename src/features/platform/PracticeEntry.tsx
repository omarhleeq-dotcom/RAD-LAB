"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { NotFoundView } from "@/components/shell/NotFoundView";
import type { RadCase } from "@/domain/case";
import { SimulationWorkspace } from "@/features/simulation/SimulationWorkspace";
import { examPath } from "./routes";

export interface PracticeCaseOption {
  caseDefId: string;
  radCase: RadCase;
}

/**
 * Practice for one exam. Only this exam's composed cases are passed from the server page so the client bundle
 * does not ship the full `EXAMS`/`CASES` registries. An unknown `?case=` shows an in-page not-found.
 */
export function PracticeEntry({
  modality,
  examId,
  defaultCaseId,
  backHref,
  cases,
}: {
  modality: string;
  examId: string;
  defaultCaseId: string;
  backHref: string;
  cases: readonly PracticeCaseOption[];
}) {
  const t = useTranslations("notFound");
  const param = useSearchParams().get("case");
  const target = param || defaultCaseId;
  const radCase = cases.find((entry) => entry.caseDefId === target)?.radCase;
  if (!radCase) {
    return <NotFoundView title={t("caseTitle")} body={t("caseBody")} linkLabel={t("backToExam")} href={examPath(modality, examId)} />;
  }
  return <SimulationWorkspace radCase={radCase} backHref={backHref} />;
}

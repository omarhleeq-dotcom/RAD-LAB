import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { describe, expect, it } from "vitest";
import { EXAMS } from "@/data/exams";
import { PROJECTIONS } from "@/data/projections";
import { ResultPanel } from "@/features/evaluation/ResultPanel";
import { evaluate } from "@/features/evaluation/engine";
import { composeCase } from "@/features/exam/compose";
import { casesOf } from "@/features/platform/resolve";
import { PositioningScene } from "@/features/positioning/scenes";
import { wordingNsOf } from "@/features/radiograph/wording";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";
import { MergeMessages } from "./MergeMessages";
import { layoutMessages, pickNamespaces, practiceMessages, ROUTE_NAMESPACES, type Messages } from "./scope";

const LOCALES = { en, ar } as const;
const ALL_WORDING_NAMESPACES = Object.values(PROJECTIONS)
  .map((p) => p.wordingNs)
  .filter((ns): ns is string => Boolean(ns));

function renderWithIntl(locale: "en" | "ar", messages: Messages, node: ReactNode) {
  const errors: string[] = [];
  const Provider = NextIntlClientProvider as ComponentType<Record<string, unknown>>;
  const html = renderToStaticMarkup(
    createElement(
      Provider,
      {
        locale,
        messages,
        timeZone: "UTC",
        onError: (err: unknown) => {
          errors.push(err instanceof Error ? err.message : String(err));
        },
      },
      node,
    ),
  );
  return { html, errors };
}

function ProbeEmergencyAndSupervisor() {
  const tc = useTranslations("common");
  const ts = useTranslations("shell");
  const te = useTranslations("emergency");
  const tsup = useTranslations("supervisor");
  return createElement(
    "div",
    null,
    [tc("appName"), ts("library"), te("menuEntry"), te("pageTitle"), tsup("title"), tsup("notSupervisor")].join("|"),
  );
}

describe("i18n message scoping (RAD-110 Batch 2a)", () => {
  for (const locale of ["en", "ar"] as const) {
    const full = LOCALES[locale] as Messages;

    it(`layoutMessages(${locale}) keeps only layout namespaces and omits heavy route namespaces`, () => {
      const scoped = layoutMessages(full);
      expect(Object.keys(scoped).sort()).toEqual([
        "account",
        "common",
        "emergency",
        "rad085Disclosure",
        "shell",
        "supervisor",
        "terms",
      ]);
      expect(Object.keys(scoped.emergency as Messages)).toEqual(["menuEntry"]);
      expect(Object.keys(scoped.supervisor as Messages)).toEqual(["title"]);
      for (const excluded of ["radiograph", "owner", "assess", "positioning", "supervisorReview", "c2", "training"]) {
        expect(Object.hasOwn(scoped, excluded)).toBe(false);
      }
    });

    it(`ROUTE_NAMESPACES(${locale}) exist and MergeMessages preserves layout + route keys`, () => {
      for (const namespaces of Object.values(ROUTE_NAMESPACES)) {
        for (const ns of namespaces) {
          expect(Object.hasOwn(full, ns), `${locale}.${ns}`).toBe(true);
        }
      }
      expect(ROUTE_NAMESPACES.emergency).toEqual(["emergency", "assessConsentUi", "assessConsentV2", "assessHistory"]);

      const mergedSubset = pickNamespaces(full, ["emergency", "supervisor"]);
      const fullRes = renderWithIntl(locale, full, createElement(ProbeEmergencyAndSupervisor));
      const scopedRes = renderWithIntl(
        locale,
        layoutMessages(full),
        createElement(
          MergeMessages as ComponentType<{ messages: Messages }>,
          { messages: mergedSubset },
          createElement(ProbeEmergencyAndSupervisor),
        ),
      );
      expect(fullRes.errors).toEqual([]);
      expect(scopedRes.errors).toEqual([]);
      expect(scopedRes.html).toBe(fullRes.html);
    });

    it(`practiceMessages(${locale}) isolates scene/wording keys and renders all 17 EXAMS byte-identically`, () => {
      for (const exam of EXAMS) {
        const defs = casesOf(exam);
        expect(defs.length).toBeGreaterThan(0);
        const projections = defs.map((c) => c.radiograph.projection);
        const pMessages = practiceMessages(full, exam.scene.id, projections);
        const expectedWordings = new Set(projections.map((p) => wordingNsOf(p)).filter((ns): ns is string => Boolean(ns)));

        const rad = pMessages.radiograph as Messages;
        expect(rad).toBeDefined();
        expect(Object.hasOwn(rad, "educationalNote")).toBe(true);
        for (const w of ALL_WORDING_NAMESPACES) {
          expect(Object.hasOwn(rad, w), `${exam.id}:${w}`).toBe(expectedWordings.has(w));
        }

        const combined: Messages = { ...layoutMessages(full), ...pMessages };
        for (const def of defs) {
          const radCase = composeCase(exam, def);
          const sceneFull = renderWithIntl(
            locale,
            full,
            createElement(PositioningScene, {
              radCase,
              settings: radCase.initialSettings,
              mode: "practice",
              onChange() {},
              disabled: false,
            }),
          );
          const sceneScoped = renderWithIntl(
            locale,
            combined,
            createElement(PositioningScene, {
              radCase,
              settings: radCase.initialSettings,
              mode: "practice",
              onChange() {},
              disabled: false,
            }),
          );
          expect(sceneFull.errors, `${locale}:${radCase.id}:scene:full`).toEqual([]);
          expect(sceneScoped.errors, `${locale}:${radCase.id}:scene:scoped`).toEqual([]);
          expect(sceneScoped.html, `${locale}:${radCase.id}:scene`).toBe(sceneFull.html);

          for (const settings of [radCase.initialSettings, { ...radCase.initialSettings, rotationDeg: 8, sideMarker: null }]) {
            const result = evaluate(radCase, settings);
            const resFull = renderWithIntl(
              locale,
              full,
              createElement(ResultPanel, {
                radCase,
                settings,
                result,
                onRetry() {},
                onRestart() {},
              }),
            );
            const resScoped = renderWithIntl(
              locale,
              combined,
              createElement(ResultPanel, {
                radCase,
                settings,
                result,
                onRetry() {},
                onRestart() {},
              }),
            );
            expect(resFull.errors, `${locale}:${radCase.id}:result:full`).toEqual([]);
            expect(resScoped.errors, `${locale}:${radCase.id}:result:scoped`).toEqual([]);
            expect(resScoped.html, `${locale}:${radCase.id}:result`).toBe(resFull.html);
          }
        }
      }
    });
  }
});

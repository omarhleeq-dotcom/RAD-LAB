// Shared browser launch, consent-version lookup, temp output directory and synthetic shell RPC mocks for manual QA scripts.
import { mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

export const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "*",
};

export function resolveChromiumPath() {
  return process.env.CHROMIUM || chromium.executablePath();
}

export function launchBrowser(options = {}) {
  return chromium.launch({
    args: ["--no-sandbox"],
    ...options,
    ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}),
  });
}

export function readConsentVersion() {
  const source = readFileSync("src/features/pilot/consent.ts", "utf8");
  const literal = source.match(/CONSENT_VERSION\s*(?::\s*string\s*)?=\s*(['"])(\d{4}-\d{2}-\d{2})\1/);
  if (literal) return literal[2];
  const ternary = source.match(
    /CONSENT_VERSION\s*(?::\s*string\s*)?=\s*RAD085_REVIEW_AVAILABLE\s*\?\s*(['"])(\d{4}-\d{2}-\d{2})\1\s*:\s*(['"])(\d{4}-\d{2}-\d{2})\3/,
  );
  if (ternary) {
    const availability = readFileSync("src/features/assess/review-availability.ts", "utf8");
    const flag = availability.match(/RAD085_REVIEW_AVAILABLE\s*(?::\s*boolean\s*)?=\s*(true|false)/);
    if (!flag) throw new Error("Unable to parse RAD085_REVIEW_AVAILABLE in src/features/assess/review-availability.ts");
    return flag[1] === "true" ? ternary[2] : ternary[4];
  }
  throw new Error("Unable to parse CONSENT_VERSION in src/features/pilot/consent.ts");
}

export function qaOutDir(name, envVar = "OUT") {
  const dir = process.env[envVar] || join(tmpdir(), name);
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function emptyTrainingPage(body = {}, boundary = "2026-10-24T12:00:00Z") {
  return {
    version: 1,
    boundary,
    summary: body?.p_view === "summary" ? { attempts: 0, exams: 0, latest: null, trainees: null } : null,
    rows: [],
    next: null,
  };
}

export function projectAttemptRow(row, select) {
  if (typeof select === "string" && select.includes("total:result->total") && row?.result && typeof row.result === "object") {
    const { result, ...rest } = row;
    return {
      ...rest,
      total: result.total,
      passed: result.passed,
      critical: result.critical,
      categories: result.categories,
    };
  }
  return row;
}

export function fulfillShellRpc(route, req, url, { allowTraining = true, allowAttempts = true, boundary = "2026-10-24T12:00:00Z" } = {}) {
  const json = (data) => route.fulfill({ status: 200, headers: CORS_HEADERS, contentType: "application/json", body: JSON.stringify(data) });
  if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS_HEADERS });
  if (url.pathname === "/rest/v1/events" || url.pathname === "/rest/v1/rpc/touch_last_seen") {
    return route.fulfill({ status: 201, headers: CORS_HEADERS });
  }
  if (url.pathname === "/rest/v1/rpc/emergency_access_v1") return json(false);
  if (url.pathname === "/rest/v1/rpc/participant_survey_v1") return json({ pending: null });
  if (url.pathname === "/rest/v1/rpc/scope_page_v1") {
    return json({ version: 1, rows: [], next: null, appointed: false, serverNow: boundary, visibleUntil: null });
  }
  if (url.pathname === "/rest/v1/rpc/sharing_consent_v1") {
    return json({ version: null, textDigest: null, accepted: false });
  }
  if (allowTraining && url.pathname === "/rest/v1/rpc/training_page_v1_with_comparison") {
    return json(emptyTrainingPage(req.postData() ? req.postDataJSON() : {}, boundary));
  }
  if (allowAttempts && url.pathname === "/rest/v1/attempts") return json([]);
  return null;
}

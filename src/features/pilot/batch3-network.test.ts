// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { act, createElement as h, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { createClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getCase } from "@/data/cases";
import { useSimulationStore } from "@/stores/simulation-store";
import { ExamCatalogue } from "@/features/platform/ExamCatalogue";
import type { LibrarySection } from "@/features/platform/library";
import { AttemptRecorder } from "./AttemptRecorder";
import { CONSENT_VERSION } from "./consent";
import { savedAttempt } from "./saved-attempt";
import type { AccountState } from "./useAccount";
import { useSavedSummary } from "./useSavedSummary";

const mocks = vi.hoisted(() => ({
  client: vi.fn(),
  account: undefined as AccountState | undefined,
}));

vi.mock("./client", () => ({ getPilotClient: mocks.client }));
vi.mock("./config", () => ({ PILOT: { url: "https://synthetic.supabase.co", key: "synthetic" }, sessionStorageKey: () => "sb-synthetic-auth-token" }));
vi.mock("./SessionGate", () => ({
  useOptionalSessionAccount: () => (mocks.account ? { state: mocks.account } : null),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: React.ReactNode; href: string }) => h("a", { href, ...props }, children),
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const user = "00000000-0000-0000-0000-000000000001";
const summary = { attempts: 3, exams: 1, latest: "2026-12-18T10:00:00Z", trainees: null };
const payload = { version: 1, boundary: "2026-12-18T12:00:00Z", summary, rows: [], next: null };
const signedIn = (id = user, status: "approved" | "suspended" = "approved", consentVersion: string | null = CONSENT_VERSION): AccountState => ({
  kind: "signedIn",
  userId: id,
  email: "synthetic@example.test",
  consentVersion,
  profile: { role: "participant", status, code: "SYN" },
});
const messages = JSON.parse(readFileSync("messages/en.json", "utf8"));
const roots: Root[] = [];
const settle = () => act(async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); });

async function mount(node: React.ReactNode) {
  const div = document.createElement("div");
  document.body.append(div);
  const root = createRoot(div);
  roots.push(root);
  await act(async () => root.render(h(NextIntlClientProvider, { locale: "en", messages, timeZone: "UTC", children: node })));
  await settle();
  return { div, root };
}

function makeTransport() {
  const requests: { url: URL; signal?: AbortSignal | null; resolve: (r: Response) => void }[] = [];
  const client = createClient("https://synthetic.supabase.co", "synthetic", {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) =>
        new Promise<Response>((resolve) => {
          requests.push({ url: new URL(String(input)), signal: init?.signal, resolve });
        }),
    },
  });
  mocks.client.mockResolvedValue(client);
  return requests;
}

async function respond(req: { resolve: (r: Response) => void }, data: unknown, status = 200) {
  await act(async () => req.resolve(new Response(JSON.stringify(data), { status })));
  await settle();
}

afterEach(async () => {
  for (const r of roots.splice(0)) await act(async () => r.unmount());
  document.body.innerHTML = "";
  localStorage.clear();
  savedAttempt.set(null);
  useSimulationStore.setState({ activeCase: null, settings: null, phase: "setup", result: null, attempt: 1 });
  history.replaceState(null, "", "/");
  vi.useRealTimers();
  vi.resetAllMocks();
});

describe("Batch 3: useSavedSummary dedupe and 60s TTL cache", () => {
  it("deduplicates concurrent mounts, caches within 60s, and invalidates on savedAttempt, visibilitychange, TTL expiry, refresh, and new AccountState", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(Date.parse("2026-12-18T12:00:00Z"));
    const requests = makeTransport();
    const account = signedIn();
    mocks.account = account;
    const states: Record<string, ReturnType<typeof useSavedSummary>> = {};
    function Probe({ slot }: { slot: string }) {
      const val = useSavedSummary(user);
      useEffect(() => { states[slot] = val; });
      return null;
    }

    const first = await mount(h("div", null, h(Probe, { key: "a", slot: "a" }), h(Probe, { key: "b", slot: "b" })));
    expect(requests).toHaveLength(1);
    await respond(requests[0]!, payload);
    expect(states.a?.summary).toEqual(summary);
    expect(states.b?.summary).toEqual(summary);
    expect(requests).toHaveLength(2);

    // Partial unmount keeps IO alive for the remaining consumer.
    await act(async () => first.root.render(h(NextIntlClientProvider, { locale: "en", messages, timeZone: "UTC", children: h("div", null, h(Probe, { key: "b", slot: "b" })) })));
    expect(requests[1]!.signal?.aborted).toBe(false);
    await respond(requests[1]!, []);
    expect(states.b?.data?.rows).toEqual([]);

    // Sequential remount inside 60s hits cache with 0 network calls.
    await act(async () => first.root.unmount());
    roots.splice(roots.indexOf(first.root), 1);
    await mount(h(Probe, { slot: "c" }));
    expect(requests).toHaveLength(2);
    expect(states.c?.data?.rows).toEqual([]);

    // Saved practice attempt invalidates cache.
    await act(async () => savedAttempt.set({ id: "att-1", status: "saved" }));
    await mount(h(Probe, { slot: "d" }));
    expect(requests).toHaveLength(3);
    await respond(requests[2]!, payload);
    await respond(requests[3]!, []);

    // visibilitychange invalidates cache.
    await act(async () => { document.dispatchEvent(new Event("visibilitychange")); });
    await mount(h(Probe, { slot: "e" }));
    expect(requests).toHaveLength(5);
    await respond(requests[4]!, payload);
    await respond(requests[5]!, []);

    // After 60s TTL expires, next mount fetches again.
    await act(async () => vi.advanceTimersByTime(60_000));
    await mount(h(Probe, { slot: "f" }));
    expect(requests).toHaveLength(7);
    await respond(requests[6]!, payload);
    await respond(requests[7]!, []);

    // Explicit refresh clears cache and fetches immediately.
    await act(async () => states.f!.refresh());
    await settle();
    expect(requests).toHaveLength(9);
    await respond(requests[8]!, payload);
    await respond(requests[9]!, []);

    // New AccountState object (reapproval/re-auth) never reuses previous cache.
    mocks.account = signedIn();
    expect(mocks.account).not.toBe(account);
    await mount(h(Probe, { slot: "g" }));
    expect(requests).toHaveLength(11);
    await respond(requests[10]!, payload);
    await respond(requests[11]!, []);
  });
});

describe("Batch 3: ExamCatalogue lazy summary read", () => {
  const sections: LibrarySection[] = [{
    region: { id: "chest", name: { en: "Chest", ar: "الصدر" }, bodyParts: ["chest"], status: "available" },
    items: [{
      id: "chest-pa-erect",
      bodyPart: "chest",
      title: { en: "Chest PA", ar: "صدر PA" },
      projection: "PA",
      href: "/xray/chest-pa-erect",
      caseCount: 1,
      provisional: false,
    }],
  }];

  it("skips saved summary on category grid, fetches once a category is selected, and reuses cache across remounts", async () => {
    const requests = makeTransport();
    mocks.account = signedIn();

    const { root } = await mount(h(ExamCatalogue, { sections }));
    expect(requests).toHaveLength(0);

    await act(async () => {
      const btn = document.querySelector<HTMLButtonElement>("button.category-choice");
      expect(btn).not.toBeNull();
      btn!.click();
    });
    await settle();
    expect(requests).toHaveLength(1);
    await respond(requests[0]!, payload);
    await respond(requests[1]!, []);
    expect(requests).toHaveLength(2);

    // Remounting with the same category hash and AccountState hits cache (0 extra requests).
    await act(async () => root.unmount());
    roots.splice(roots.indexOf(root), 1);
    await mount(h(ExamCatalogue, { sections }));
    expect(requests).toHaveLength(2);
  });
});

describe("Batch 3: AttemptRecorder reuses SessionProvider account state", () => {
  it("skips auth.getSession and profiles select when SessionProvider already holds an approved consented account", async () => {
    localStorage.setItem("sb-synthetic-auth-token", "present");
    const getSession = vi.fn(async () => ({ data: { session: { user: { id: user } } } }));
    const inserted: string[] = [];
    const from = vi.fn((table: string) => ({
      select: () => { throw new Error(`unexpected select on ${table}`); },
      insert: async () => { inserted.push(table); return { error: null }; },
    }));
    mocks.client.mockResolvedValue({ auth: { getSession }, from });
    mocks.account = signedIn(user, "approved", CONSENT_VERSION);

    const c = getCase("chest-pa-erect")!;
    useSimulationStore.setState({ activeCase: c, settings: { ...c.initialSettings }, phase: "setup", result: null, attempt: 1 });
    await mount(h(AttemptRecorder));

    expect(getSession).not.toHaveBeenCalled();
    expect(inserted).toEqual(["events"]);
  });

  it("writes nothing and skips network reads for suspended or unconsented accounts", async () => {
    localStorage.setItem("sb-synthetic-auth-token", "present");
    const getSession = vi.fn();
    const from = vi.fn();
    mocks.client.mockResolvedValue({ auth: { getSession }, from });

    const c = getCase("chest-pa-erect")!;
    useSimulationStore.setState({ activeCase: c, settings: { ...c.initialSettings }, phase: "setup", result: null, attempt: 1 });

    mocks.account = signedIn(user, "suspended", CONSENT_VERSION);
    await mount(h(AttemptRecorder));
    mocks.account = signedIn(user, "approved", null);
    await mount(h(AttemptRecorder));

    expect(getSession).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalled();
  });

  it("falls back to getSession and profiles select when rendered without SessionProvider", async () => {
    localStorage.setItem("sb-synthetic-auth-token", "present");
    const getSession = vi.fn(async () => ({ data: { session: { user: { id: user } } } }));
    const select = vi.fn(() => ({
      eq: () => ({
        maybeSingle: async () => ({ data: { status: "approved", role: "participant", participant_code: "SYN", consent_version: CONSENT_VERSION } }),
      }),
    }));
    const inserted: string[] = [];
    const from = vi.fn((table: string) => ({
      select,
      insert: async () => { inserted.push(table); return { error: null }; },
    }));
    mocks.client.mockResolvedValue({ auth: { getSession }, from });
    mocks.account = undefined;

    const c = getCase("chest-pa-erect")!;
    useSimulationStore.setState({ activeCase: c, settings: { ...c.initialSettings }, phase: "setup", result: null, attempt: 1 });
    await mount(h(AttemptRecorder));

    expect(getSession).toHaveBeenCalledTimes(1);
    expect(select).toHaveBeenCalledTimes(1);
    expect(inserted).toEqual(["events"]);
  });
});

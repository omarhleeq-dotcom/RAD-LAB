// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { act, createElement as h, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAccountProfile } from "./profile-read";
import { PILOT_READ_TIMEOUT_MS, ReadTimeoutError, withAbortSignal, withReadTimeout } from "./read-timeout";
import { readSavedResults } from "./saved-results";
import { EMPTY_FILTERS } from "./owner-data";

const mocks = vi.hoisted(() => ({
  clientFn: vi.fn(),
  createClientFn: vi.fn(),
  shouldFailImport: false,
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: (...args: unknown[]) => {
    if (mocks.shouldFailImport) throw new Error("chunk load failed");
    return mocks.createClientFn(...args);
  },
}));
vi.mock("./config", () => ({
  PILOT: { url: "https://synthetic.supabase.co", key: "sb_publishable_synthetic" },
  sessionStorageKey: () => "sb-synthetic-auth-token",
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/en/account",
  useRouter: () => ({ replace: vi.fn() }),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href, ...props }: { children?: React.ReactNode; href: string }) => h("a", { href, ...props }, children),
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
const messages = JSON.parse(readFileSync("messages/en.json", "utf8"));
const user = "00000000-0000-0000-0000-000000000001";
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

afterEach(async () => {
  for (const r of roots.splice(0)) await act(async () => r.unmount());
  document.body.innerHTML = "";
  mocks.shouldFailImport = false;
  vi.useRealTimers();
  vi.resetAllMocks();
});

describe("Batch 8 read timeout helper", () => {
  it("resolves cleanly with zero timers, aborts immediately on external signal, and rejects at 15s even when transport ignores abort", async () => {
    vi.useFakeTimers();
    expect(await withReadTimeout(async () => "ok")).toBe("ok");
    expect(vi.getTimerCount()).toBe(0);

    await expect(withReadTimeout(async () => "never", { signal: AbortSignal.abort() })).rejects.toBeInstanceOf(ReadTimeoutError);
    expect(vi.getTimerCount()).toBe(0);

    let capturedSignal: AbortSignal | undefined;
    const hanging = withReadTimeout((signal) => {
      capturedSignal = signal;
      return new Promise<string>(() => {});
    });
    const assertion = expect(hanging).rejects.toBeInstanceOf(ReadTimeoutError);
    await vi.advanceTimersByTimeAsync(PILOT_READ_TIMEOUT_MS - 1);
    expect(capturedSignal?.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await assertion;
    expect(capturedSignal?.aborted).toBe(true);
    expect(vi.getTimerCount()).toBe(0);

    const plain = Promise.resolve("plain");
    expect(withAbortSignal(plain, new AbortController().signal)).toBe(plain);
  });
});

describe("Batch 8 client load recovery", () => {
  it("clears the rejected pending client promise so the next call recovers", async () => {
    vi.resetModules();
    const mod = await import("./client");
    mocks.shouldFailImport = true;
    await expect(mod.getPilotClient()).rejects.toThrow("chunk load failed");
    mocks.shouldFailImport = false;
    const fakeClient = { fake: true };
    mocks.createClientFn.mockReturnValue(fakeClient);
    expect(await mod.getPilotClient()).toBe(fakeClient);
  });
});

describe("Batch 8 read cancellation and timeout across pilot hooks", () => {
  it("aborts readSavedResults mid-pagination without issuing subsequent page queries", async () => {
    const controller = new AbortController();
    let pageCalls = 0;
    const rpc = vi.fn(() => Promise.resolve({
      data: { version: 1, boundary: "2026-12-19T12:00:00Z", rows: [], next: null, summary: { attempts: 250, exams: 1, latest: null, trainees: null } },
      error: null,
      status: 200,
    }));
    const mkRow = (i: number) => ({
      id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`,
      exam_id: "wrist-pa", case_id: "default", definition_version: "v1", comparison_version: null,
      engine_version: "e1", producer_version: "p1", result_format_version: 1,
      finished_at: "2026-12-19T08:00:00Z", result: { total: 90, passed: true, critical: [], categories: [] },
    });
    const chain = {
      select: () => chain, eq: () => chain, lte: () => chain, gte: () => chain, order: () => chain, limit: () => chain, or: () => chain,
      abortSignal: () => {
        pageCalls++;
        if (pageCalls === 1) {
          return Promise.resolve({ data: Array.from({ length: 101 }, (_, i) => mkRow(i + 1)), error: null, status: 200 }).then((r) => {
            controller.abort();
            return r;
          });
        }
        return Promise.resolve({ data: [], error: null, status: 200 });
      },
    };
    const fakeClient = { rpc, from: () => chain } as unknown as SupabaseClient;
    await expect(readSavedResults(fakeClient, user, "own", null, undefined, controller.signal)).rejects.toMatchObject({ kind: "error" });
    expect(pageCalls).toBe(1);
  });

  it("SessionProvider handles rejected client import and hanging profile read (15s timeout), and retry recovers", async () => {
    vi.resetModules();
    vi.useFakeTimers();
    const { SessionProvider, useSessionAccount } = await import("./SessionGate");
    let latestState: ReturnType<typeof useSessionAccount> | undefined;
    const providerRefs: unknown[] = [];
    function Probe() {
      const ctx = useSessionAccount();
      useEffect(() => { latestState = ctx; providerRefs.push(ctx); });
      return h("span", null, ctx.state.kind);
    }

    mocks.shouldFailImport = true;
    await mount(h(SessionProvider, null, h(Probe)));
    expect(latestState?.state).toMatchObject({ kind: "profileError", reason: "network" });

    // Now simulate hanging profile read on retry, then recovery on second retry.
    mocks.shouldFailImport = false;
    let profileCalls = 0;
    let capturedSignal: AbortSignal | undefined;
    mocks.createClientFn.mockReturnValue({
      auth: {
        getSession: async () => ({ data: { session: { user: { id: user, email: "syn@example.test" } } } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      },
      from: () => {
        const q = {
          select: () => q, eq: () => q, limit: () => q,
          maybeSingle: () => ({
            abortSignal: (s: AbortSignal) => {
              profileCalls++;
              capturedSignal = s;
              if (profileCalls === 1) return new Promise(() => {});
              return Promise.resolve({
                data: { status: "approved", role: "participant", participant_code: "P-1", consent_version: null, display_name: "Test" },
                error: null,
                status: 200,
              });
            },
          }),
        };
        return q;
      },
    });
    let retryPromise!: Promise<void>;
    await act(async () => { retryPromise = latestState!.retry(); });
    await settle();
    expect(profileCalls).toBe(1);
    await act(async () => vi.advanceTimersByTimeAsync(PILOT_READ_TIMEOUT_MS));
    await retryPromise;
    expect(capturedSignal?.aborted).toBe(true);
    expect(latestState?.state).toMatchObject({ kind: "profileError", reason: "network" });
    expect(vi.getTimerCount()).toBe(0);

    await act(async () => { await latestState!.retry(); });
    expect(latestState?.state).toMatchObject({ kind: "signedIn", userId: user });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("useSavedResults, useOwnerData, useTraining, and OwnerTraining abort on unmount and time out at 15s", async () => {
    vi.resetModules();
    vi.useFakeTimers();
    const { SessionProvider } = await import("./SessionGate");
    const { useSavedResults } = await import("./useSavedResults");
    const { useOwnerData } = await import("./useOwnerData");
    const { useTraining } = await import("./TrainingSummary");
    const { OwnerTraining } = await import("./OwnerTraining");

    const signals: AbortSignal[] = [];
    const hangingRpc = () => ({ abortSignal: (s: AbortSignal) => { signals.push(s); return new Promise(() => {}); } });
    mocks.createClientFn.mockReturnValue({
      auth: {
        getSession: async () => ({ data: { session: null } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      },
      rpc: hangingRpc,
    });

    let sr: ReturnType<typeof useSavedResults> | undefined;
    let od: ReturnType<typeof useOwnerData> | undefined;
    let tr: ReturnType<typeof useTraining> | undefined;
    function HookProbe() {
      const a = useSavedResults(user);
      const b = useOwnerData(true, 0, "notes", EMPTY_FILTERS);
      const c = useTraining({ view: "summary", scope: "own", user });
      useEffect(() => { sr = a; od = b; tr = c; });
      return null;
    }

    const { root } = await mount(h(SessionProvider, null, h("div", null, h(HookProbe), h(OwnerTraining))));
    expect(signals.length).toBeGreaterThanOrEqual(4);
    await act(async () => vi.advanceTimersByTimeAsync(PILOT_READ_TIMEOUT_MS));
    await settle();
    expect(signals.every((s) => s.aborted)).toBe(true);
    expect(sr?.error).toBe("error");
    expect(od?.kind).toBe("error");
    expect(tr?.error).toBe("error");
    expect(vi.getTimerCount()).toBe(0);

    // Unmount aborts any new in-flight signal immediately.
    await act(async () => root.unmount());
    roots.length = 0;
    const before = signals.length;
    const m2 = await mount(h(HookProbe));
    expect(signals.length).toBeGreaterThan(before);
    const active = signals.slice(before);
    expect(active.some((s) => !s.aborted)).toBe(true);
    await act(async () => m2.root.unmount());
    roots.length = 0;
    expect(active.every((s) => s.aborted)).toBe(true);
    expect(vi.getTimerCount()).toBe(0);

    // readAccountProfile rejects immediately when called with an aborted signal.
    await expect(readAccountProfile({ from: () => { throw new Error("should not run"); } } as unknown as SupabaseClient, user, AbortSignal.abort()))
      .rejects.toMatchObject({ kind: "network" });
  });
});

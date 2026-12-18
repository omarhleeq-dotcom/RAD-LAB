"use client";
import { useEffect, useState } from "react";
import { getPilotClient } from "./client";
import { useOptionalSessionAccount } from "./SessionGate";
import { needsConsent } from "./consent";
import { savedAttempt } from "./saved-attempt";
import { readSavedSummary } from "./saved-summary";
import type { SavedResults } from "./saved-results";
import { TrainingReadError, type TrainingSummaryData } from "./training";
import type { AccountState } from "./useAccount";

const SAVED_SUMMARY_TTL_MS = 60_000;

type CompletedEntry = { user: string; data: SavedResults; expiresAt: number; generation: number };
type PendingEntry = {
  user: string;
  generation: number;
  controller: AbortController;
  users: number;
  promise: Promise<SavedResults>;
  summary?: TrainingSummaryData;
  summaryListeners: Set<(summary: TrainingSummaryData) => void>;
};

// Keyed by the SessionProvider AccountState object (the authorization generation):
// a new sign-in or reapproval object never joins or reuses an older generation.
const completed = new WeakMap<AccountState, CompletedEntry>();
const inflight = new WeakMap<AccountState, PendingEntry>();
let invalidation = 0;
let watchersBound = false;

function bindInvalidationWatchers() {
  if (watchersBound) return;
  watchersBound = true;
  savedAttempt.subscribe(() => {
    if (savedAttempt.get()?.status === "saved") invalidation++;
  });
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      invalidation++;
    });
  }
}

function readCached(account: AccountState, user: string): SavedResults | undefined {
  const entry = completed.get(account);
  if (!entry) return undefined;
  return entry.user === user && entry.generation === invalidation && Date.now() < entry.expiresAt ? entry.data : undefined;
}

export function useSavedSummary(user: string | null) {
  const account = useOptionalSessionAccount()?.state;
  const active = !!user && account?.kind === "signedIn" && account.userId === user && account.profile.status === "approved" && !needsConsent(account.consentVersion);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ account: typeof account; user: string; revision: number; summary?: TrainingSummaryData; data?: SavedResults; error?: TrainingReadError["kind"] }>();
  useEffect(() => {
    bindInvalidationWatchers();
    if (!active || !user || !account) return;
    let cancelled = false;
    if (revision === 0) {
      const hit = readCached(account, user);
      if (hit) {
        void Promise.resolve().then(() => {
          if (!cancelled) setResult({ account, user, revision, summary: hit.summary, data: hit });
        });
        return () => { cancelled = true; };
      }
    }
    const existing = revision === 0 ? inflight.get(account) : undefined;
    let shared: PendingEntry;
    if (existing && existing.user === user && existing.generation === invalidation) {
      shared = existing;
    } else {
      const generation = invalidation;
      const controller = new AbortController();
      const summaryListeners = new Set<(summary: TrainingSummaryData) => void>();
      const entry: PendingEntry = {
        user,
        generation,
        controller,
        users: 0,
        summaryListeners,
        promise: null as unknown as Promise<SavedResults>,
      };
      entry.promise = new Promise<SavedResults>((resolve, reject) => {
        controller.signal.addEventListener("abort", () => reject(new TrainingReadError("error")), { once: true });
        void (async () => {
          try {
            const client = await getPilotClient();
            if (!client || controller.signal.aborted) throw new TrainingReadError("error");
            const data = await readSavedSummary(client, user, controller.signal, summary => {
              if (!controller.signal.aborted) {
                entry.summary = summary;
                entry.summaryListeners.forEach(listener => listener(summary));
              }
            });
            if (!controller.signal.aborted) resolve(data);
          } catch (error) { reject(error); }
        })();
      });
      // Bound the whole batch, including lazy client acquisition. Abort alone is
      // insufficient for a transport that ignores its signal; the promise rejects too.
      const timer = setTimeout(() => controller.abort(), 15_000);
      void entry.promise.then(data => {
        if (!controller.signal.aborted && invalidation === generation) {
          completed.set(account, { user, data, expiresAt: Date.now() + SAVED_SUMMARY_TTL_MS, generation });
        }
      }, () => undefined).finally(() => {
        clearTimeout(timer);
        if (inflight.get(account) === entry) inflight.delete(account);
      });
      inflight.set(account, entry);
      shared = entry;
    }
    shared.users++;
    const onSummary = (summary: TrainingSummaryData) => {
      if (!cancelled) setResult({ account, user, revision, summary });
    };
    shared.summaryListeners.add(onSummary);
    if (shared.summary !== undefined) {
      const snapshot = shared.summary;
      void Promise.resolve().then(() => {
        if (!cancelled && !shared.controller.signal.aborted) setResult({ account, user, revision, summary: snapshot });
      });
    }
    void shared.promise.then(data => {
      if (!cancelled) setResult({ account, user, revision, summary: data.summary, data });
    }, error => {
      if (!cancelled) setResult({ account, user, revision, error: error instanceof TrainingReadError ? error.kind : "error" });
    });
    return () => {
      cancelled = true;
      shared.summaryListeners.delete(onSummary);
      if (--shared.users === 0) {
        if (inflight.get(account) === shared) inflight.delete(account);
        shared.controller.abort();
      }
    };
  }, [active, user, account, revision]);
  // The SessionProvider state object is the authorization generation. Hide old
  // values during render, before effect cleanup, including same-user reapproval.
  const current = active && result?.account === account && result?.user === user && result?.revision === revision ? result : undefined;
  const cached = active && account && revision === 0 && !current ? readCached(account, user) : undefined;
  return {
    data: current?.data ?? cached,
    summary: current?.summary ?? cached?.summary,
    error: current?.error,
    refresh: () => {
      if (account) { completed.delete(account); inflight.delete(account); }
      invalidation++;
      setRevision(v => v + 1);
    },
  };
}

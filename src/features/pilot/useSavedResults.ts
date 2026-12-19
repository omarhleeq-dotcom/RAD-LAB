"use client";
import { useEffect, useState } from "react";
import { getPilotClient } from "./client";
import { withReadTimeout } from "./read-timeout";
import { readSavedResults, type SavedResults } from "./saved-results";
import { TrainingReadError } from "./training";
export function useSavedResults(user: string | null, scope: "own" | "all" = "own", days: number | null = null) {
  const key = JSON.stringify([user, scope, days]);
  const [revision, setRevision] = useState(0);
  const [load, setLoad] = useState<{ key: string; data: SavedResults }>();
  const [result, setResult] = useState<{ key: string; data?: SavedResults; error?: "error" | "expired" | "denied" | "schema" }>();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const controller = new AbortController();
    void withReadTimeout(async (signal) => {
      const client = await getPilotClient();
      if (!client || signal.aborted) throw new TrainingReadError("error");
      return readSavedResults(client, user, scope, days, load?.key === key ? load.data : undefined, signal);
    }, { signal: controller.signal }).then(
      (data) => { if (!cancelled) { setResult({ key, data }); setBusy(false); } },
      (e) => { if (!cancelled) { setResult({ key, error: e instanceof TrainingReadError ? e.kind : "error" }); setBusy(false); } },
    );
    return () => { cancelled = true; controller.abort(); };
  }, [key, user, scope, days, revision, load]);
  return { data: user && result?.key === key ? result.data : undefined, error: user && result?.key === key ? result.error : undefined, busy,
    refresh: () => { setLoad(undefined); setBusy(true); setRevision(v => v + 1); },
    loadOlder: () => { if (result?.key === key && result.data?.next) { setBusy(true); setLoad({ key, data: result.data }); } } };
}

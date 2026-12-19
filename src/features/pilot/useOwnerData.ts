"use client";

import { useEffect, useState } from "react";
import { getPilotClient } from "./client";
import { withAbortSignal, withReadTimeout } from "./read-timeout";
import { type Cursor, type OwnerFilters, type OwnerPage, type OwnerStream, readOwnerPage } from "./owner-data";

export type OwnerData = { kind: "loading" } | { kind: "error" } | { kind: "ready"; page: OwnerPage };
/** Replaces the current page, never accumulates a table. Ignore late responses on filter/account changes. */
export function useOwnerData(enabled: boolean, version: number, stream: OwnerStream, filters: OwnerFilters, cursor: Cursor | null = null, boundary: string | null = null, limit = 20): OwnerData {
  const [result, setResult] = useState<{ key: string; data: OwnerData } | null>(null);
  const key = JSON.stringify([enabled, version, stream, filters, cursor, boundary, limit]);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const controller = new AbortController();
    void withReadTimeout(async (signal) => {
      const client = await getPilotClient();
      if (!client || signal.aborted) throw new Error("off");
      return readOwnerPage((args) => withAbortSignal(client.rpc("owner_page_v1", args), signal), stream, filters, cursor, boundary, false, limit);
    }, { signal: controller.signal }).then(
      (page) => { if (!cancelled) setResult({ key, data: { kind: "ready", page } }); },
      () => { if (!cancelled) setResult({ key, data: { kind: "error" } }); },
    );
    return () => { cancelled = true; controller.abort(); };
    // key captures every serializable request parameter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return enabled && result?.key === key ? result.data : { kind: "loading" };
}

// Shared read-only timeout and abort helpers (no client/network/DB imports, so never a browser boundary).
export const PILOT_READ_TIMEOUT_MS = 15_000;

export class ReadTimeoutError extends Error {
  constructor(message = "Read timed out or aborted") {
    super(message);
    this.name = "AbortError";
  }
}

/** Attaches an AbortSignal when the transport supports PostgREST's abortSignal method. */
export function withAbortSignal<T>(call: T, signal?: AbortSignal): T {
  if (signal && call && typeof (call as unknown as { abortSignal?: unknown }).abortSignal === "function") {
    return (call as unknown as { abortSignal: (s: AbortSignal) => T }).abortSignal(signal);
  }
  return call;
}

/**
 * Bounds a read operation (including lazy client acquisition) by `timeoutMs` and optional external signal.
 * Rejects on timeout/abort even when an underlying transport ignores AbortSignal, and clears all listeners/timers.
 */
export function withReadTimeout<T>(
  work: (signal: AbortSignal) => Promise<T>,
  options?: { signal?: AbortSignal; timeoutMs?: number },
): Promise<T> {
  const external = options?.signal;
  if (external?.aborted) return Promise.reject(new ReadTimeoutError("Read aborted"));
  const controller = new AbortController();
  const timeoutMs = options?.timeoutMs ?? PILOT_READ_TIMEOUT_MS;
  const onExternalAbort = () => controller.abort();
  external?.addEventListener("abort", onExternalAbort, { once: true });
  let timer: ReturnType<typeof setTimeout> | undefined;

  return new Promise<T>((resolve, reject) => {
    let settled = false;
    const cleanup = () => {
      if (timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
      external?.removeEventListener("abort", onExternalAbort);
      controller.signal.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new ReadTimeoutError("Read timed out or aborted"));
    };
    controller.signal.addEventListener("abort", onAbort, { once: true });
    timer = setTimeout(() => controller.abort(), timeoutMs);
    let task: Promise<T>;
    try {
      task = Promise.resolve(work(controller.signal));
    } catch (error) {
      if (!settled) {
        settled = true;
        cleanup();
        reject(error);
      }
      return;
    }
    task.then(
      (value) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(value);
      },
      (error) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(error);
      },
    );
  });
}

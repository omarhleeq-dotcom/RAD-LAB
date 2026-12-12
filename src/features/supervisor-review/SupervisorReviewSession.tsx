import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ReviewError, type Command, type Query, type ReviewAdapter, type Snapshot } from './contracts';
import type { AppCopy, ReviewCopy } from './copy';
import { control, JoinCodePanel, SupervisorReview } from './SupervisorReview';
// P4: owner approval required for this maximum age; expiry only hides data.
export const SUPERVISOR_DATA_TTL_MS = 15 * 60 * 1000;
type Props = { adapter: ReviewAdapter; actorId: string; groupId?: string; selectGroup: (id: string) => void; locale: 'en' | 'ar'; text: ReviewCopy & Partial<AppCopy>; ownerAppointments?: (act: (command: Command) => void) => ReactNode };
export function SupervisorReviewSession(props: Props) {
 return <Session key={props.actorId} {...props}/>;
}
function Session({ adapter, actorId, groupId, selectGroup, locale, text: t, ownerAppointments }: Props) {
 const actor = adapter.accounts.find(p => p.id === actorId);
 const [pages, setPages] = useState<Query>({ actorId, groupId });
 // Preserve the groups page when selecting one of its rows. Per-group cursors
 // cannot follow a different group; the derived query clears its data immediately.
 const query = useMemo<Query>(() => ({ ...pages, actorId, groupId,
  ...(pages.groupId !== groupId ? { requestsCursor: undefined, membersCursor: undefined, resultsCursor: undefined } : {}),
 }), [pages, actorId, groupId]);
 const [loaded, setLoaded] = useState<{ value: Snapshot; adapter: ReviewAdapter; query: Query; revision: number; loadedAt: number }>(), [error, setError] = useState<string>(), [busy, setBusy] = useState(false), [revision, setRevision] = useState(0), [receipt, setReceipt] = useState<{ code?: string; groupId?: string }>(), [confirming, setConfirming] = useState<Command>(), [success, setSuccess] = useState(false);
 const autoOpened = useRef(false);
 const data = loaded?.adapter === adapter && loaded.query === query && loaded.revision === revision ? loaded.value : undefined;
 const request = useRef<AbortController | null>(null), action = useRef<AbortController | null>(null), mounted = useRef(true), generation = useRef(0), applying = useRef(false);
 useLayoutEffect(() => {
  mounted.current = true;
  return () => { mounted.current = false; request.current?.abort(); action.current?.abort(); };
 }, []);
 useLayoutEffect(() => adapter.subscribe?.(() => {
  generation.current++; request.current?.abort(); setLoaded(undefined); setReceipt(undefined); setConfirming(undefined);
  if (!applying.current) setError(t.denied);
 }), [adapter, t]);
 useLayoutEffect(() => {
  const controller = new AbortController(), version = ++generation.current;
  request.current?.abort(); request.current = controller;
  adapter.read(query, controller.signal).then(value => {
   if (mounted.current && !controller.signal.aborted && version === generation.current) {
    if (!autoOpened.current && !groupId && actor?.role === 'supervisor' && value.groups.rows.length) {
     autoOpened.current = true; selectGroup(value.groups.rows[0]!.id);
    } else setLoaded({ value, adapter, query, revision, loadedAt: performance.now() });
   }
  }).catch(e => {
   if (mounted.current && !controller.signal.aborted && version === generation.current) { setLoaded(undefined); setReceipt(undefined); setConfirming(undefined); setSuccess(false); setError(e instanceof ReviewError ? t[e.reason] : t.offline); }
  });
  return () => { controller.abort(); };
 }, [adapter, query, revision, t, actor?.role, groupId, selectGroup]);
 useEffect(() => {
  if (!data || !loaded) return;
  // Both deadlines start at the successful load, never at an effect rerun.
  const visibilityAge = data.visibilityUntil - data.now;
  const maxAge = actor?.role === 'supervisor' ? Math.min(SUPERVISOR_DATA_TTL_MS, visibilityAge) : visibilityAge;
  if (!Number.isFinite(maxAge)) return;
  let timer: ReturnType<typeof setTimeout>;
  const tick = () => {
   const remaining = maxAge - (performance.now() - loaded.loadedAt);
   if (remaining > 0) { timer = setTimeout(tick, Math.min(remaining, 2147483647)); return; }
   generation.current++; request.current?.abort(); setLoaded(undefined); setReceipt(undefined); setConfirming(undefined); setSuccess(false);
   setError(actor?.role === 'supervisor' && SUPERVISOR_DATA_TTL_MS < visibilityAge ? t.refreshToView : t.expired);
  };
  tick(); return () => clearTimeout(timer);
 }, [data, loaded, actor?.role, t]);
 function chooseGroup(id: string) { if (id === (groupId ?? '')) return; autoOpened.current = true; generation.current++; request.current?.abort(); setLoaded(undefined); setConfirming(undefined); setError(undefined); selectGroup(id); }
 function refresh() { generation.current++; request.current?.abort(); setLoaded(undefined); setConfirming(undefined); setError(undefined); setRevision(v => v + 1); }
 async function execute(command: Command) {
  if (applying.current || receipt?.code) return;
  applying.current = true; generation.current++; request.current?.abort();
  const controller = new AbortController(); action.current = controller;
  setLoaded(undefined); setReceipt(undefined); setSuccess(false); setError(undefined); setConfirming(undefined); setBusy(true);
  try { const result = await adapter.execute(actorId, command, controller.signal); if (mounted.current && !controller.signal.aborted) { setReceipt(result); setSuccess(true); setError(undefined);
   if (command.kind === 'end' || command.kind === 'leave' || command.kind === 'revoke') {
    autoOpened.current = true; selectGroup(''); setPages({ actorId });
   }
   setRevision(v => v + 1); } }
  catch (e) { if (mounted.current && !controller.signal.aborted) { setError(e instanceof ReviewError ? t[e.reason] : t.offline); if (command.kind === 'appoint' || command.kind === 'revoke') setRevision(v => v + 1); } }
  finally { applying.current = false; if (mounted.current && !controller.signal.aborted) setBusy(false); }
 }
 function act(c: Command) { if (c.kind === 'end' || c.kind === 'revoke' || c.kind === 'leave' || c.kind === 'revoke-code') setConfirming(c); else void execute(c); }
 if (!actor) return <p role="alert">{t.denied}</p>;
 return <div className="space-y-4"><div className="flex flex-wrap gap-2"><button className={control} onClick={refresh} disabled={busy}>{t.retry}</button>{groupId && <button className={control} disabled={busy} onClick={() => chooseGroup('')}>{t.group}</button>}</div>{success && <p role="status">{t.success}</p>}{receipt?.code && <section aria-label={t.settings}><h2 className="text-xl font-semibold">{t.settings}</h2><JoinCodePanel code={receipt.code} t={t} done={() => setReceipt(undefined)}/></section>} {error && <p role="alert">{error}</p>}{!data && !error && <p role="status">{busy ? t.saving : t.loading}</p>}{data && <fieldset className="min-w-0 space-y-4" disabled={busy || !!receipt?.code}><SupervisorReview ownerAppointments={ownerAppointments} t={t} actor={actor} data={data} locale={locale} act={act} confirming={confirming} confirm={() => confirming && void execute(confirming)} cancel={() => setConfirming(undefined)} selectGroup={chooseGroup} paging={(key, value) => { if (key === 'groupsCursor') { autoOpened.current = true; selectGroup(''); } generation.current++; request.current?.abort(); setLoaded(undefined); setConfirming(undefined); setPages(q => ({ ...q, groupId, [key]: value })); }}/></fieldset>}</div>;
}

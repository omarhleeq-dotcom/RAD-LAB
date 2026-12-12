"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import {
 draftInstallStrings,
 OwnerDraftInstallError,
 type OwnerDraftInstallPort,
 type OwnerDraftPage,
 type OwnerDraftRow,
} from './draft-install';

const button = 'min-h-11 rounded border border-line px-3 py-2 disabled:opacity-50';

type Props = {
 port: OwnerDraftInstallPort;
 locale: 'en' | 'ar';
 onInstalled: () => void;
};

export function OwnerDraftInstall({ port, locale, onInstalled }: Props) {
 const s = draftInstallStrings[locale];
 const [page, setPage] = useState<OwnerDraftPage>();
 const [after, setAfter] = useState<string | null>(null);
 const [busy, setBusy] = useState(true);
 const [status, setStatus] = useState<{ error: boolean; text: string }>();
 const lock = useRef(false);
 const live = useRef(true);

 const load = useCallback(async (cursor: string | null) => {
  const next = await port.list(cursor);
  if (live.current) {
   setPage(next);
   setAfter(cursor);
  }
 }, [port]);

 useEffect(() => {
  live.current = true;
  void load(null)
   .catch(e => {
    if (live.current) {
     setStatus({ error: true, text: e instanceof OwnerDraftInstallError ? s[e.kind] : s.unknown });
    }
   })
   .finally(() => {
    if (live.current) setBusy(false);
   });
  return () => { live.current = false; };
 }, [load, s]);

 async function run(work: () => Promise<void>, notice?: string) {
  if (lock.current) return;
  lock.current = true;
  setBusy(true);
  setStatus(undefined);
  try {
   await work();
   if (live.current && notice) setStatus({ error: false, text: notice });
  } catch (e) {
   if (live.current) {
    setStatus({ error: true, text: e instanceof OwnerDraftInstallError ? s[e.kind] : s.unknown });
   }
  } finally {
   lock.current = false;
   if (live.current) setBusy(false);
  }
 }

 async function installRow(row: OwnerDraftRow) {
  await run(async () => {
   await port.install(row.id, row.revision);
   await load(after);
   onInstalled();
  }, s.saved);
 }

 return (
  <section className="min-w-0 space-y-4 rounded border border-line p-4" aria-label={s.title} aria-busy={busy} data-testid="owner-draft-install">
   <div className="flex flex-wrap items-center justify-between gap-3">
    <h3 className="text-lg font-semibold">{s.title}</h3>
    <button type="button" className={button} disabled={busy} onClick={() => void run(() => load(after))}>{s.refresh}</button>
   </div>
   <p className="text-sm">{s.hint}</p>
   {busy && <p role="status">{s.loading}</p>}
   {status && <p role={status.error ? 'alert' : 'status'}>{status.text}</p>}
   {page && page.rows.length === 0 && <p>{s.empty}</p>}
   {page && page.rows.length > 0 && (
    <ul className="space-y-3">
     {page.rows.map(row => (
      <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 rounded border border-line p-3">
       <div className="min-w-0 space-y-1">
        <p className="font-medium"><bdi>{row.name || s.untitled}</bdi></p>
        <p className="text-sm">
         r{row.revision} · {row.itemCount} {s.items} · {row.durationSeconds !== null ? s.minutes.replace('{m}', String(Math.max(1, Math.round(row.durationSeconds / 60)))) : s.untimed}
        </p>
       </div>
       {row.installedVersionId ? (
        <span className="text-sm font-medium" data-testid="draft-installed">{s.installed}</span>
       ) : row.directInstallable ? (
        <button type="button" className={button} disabled={busy} onClick={() => void installRow(row)}>{s.install}</button>
       ) : (
        <span className="text-sm" data-testid="draft-blocked">{row.durationSeconds === null ? s.needsDuration : s.needsBridge}</span>
       )}
      </li>
     ))}
    </ul>
   )}
   {(after !== null || page?.next) && (
    <div className="flex flex-wrap gap-2">
     {after !== null && <button type="button" className={button} disabled={busy} onClick={() => void run(() => load(null))}>{s.first}</button>}
     {page?.next && <button type="button" className={button} disabled={busy} onClick={() => void run(() => load(page.next))}>{s.next}</button>}
    </div>
   )}
  </section>
 );
}

import { useState, type ComponentProps } from 'react';
import { appCopy, copy, type AppCopy } from './copy';
import { control } from './SupervisorReview';
import { SUPERVISOR_DATA_TTL_MS, SupervisorReviewSession } from './SupervisorReviewSession';
import { createSyntheticReview } from './synthetic';
export { SUPERVISOR_DATA_TTL_MS };
const defaultCopy: Record<'en' | 'ar', AppCopy> = { en: { ...appCopy.en, ...copy.en }, ar: { ...appCopy.ar, ...copy.ar } };
type Props = Omit<ComponentProps<typeof SupervisorReviewSession>, 'text'> & { text?: ComponentProps<typeof SupervisorReviewSession>['text'] };
export function ReviewSession(props: Props) {
 return <SupervisorReviewSession {...props} text={props.text ?? defaultCopy[props.locale]}/>;
}
/** Mounted only by the local review harness. Never imported by app routes or pilot auth. */
export function LocalSupervisorReview({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
 const [fixture] = useState(() => createSyntheticReview());
 const [actorId, setActorId] = useState(fixture.adapter.accounts[1]!.id), [groupId, setGroupId] = useState<string>(), [epoch, setEpoch] = useState(0);
 const t = copy[locale];
 return <main className="platform-page mx-auto max-w-5xl space-y-6 px-4 py-8"><header className="space-y-3"><h1 className="text-3xl font-bold">{t.title}</h1><p className="rounded-xl border border-line bg-panel p-4">{t.notice}</p></header><section className="space-y-3"><h2 className="text-xl font-semibold">{t.controls}</h2><label className="block">{t.account}<select value={actorId} className={`${control} mt-1 block w-full`} onChange={e => { setActorId(e.target.value); setGroupId(undefined); }}>{fixture.adapter.accounts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label className="block">{t.scenario}<select className={`${control} mt-1 block w-full`} onChange={e => { fixture.scenario(e.target.value as 'normal' | 'slow' | 'offline' | 'conflict'); setEpoch(v => v + 1); }}><option value="normal">{t.normal}</option><option value="slow">{t.slow}</option><option value="offline">{t.error}</option><option value="conflict">{t.conflictMode}</option></select></label><div className="flex flex-wrap gap-2"><button className={control} onClick={() => { fixture.expire(); setEpoch(v => v + 1); }}>{t.expire}</button><button className={control} onClick={() => { fixture.revoke(actorId); setEpoch(v => v + 1); }}>{t.revokeScenario}</button></div></section><ReviewSession key={`${actorId}:${epoch}`} adapter={fixture.adapter} actorId={actorId} groupId={groupId} selectGroup={setGroupId} locale={locale}/><details className="rounded-xl border border-line bg-panel p-4"><summary className="min-h-11 cursor-pointer">{t.consent}</summary><p>{t.consentText}</p></details></main>;
}

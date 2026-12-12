"use client";
import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ReviewAdapter } from '../supervisor-review/contracts';
import type { AppCopy } from '../supervisor-review/copy';
import { SupervisorReviewSession } from '../supervisor-review/SupervisorReviewSession';
import { OwnerSupervisorPicker } from './OwnerSupervisorPicker';

/** Same injected view for app bindings and isolated database acceptance checks. */
export function P1View({ adapter, actorId, locale }: { adapter: ReviewAdapter; actorId: string; locale: 'en' | 'ar' }) {
 const [groupId, setGroupId] = useState<string>();
 const [visible, setVisible] = useState(true), [epoch, setEpoch] = useState(0);
 const translate = useTranslations('supervisor');
 const t = useMemo(() => new Proxy({} as AppCopy, {
  get: (_, key) => typeof key === 'string' && !(key in Object.prototype) && key !== 'then' && key !== 'toJSON' && key !== 'nodeType' && key !== '$$typeof' && !key.startsWith('@@')
   ? translate(key as keyof AppCopy)
   : undefined,
 }), [translate]);
 useEffect(() => {
  const change = () => { setVisible(document.visibilityState === 'visible'); setEpoch(value => value + 1); };
  document.addEventListener('visibilitychange', change);
  return () => document.removeEventListener('visibilitychange', change);
 }, []);
 return visible ? <><p>{t.shortHelp}</p><details><summary className="min-h-11 cursor-pointer" aria-label={t.details}>ⓘ</summary><p>{t.archiveHint}</p><p>{t.refreshHint}</p></details><SupervisorReviewSession key={epoch} adapter={adapter} actorId={actorId} groupId={groupId} selectGroup={setGroupId} locale={locale} text={t} ownerAppointments={act => <OwnerSupervisorPicker adapter={adapter} act={act} locale={locale}/>}/></> : null;
}

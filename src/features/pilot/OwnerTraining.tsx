"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { EXAM_META, getExamMeta } from "@/data/exams/meta";
import { localize } from "@/lib/localized";
import { Results } from "./MyAttempts";
import { CsvBar } from "./OwnerActivity";
import { EMPTY_FILTERS, localDateBound, parseAttempts, parseNotes, type Cursor, type OwnerFilters } from "./owner-data";
import { OwnerDirectory, ownerButton as btn } from "./OwnerDirectory";
import { Pager } from "./OwnerUi";
import { useOwnerData } from "./useOwnerData";
import { getPilotClient } from "./client";
import { withReadTimeout } from "./read-timeout";
import { examSummaryPage, FIRST, type DirectoryPerson, type ExamSummary, type Position } from "./owner-dashboard-data";
function Summaries({filters}:{filters:OwnerFilters}) {
 const t=useTranslations("owner.dashboard"),locale=useLocale();
 const [position,setPosition]=useState<Position>(FIRST),[result,setResult]=useState<{key:string;rows?:ExamSummary[];next?:Position|null;missing?:boolean;error?:boolean}>({key:""});
 const key=JSON.stringify([filters,position]);
 useEffect(()=>{let ignore=false;const controller=new AbortController();void withReadTimeout(async signal=>{const c=await getPilotClient();if(!c||signal.aborted)throw new Error();return examSummaryPage(c,filters,position,signal);},{signal:controller.signal}).then(p=>{if(!ignore)setResult(p?{key,...p}:{key,missing:true});},()=>{if(!ignore)setResult({key,error:true});});return()=>{ignore=true;controller.abort();};
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[key]);
 const r=result.key===key?result:null;
 const exam=(id:string)=>{const e=getExamMeta(id);return e?localize(e.title,locale):t("archivedExam");};
 const ruleLabel=(examId:string,ruleId:string)=>{const labels=getExamMeta(examId)?.ruleLabels;return labels&&Object.hasOwn(labels,ruleId)?localize(labels[ruleId]!,locale):ruleId;};
 return <section className="space-y-2"><h3 className="text-lg font-semibold">{t("byExam")}</h3><p className="text-sm text-muted">{t("savedOnly")}</p>
  {!r&&<p role="status">{t("loading")}</p>}{r?.missing&&<p role="status">{t("needsMigration")}</p>}{r?.error&&<p role="alert">{t("error")}</p>}
  {r?.rows?.length===0&&<p>{t("empty")}</p>}
  <ul className="divide-y divide-line">{r?.rows?.map(e=><li key={e.exam} className="py-1"><details><summary className="min-h-11 cursor-pointer py-2"><h4 className="inline font-semibold">{exam(e.exam)}</h4> · <span>{t("examCounts",{attempts:e.attempts,rate:e.known?Math.round(e.passed/e.known*100):0,known:e.known})}</span></summary><p className="pb-2 text-sm text-muted">{t("wrong")}: {e.wrong.length?e.wrong.map(w=>`${ruleLabel(e.exam,w.id)} (${w.count})`).join(" · "):t("noWrong")}</p></details></li>)}</ul>
  {r?.rows&&<Pager atStart={position===FIRST} hasNext={!!r.next} first={()=>setPosition(FIRST)} next={()=>setPosition(r.next!)} firstLabel={t("first")} nextLabel={t("next")} className={btn}/>}
 </section>;
}
function SavedRows({filters}:{filters:OwnerFilters}) {
 const t=useTranslations("owner.dashboard"),ot=useTranslations("owner"),ux=useTranslations("ownerUx"),locale=useLocale();
 const [stream,setStream]=useState<"attempts"|"notes">("notes"),[cursor,setCursor]=useState<Cursor|null>(null),[boundary,setBoundary]=useState<string|null>(null);
 const attempts=useOwnerData(true,0,"attempts",filters,stream==="attempts"?cursor:null,stream==="attempts"?boundary:null);
 const notes=useOwnerData(true,0,"notes",filters,stream==="notes"?cursor:null,stream==="notes"?boundary:null);
 const current=stream==="notes"?notes:attempts,page=current.kind==="ready"?current.page:null;
 const pa=parseAttempts(stream==="attempts"?page?.rows:[]),pn=parseNotes(stream==="notes"?page?.rows:[]);
 const exam=(id:string)=>{const e=getExamMeta(id);return e?localize(e.title,locale):t("archivedExam");};
 const date=(iso:string)=>new Intl.DateTimeFormat(locale,{dateStyle:"medium",timeStyle:"short"}).format(new Date(iso));
 return <section className="space-y-3">
  <p data-testid="matching-counts" role="status">{attempts.kind==="ready"&&notes.kind==="ready"?t("matching",{attempts:attempts.page.total,notes:notes.page.total}):t("loading")}</p>
  {(attempts.kind==="error"||notes.kind==="error")&&<p role="alert">{t("error")}</p>}
  {attempts.kind==="ready"&&notes.kind==="ready"&&<CsvBar filters={filters}/>}
  <div className="flex gap-2">{(["notes","attempts"] as const).map(s=><button key={s} className={btn} aria-pressed={stream===s} onClick={()=>{setStream(s);setCursor(null);setBoundary(null);}}>{t(s)}</button>)}</div>
  {current.kind==="loading"&&<p role="status">{t("loading")}</p>}
  {page?.rows.length===0&&<p>{t("empty")}</p>}
  {pa.skipped+pn.skipped>0&&<p role="alert">{ot("activity.skipped",{count:pa.skipped+pn.skipped})}</p>}
  {(pa.items.length>0||pn.items.length>0)&&<p className="text-sm text-muted" data-testid="code-notice"><strong>{ux("codeLabel")}:</strong> {ux("codeNotice")}</p>}
  <ul className="divide-y divide-line" data-testid="saved-owner-rows">
   {pn.items.map(n=><li key={n.id} className="py-3"><p className="text-sm text-muted">{exam(n.examId)} · <time dateTime={n.at}>{date(n.at)}</time> · <bdi>{String(page?.rows.find(r=>String(r.id)===n.id)?.participant_code??"")}</bdi></p><p className="mt-1 whitespace-pre-wrap break-words" dir="auto">{n.text}</p></li>)}
   {pa.items.map(a=><li key={a.id} className="py-3"><p>{exam(a.examId)} · {date(a.finishedAt)} · <bdi>{String(page?.rows.find(r=>r.id===a.id)?.participant_code??"")}</bdi></p><p>{ot(a.passed?"activity.passed":"activity.notPassed")} · {a.total}</p></li>)}
  </ul>
  {stream==="attempts"&&filters.participant&&filters.exam&&pa.items.length>0&&<section data-testid="owner-followup">
   <p className="text-sm text-muted">{t("pageScope",{count:pa.items.length})}</p>
   <Results rows={pa.items.map(a=>({id:a.id,exam:a.examId,case:a.caseId,definition:a.definitionVersion,
    // The additive read attests saved comparison metadata for this page. The
    // legacy fallback keeps charts closed; it cannot attest that metadata.
    comparison:typeof page?.rows.find(r=>r.id===a.id)?.comparison==="string" ? String(page!.rows.find(r=>r.id===a.id)!.comparison) : null,
    engine:page?.rows.find(r=>r.id===a.id)?.comparison_verified===true ? a.record?.engineVersion??"unknown" : "unknown",
    producer:a.record?.producerVersion??"unknown",format:1,time:a.finishedAt,
    result:{total:a.total,passed:a.passed,critical:[...a.critical],categories:[...a.categories]}}))}/>
  </section>}
  {page&&<Pager atStart={cursor===null} hasNext={!!page.next} first={()=>{setCursor(null);setBoundary(null);}} next={()=>{setCursor(page.next);setBoundary(page.boundary);}} firstLabel={t("first")} nextLabel={t("next")} className={btn}/>}
 </section>;
}
const subscribeZone = () => () => {};
export function OwnerTraining() {
 const t=useTranslations("owner.dashboard"),ux=useTranslations("ownerUx"),locale=useLocale();
 const [person,setPerson]=useState<DirectoryPerson|null>(null),[exam,setExam]=useState(""),[from,setFrom]=useState(""),[to,setTo]=useState("");
 const zone=useSyncExternalStore(subscribeZone,()=>Intl.DateTimeFormat().resolvedOptions().timeZone,()=>"");
 const invalid=!!from&&!!to&&from>to;
 const filters={...EMPTY_FILTERS,participant:person?.userId??"",participantCode:person?.code??"",exam,from:localDateBound(from),to:localDateBound(to,true)};
 return <div className="space-y-5" data-testid="owner-training"><h2 className="text-xl font-semibold">{ux("tabs.practice")}</h2><p>{t("sameFilters")}</p>
  <details className="rounded-lg border border-line bg-panel p-2" data-testid="practice-filters"><summary className="min-h-11 cursor-pointer py-2 font-semibold">{ux("filters")}: {person?.name||person?.email||t("all")} · {exam?localize(getExamMeta(exam)?.title??{en:exam,ar:exam},locale):t("all")}{from||to?` · ${from||"…"} – ${to||"…"}`:""}</summary>
  <div className="space-y-3 pt-2">
  <details className="rounded border border-line p-2"><summary className="min-h-11 cursor-pointer">{t("participant")}: {person?.name||person?.email||t("all")}</summary>
   {person&&<button className={btn} onClick={()=>setPerson(null)}>{t("clear")}</button>}<OwnerDirectory picker searchFirst selected={person?[person.userId]:[]} onSelect={p=>setPerson(person?.userId===p.userId?null:p)}/>
  </details>
  <div className="flex flex-wrap gap-3"><label className="min-w-0 text-sm">{t("exam")}<select data-testid="filter-exam" className="block max-w-full rounded border border-line bg-panel p-2" value={exam} onChange={e=>setExam(e.target.value)}><option value="">{t("all")}</option>{EXAM_META.map(e=><option key={e.id} value={e.id}>{localize(e.title,locale)}</option>)}</select></label>
   {(["from","to"] as const).map(k=><label key={k} className="text-sm">{t(k)}<input data-testid={`filter-${k}`} type="date" className="block rounded border border-line bg-panel p-2" value={k==="from"?from:to} onChange={e=>(k==="from"?setFrom:setTo)(e.target.value)}/></label>)}
  </div><p className="text-sm text-muted">{t("zone",{zone})}</p></div></details>
  {invalid?<p role="alert">{t("dateError")}</p>:<div key={JSON.stringify(filters)} className="space-y-5"><Summaries filters={filters}/><SavedRows filters={filters}/></div>}
 </div>;
}

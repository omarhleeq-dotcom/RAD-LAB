import { isObject, isUuid } from '../data-guards';

export type OwnerDraftRow = {
 id: string;
 revision: number;
 name: string;
 track: 'mixed' | 'full-practical';
 durationSeconds: number | null;
 itemCount: number;
 directInstallable: boolean;
 installedVersionId: string | null;
};

export type OwnerDraftPage = { rows: OwnerDraftRow[]; next: string | null };
type DraftInstallIssue = 'denied' | 'conflict' | 'invalid' | 'prereq' | 'unavailable' | 'unknown';
export class OwnerDraftInstallError extends Error {
 constructor(readonly kind: DraftInstallIssue) {
  super(kind);
 }
}
export interface OwnerDraftInstallPort {
 list(after?: string | null): Promise<OwnerDraftPage>;
 install(draftId: string, revision: number): Promise<string>;
}
type DraftInstallStrings = Record<
 'title' | 'hint' | 'refresh' | 'loading' | 'empty' | 'install' | 'installed' | 'needsDuration' | 'needsBridge' | 'untimed' | 'items' | 'minutes' | 'first' | 'next' | 'saved' | 'untitled' | DraftInstallIssue,
 string
>;

export const draftInstallStrings: Record<'en' | 'ar', DraftInstallStrings> = {
 en: {
  title: 'Authoring drafts — one-click install',
  hint: 'Timed multiple-choice or written drafts install here without SQL. Simulator drafts use the CLI.',
  refresh: 'Refresh drafts',
  loading: 'Loading drafts…',
  empty: 'No authoring drafts saved.',
  install: 'Install for publishing',
  installed: 'Installed in assessment list',
  needsDuration: 'Set an exam duration in supervisor settings first',
  needsBridge: 'Simulator draft: install with CLI bridge',
  untimed: 'Untimed',
  items: 'questions',
  minutes: '{m} min',
  first: 'First page',
  next: 'Next page',
  saved: 'Exam installed and ready in the list below.',
  untitled: 'Untitled draft',
  denied: 'Owner permission or consent required.',
  conflict: 'Draft changed while installing. Refresh and retry.',
  invalid: 'Draft policy or items are invalid for direct install.',
  prereq: 'Draft requires bridge installation or reviewed items.',
  unavailable: 'Draft listing is unavailable on this database yet.',
  unknown: 'Draft installation failed. Refresh and check state.',
 },
 ar: {
  title: 'مسودات المشرفين — التثبيت المباشر',
  hint: 'تُثبَّت مسودات الاختيار من متعدد أو الكتابي المؤقّتة من هنا دون SQL. مسودات المحاكي عبر أداة اللابتوب.',
  refresh: 'تحديث المسودات',
  loading: 'جارٍ تحميل المسودات…',
  empty: 'لا توجد مسودات محفوظة.',
  install: 'تثبيت للنشر',
  installed: 'مثبّت في قائمة التقييمات',
  needsDuration: 'عيّن مدة للامتحان من إعدادات المشرف أولًا',
  needsBridge: 'مسودة محاكٍ: تُثبَّت عبر أداة اللابتوب',
  untimed: 'غير مؤقّت',
  items: 'سؤالًا',
  minutes: '{m} د',
  first: 'الصفحة الأولى',
  next: 'الصفحة التالية',
  saved: 'تم تثبيت الامتحان وأصبح جاهزًا في القائمة أدناه.',
  untitled: 'مسودة بلا عنوان',
  denied: 'تُطلب صلاحية المالك والموافقة.',
  conflict: 'تغيّرت مراجعة المسودة. حدّث وحاول مجددًا.',
  invalid: 'بيانات المسودة أو توقيتها غير صالحة للتثبيت المباشر.',
  prereq: 'تتطلب المسودة التثبيت عبر الجسر أو مراجعة البنود.',
  unavailable: 'قائمة المسودات غير مفعّلة في قاعدة البيانات بعد.',
  unknown: 'تعذّر تثبيت المسودة. حدّث للتحقق من الحالة.',
 },
};

const fail = (): never => { throw new OwnerDraftInstallError('invalid'); };
const intRange = (v: unknown, min: number, max: number) =>
 typeof v === 'number' && Number.isSafeInteger(v) && v >= min && v <= max ? v : fail();
const mapCode = (e: unknown): DraftInstallIssue => {
 const code = isObject(e) && typeof e.code === 'string' ? e.code : '';
 return ({
  '42501': 'denied',
  '40001': 'conflict',
  '22023': 'invalid',
  '55000': 'prereq',
  'PGRST202': 'unavailable',
  '42883': 'unavailable',
 } as const)[code as '42501'] ?? 'unknown';
};

export function parseOwnerDraftPage(raw: unknown): OwnerDraftPage {
 if (!isObject(raw) || raw.version !== 1 || !Array.isArray(raw.rows) || raw.rows.length > 50) return fail();
 let last = '';
 const rows = raw.rows.map(item => {
  if (!isObject(item) || !isUuid(item.id) || item.id <= last) return fail();
  last = item.id;
  if (typeof item.name !== 'string' || item.name.length > 200) return fail();
  if (item.track !== 'mixed' && item.track !== 'full-practical') return fail();
  const durationSeconds = item.durationSeconds === null ? null : intRange(item.durationSeconds, 1, 604800);
  if (typeof item.directInstallable !== 'boolean') return fail();
  if (item.installedVersionId !== null && !isUuid(item.installedVersionId)) return fail();
  return {
   id: item.id,
   revision: intRange(item.revision, 1, 100),
   name: item.name,
   track: item.track,
   durationSeconds,
   itemCount: intRange(item.itemCount, 0, 200),
   directInstallable: item.directInstallable,
   installedVersionId: item.installedVersionId,
  } satisfies OwnerDraftRow;
 });
 const next = raw.next === null ? null : isUuid(raw.next) && raw.next === last && rows.length === 50 ? raw.next : fail();
 return { rows, next };
}

export function createOwnerDraftInstallPort(
 listRpc: (after: string | null) => Promise<unknown>,
 installRpc: (draftId: string, revision: number) => Promise<unknown>,
): OwnerDraftInstallPort {
 return {
  async list(after = null) {
   const cursor = after === null ? null : isUuid(after) ? after : fail();
   try {
    return parseOwnerDraftPage(await listRpc(cursor));
   } catch (e) {
    if (e instanceof OwnerDraftInstallError) throw e;
    throw new OwnerDraftInstallError(mapCode(e));
   }
  },
  async install(draftId, revision) {
   if (!isUuid(draftId)) fail();
   const rev = intRange(revision, 1, 100);
   try {
    const version = await installRpc(draftId, rev);
    return isUuid(version) ? version : fail();
   } catch (e) {
    if (e instanceof OwnerDraftInstallError) throw e;
    throw new OwnerDraftInstallError(mapCode(e));
   }
  },
 };
}

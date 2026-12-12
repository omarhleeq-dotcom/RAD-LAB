# تقرير RAD-111 — الدفعة 2ب: فصل EXAMS وAuthoring (2026-12-12)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** تنفيذ **Batch 2b (`RAD-111`)** بعد دمج `#263` (`a09764f`) في Draft PR مستقل: استخراج [meta](../../../../src/data/exams/meta.ts) خفيفًا لمسارات التلخيص والتحميل الكسول لـ`Authoring` و`ManualGradingEntry` و`FullPracticalRunner`، مع إبقاء تبويبات [OwnerPanel](../../../../src/features/pilot/OwnerPanel.tsx) فورية التزامًا برفض `P3` ([القرار](../../../DECISIONS.md#cleanup-perf-batch2b-owner-2026-12-12)).
- **ميزانية الملفات الدقيقة:** 9 ملفات كود/اختبار/بصمة (`meta.ts`، `meta.test.ts`، 3 ملفات تدريب، 3 ملفات Assess، و5 بصمات فقط في [frontend-schema](../../../../scripts/pages/frontend-schema.json)) دون مس `CLAUDE.md` أو SQL.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:** استخراج `EXAM_META`/`getExamMeta` (89 سطرًا فقط بلا تكرار ولا استيراد لـ`EXAMS`) وتبديل [TrainingSummary](../../../../src/features/pilot/TrainingSummary.tsx) و[MyAttempts](../../../../src/features/pilot/MyAttempts.tsx) و[OwnerTraining](../../../../src/features/pilot/OwnerTraining.tsx) إليه مع حارس [meta.test](../../../../src/data/exams/meta.test.ts)؛ وتحويل `AuthoringEntry`/`ManualGradingEntry`/`FullPracticalRunner`/`GroupPicker`/`AuthoringSession`/`sql-adapter`/`copy` إلى تحميل كسول (`next/dynamic` و`import()`) في [AuthoringEntry](../../../../src/features/assess/AuthoringEntry.tsx) و[AssessPanel](../../../../src/features/assess/AssessPanel.tsx) و[SelfServiceSession](../../../../src/features/assess/selfservice/SelfServiceSession.tsx).
- **المؤجل:** **Batch 3** (تقليص وطلبات الشبكة) ثم **Batch 4–5**؛ وتبقى `RAD-108` والمهام المعلّقة الأخرى دون إغلاق.

## 3. تفصيل المهام
- **`RAD-110` ← `done` (أول التزام):** أُغلقت بدليل دمج `#263` (`a09764f`) ونجاح CI (`49029707591`) و`Deploy Pages` (`49029707603`).
- **`RAD-108` ← `review / owner`:** بقي مفتوحًا بانتظار تأكيد المالك لاختبار تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-111` ← `review / owner`:** اكتمل تنفيذ `Batch 2b` في Draft PR مستقل؛ ينتظر مراجعة قياسات قبل/بعد قبل الإذن بـ`Batch 3`.

## 4. التغييرات المشتركة وScale
- **البيانات والمكافئ:** اختفت حزمة `EXAMS` (`1ghuzhfn4udtk.js` = `129,389 B gz`) وحزمة المنحنيات (`2wov7e7qpwcbg.js` = `44,289 B gz`) وحزم التأليف (`QuestionImport`/`StudentPreview`) بالكامل من HTML صفحات `/` و`/training` و`/owner` و`/assess`.
- **S-STD-3 وحدود الفصل:** يحتفظ مسار `/practice` وحده بـ`EXAMS`/`CASES`/`outlines` لأجل مخزن المحاكاة المتزامن في [simulation-store](../../../../src/stores/simulation-store.ts) والمشاهد، وأُجّل تقسيمه الداخلي (إن لزم) لدفعة لاحقة؛ كما يجب الحفاظ على تطابق [meta](../../../../src/data/exams/meta.ts) عند إضافة أي فحص مستقبلي ويضمنه [meta.test](../../../../src/data/exams/meta.test.ts) تلقائيًا.

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التقييم أو `gradePublicationV2` أو صور الأشعة أو اختبارات التوصيف والـ`golden`.
- **0 SQL / بقاء `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main`:** `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`؛ حُدِّثت فقط بصمات SHA-256 للملفات الخمسة المعدّلة في `browserBoundaries` بملف [frontend-schema](../../../../scripts/pages/frontend-schema.json).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

| المسار (`out/` عبر `health:sizes`) | قبل (`main` `gz` B) | بعد (`Batch 2b` `gz` B) | الفرق (`gz` B / %) | حزم `EXAMS/OUTLINES/AUTH` |
|---|---:|---:|---:|---|
| `ar.html` / `en.html` | `305,992` | `241,810` | `-64,182 (-21.0%)` | `[] / [] / []` |
| `ar/training.html` / `en/training.html` | `307,424` | `243,403` | `-64,021 (-20.8%)` | `[] / [] / []` |
| `ar/owner.html` / `en/owner.html` | `407,507` | `269,894` | `-137,613 (-33.8%)` | `[] / [] / []` |
| `ar/assess.html` / `en/assess.html` | `333,749` | `257,127` | `-76,622 (-23.0%)` | `[] / [] / []` |
| `ar/xray.html` / `en/xray.html` | `251,758` | `251,903` | `+145 (+0.06%)` | `[] / [] / []` |
| `ar/account.html` و`ar/terms.html` | `239,140` / `231,522` | `239,285` / `231,667` | `+145 (+0.06%)` | `[] / [] / []` |
| `practice.html` (`chest-pa-erect`) | `407,806` | `407,342` | `-464 (-0.1%)` | على التدريب فقط (`AUTH=[]`) |

- **Verified:** اجتياز `CI_TEST_LANE=unit npm test` (`161/161` ملفًا، `2657/2657` اختبارًا بما فيها [meta.test](../../../../src/data/exams/meta.test.ts) و`phase4d` و`owner-draft-install-ui` و`selfservice-*` و`manual-grading-*` و`frontend-schema`)؛ ولم تتراجع أحجام HTML أو `.txt` (`ar.html` `16,315`، `training` `13,305`، `owner` `28,961`، `assess` `17,455 B gz`).
- **Verified:** `npm run typecheck` (`0` أخطاء)، `npm run lint` (`0` أخطاء، تحذيران مسبقان في `simulator-layout-audit.mjs:94`)، `npm run health:source` (`errors: []`, `knip.errors: []`, `layers: []`, تكرار `2.63%` و`0` جديد)، `npm run health:test` (`9/9`)، `npm run build:pages && npm run health:sizes` (`errors: []`, `newImages: []`)، و[pilot-schema-gate](../../../../scripts/pages/pilot-schema-gate.mjs).
- **Verified:** `npm run docs:sync` مرتين، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `project-status.test.ts`، واختبارات الوثائق/الحالة.
- **Inferred:** تحسن زمن التنفيذ الأولي واستهلاك الذاكرة والبيانات على الجوال والشبكات البطيئة بفضل خفض أصول JS المشحونة بنحو `64–138 KB gz` في `/owner` و`/assess` و`/` و`/training` دون قياس شبكة حي.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440`) ومحاكي الشبكة البطيئة لعدم تغيّر تخطيط الواجهة؛ ومسار `CI_TEST_LANE=db` واختبارات PostgreSQL/`age-keygen` لغياب الخادوم محليًا.

## 7. البنود المفتوحة
- لم يتأكد المالك بعد من اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- **Batch 3** (طلبات الشبكة وتكرار الجلب/الكاش) بانتظار مراجعة مسودة `RAD-111`.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع مسودة `Batch 2b` وأكّد عند فتح `/ar/owner` ← Assess نجاح زر **تثبيت المسودة** حيًا لإغلاق `RAD-108`.
2. إن أردت التثبّت من التحميل الكسول حيًا، جرّب فتح تبويب التأليف `?author=1` أو التصحيح اليدوي `?grading=1` في `/ar/assess` أو مراجعة المعاينة.
3. **نص الجلسة التالية (`Batch 3` بعد دمج `Batch 2b`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-108` إن أكّد المالك الاختبار الحي، ثم نفّذ **Batch 3** (تقليص الطلبات المكررة/غير اللازمة على الشبكة البطيئة مع الإبقاء على فحوص `visibilitychange` الأمنية دون تأخير، وبقاء `PILOT_SCHEMA_VERIFIED` دون تغيير) في Draft PR مستقل.

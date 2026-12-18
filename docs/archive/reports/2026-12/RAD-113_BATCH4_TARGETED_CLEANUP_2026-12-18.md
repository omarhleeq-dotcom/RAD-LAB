# تقرير RAD-113 — الدفعة 4: التنظيف الموجّه للكود وصحة الشيفرة (2026-12-18)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** بعد دمج `#266` (`4ad02d0`)، تنفيذ **Batch 4 (`RAD-113`)** في Draft PR مستقل: التنظيف الموجّه للكود بما يشمل إزالة `ATTEMPT_COLUMNS`/`NOTE_COLUMNS` غير المستخدمة مع تحديث البصمة المتأثرة فقط دون SQL أو تغيير `PILOT_SCHEMA_VERIFIED` ([القرار](../../../DECISIONS.md#cleanup-perf-batch4-owner-2026-12-18)).
- **ميزانية الملفات الدقيقة (14 مسارًا فقط، دون `CLAUDE.md` أو SQL):** 9 ملفات كود/أدوات/بصمة (`owner-data.ts`، `frontend-schema.json`، `elbow-geometry.ts`، `foot-outline-drawing.ts`، `wrist-outline-drawing.ts`، `build-library-graphics.mjs`، `simulator-layout-audit.mjs`، `policy.json`، `gates.test.mjs`) + 5 ملفات توثيق وحالة (`DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` عبر `docs:sync`).
- **ملاحظتان واقعيتان أثناء القياس:**
  1. في أساس `main`، أظهر `policy.json` وجود `16` استثناءً في `knipExceptions` بينما لم يعد `Knip 6.50.0` يُبلغ إلا عن `15` لأن `Pt` في [foot-outline-drawing](../../../../src/features/positioning/foot-outline-drawing.ts) مستخدم محليًا في `untangle(pts: Pt[])`؛ أُزيلت إعادة التصدير غير المستخدمة واستثناؤها فاستقر كلاهما على `10`.
  2. أظهر فحص `jscpd 5.4.3` على `main` عدم صدور أي نسخة مكررة (`0`) في [detector-figures](../../../../src/features/positioning/detector-figures.tsx) مقارنةً بسجل `jscpd 4.0.5` التاريخي في [الأساس](../../../CODE_HEALTH_BASELINE_2026-11-03.json) (`166-293/132-206` و`255-384/166-206`)؛ لذلك صُحِّح السببان بصدق دون تخمين ربط التجزئتين بنطاقٍ بعينه، وبقي `key`/`count` محفوظين.
- **ملاحظة `RAD-108`:** بقيت مفتوحة (`review / owner`) لعدم ورود تأكيد المالك لاختبار زر تثبيت المسودة حيًا من `/ar/owner` في الطلب أو تعليقات `#266`.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. إزالة `ATTEMPT_COLUMNS` و`NOTE_COLUMNS` (وتعليقهما) من [owner-data](../../../../src/features/pilot/owner-data.ts)، وتحديث بصمته **وحدها** في `browserBoundaries` بملف [frontend-schema](../../../../scripts/pages/frontend-schema.json).
  2. إزالة إعادة التصدير غير المستخدمة `ELBOW_CM_PER_PX` من [elbow-geometry](../../../../src/data/exams/xray/elbow-geometry.ts) (مع إبقاء الاستيراد الداخلي).
  3. إزالة إعادة التصدير غير المستخدمة للنوع `Pt` من [foot-outline-drawing](../../../../src/features/positioning/foot-outline-drawing.ts) و[wrist-outline-drawing](../../../../src/features/positioning/wrist-outline-drawing.ts).
  4. إزالة المساعد غير المستخدم `ids` وتعريفه وتصديره من [build-library-graphics](../../../../scripts/library-graphics/build-library-graphics.mjs).
  5. إزالة المتغيرين غير المستخدمين `vb` و`inv` (وتعليقهما) من [simulator-layout-audit](../../../../scripts/qa/simulator-layout-audit.mjs) لإنهاء تحذيرَي ESLint المسبقين.
  6. إزالة الاستثناءات الستة المتقاعدة من `knipExceptions` وتصحيح سببي `detector-figures.tsx` وتوضيح سببي `productionApplicationSql` و`SURVEY_URL` في [policy](../../../../scripts/code-health/policy.json)، وتحديث الشواهد السلبية في [gates.test](../../../../scripts/code-health/gates.test.mjs).
- **المؤجل:** **Batch 5** مؤجلة حتى قرار المالك؛ وتبقى `RAD-108` والمهام المعلّقة الأخرى مفتوحة.

## 3. تفصيل المهام
- **`RAD-112` ← `done` (الالتزام الأول `9477aee`):** دُمج `#266` (`4ad02d0`) بعد نجاح `CI` (`50408838656`: `unit`/`db`/`docs`/`build`/`check`) و`Deploy Pages` (`50408838653`) على `2a7ac24`، ونجاح `Deploy Pages` (`50410503554`) على `main`؛ وكان `db` في `CI` `50410503265` قيد التشغيل وقت Commit 1 ثم اكتمل كامل التشغيل بنجاح (`build`/`db`/`unit`/`docs`/`check`).
- **`RAD-108` ← `review / owner`:** بقيت مفتوحة لعدم ورود تأكيد المالك لاختبار تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-096` ← `review / owner`:** نُفّذت بنود المتابعة الثلاثة ضمن **Batch 4 (`RAD-113`)**؛ مع بقاء `PILOT_SCHEMA_VERIFIED` دون ترقية لأن `requiredMarker` يحسب بصمة ملفات SQL والفحوص فقط لا `browserBoundaries`.
- **`RAD-113` ← `review / owner`:** اكتمل تنفيذ `Batch 4` في Draft PR مستقل بانتظار مراجعة المالك.

## 4. التغييرات المشتركة وScale (الاستثناءات العشرة المتبقية — S-STD-3)
لا تغيير في سلوك التشغيل أو واجهة المستخدم أو العقود العامة؛ والاستثناءات العشرة المتبقية في [policy](../../../../scripts/code-health/policy.json) مبرَّرة بقيود رفع صريحة:

| الملف والرمز | سبب الإبقاء | شرط الرفع (S-STD-3) |
|---|---|---|
| `package.json`: `jscpd` | أداة الفحص المستدعاة عبر `spawnSync` في `check.mjs` | تبديل آلية الاستدعاء أو إزالة الفحص |
| `scripts/assess/rad085-production-shape.mjs`: `productionApplicationSql` | **حيّ**: مستورد ديناميكيًا بمسار مركّب في `selfservice-promotion.test.ts:15` و`rad085-production-calibration.test.ts:6` | تحويل الاستيراد إلى مسار ثابت أو تغيير مأذون للاختبار |
| `src/features/pilot/survey.ts`: `SURVEY_URL` | قرار مالك في [DECISIONS](../../../DECISIONS.md) بحفظ كود الاستبيان و`NEXT_PUBLIC_SURVEY_URL` للبحث | قرار مالك بتنظيف الاستبيان |
| `src/features/wrist-model/wrist-model.ts`: `PA_FOREARM` | قرار مالك `keep` في [RAD-061](../../../RAD-061_BATCH1_REPORT_2026-10-22.md) | تعديل نموذج الرسغ المأذون |
| `src/features/assess/server-rad085-contracts.ts`: `RAD085_PUBLIC_RPCS`، `DraftReceipt`، `AssignmentReviewReceipt` | عقود Assess المؤجّلة | استئناف وتنظيف عقد Assess المأذون |
| `src/features/assess/server-contracts.ts`: `AssignmentSnapshot`، `AttemptSnapshot` | عقود Assess الخادومية (`serverModules`) | استئناف وتنظيف عقد Assess المأذون |
| `src/features/assess/contracts-v2.ts`: `AttemptStateV2` | عقد DTO بإصدار `v2` مؤجّل | استئناف وتنظيف عقد Assess المأذون |

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التقييم أو `gradePublicationV2` أو صور الأشعة أو اختبارات التوصيف والـ`golden`.
- **0 SQL / بقاء `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main`:** `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`.
- **تعديل واحد فقط في [frontend-schema](../../../../scripts/pages/frontend-schema.json):** `browserBoundaries["src/features/pilot/owner-data.ts"]` من `a6b0f47c993869e60c605009d9b7cb483f94bfda3bce83e2e20b1934bb2ea5c4` إلى `16118b8c95ed42e4922347b8db183a57ff2fc2ad9db8d8a6284e3f3c6b9929a7` (`added: []`, `removed: []`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

| القياس | قبل (`main`) | بعد (`Batch 4`) | الملاحظة |
|---|---:|---:|---|
| استثناءات `knipExceptions` في `policy.json` | `16` | `10` | أُزيلت 6 رموز متقاعدة |
| `knip.reviewed` المبلّغ من `Knip 6.50.0` | `15` | `10` | `Pt` بالقدم لم يُبلّغ عنه محليًا |
| تحذيرات `npm run lint` | `2` | `0` | `simulator-layout-audit.mjs:94` |
| أسباب `detector-figures.tsx` المنسوخة في `policy.json` | `2` | `0` | مع بقاء `key`/`count` |
| تجزئات `browserBoundaries` المحدّثة | `0` | `1` | `owner-data.ts` فقط |
| نسبة التكرار (`health:source`، `64` clone) | `2.627%` (`1335/50809`) | `2.628%` (`1335/50795`) | `newClones: 0` (انخفض المقام 14 سطرًا) |
| `PILOT_SCHEMA_VERIFIED` | `pilot-v1:29cc2708…` | مطابقة حرفيًا | 0 SQL |

- **Verified:** `node scripts/library-graphics/build-library-graphics.mjs --check` (`byte-identical`).
- **Verified:** [pilot-schema-gate](../../../../scripts/pages/pilot-schema-gate.mjs) (`--print-marker` + التحقق الكامل).
- **Verified:** `npm run typecheck` (`0` أخطاء)؛ `npm run lint` (**`0` أخطاء و`0` تحذيرات**).
- **Verified:** `npm run health:source` (`errors: []`, `knip.errors: []`, `knip.reviewed: 10`, `layers: []`)؛ `npm run health:test` (`9/9` مع رفض `ATTEMPT_COLUMNS`/`NOTE_COLUMNS` المزالَين وبقاء `PA_FOREARM` والشاهد التركيبي).
- **Verified:** `CI_TEST_LANE=unit npm test` (`162/162` ملفًا، `2662/2662` اختبارًا، بما فيها `owner-data` و`owner-paging` و`owner-export` و`record-contracts` و`frontend-schema` و`frontend-manifest` و`library-graphics` و`foot-outline-drawing` و`wrist-outline-drawing` و`characterisation` و`demographics-independence` و`cross-family-pixels`).
- **Verified:** `npm run build` و`npm run build:pages && npm run health:sizes` (`errors: []`, `newImages: []`؛ تطابق كامل للأحجام مع `Batch 3`: `ar.html`/`en.html` `242,335`، `training` `243,928`، `owner` `270,533`، `assess` `257,168`، `xray` `252,442`، `account` `239,312`، `terms` `231,694`، `supervisor` `232,009`، و`practice.html` `407,492` B `gz`).
- **Verified:** `npm run docs:sync` مرتين (`0` تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`، `project-status.test.ts`، واختبارات Node للوثائق والحالة.
- **Inferred:** لا أثر تشغيلي أو أداء على المتصفح؛ التعديلات تحذف تصديرات ميتة وتعليقات/متغيرات غير مستخدمة وتحدّث سياسة الصحة والاختبارات فقط.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440`) ومحاكي الشبكة البطيئة لعدم تغيّر واجهة التشغيل؛ ومسار `CI_TEST_LANE=db` محليًا لغياب PostgreSQL/`age-keygen` (وسيُشغّل تلقائيًا في CI عند فتح الـDraft PR).

## 7. البنود المفتوحة
- لم يؤكد المالك بعد اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- مراجعة ودمج مسودة `RAD-113` (وإغلاق `RAD-096` معها بأدلة الدمج و`CI`).
- **Batch 5** مؤجلة حتى يقرر المالك البدء بها أو توجيه الأولوية التالية.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع مسودة `RAD-113` ونتائج قبل/بعد و`CI` قبل الدمج.
2. أكّد عند فتح `/ar/owner` ← Assess نجاح زر **تثبيت المسودة** حيًا لإغلاق `RAD-108`.
3. قرّر إن كنت تريد المتابعة إلى **Batch 5** أو إبقاءها مؤجلة.
4. **نص الجلسة التالية (بعد دمج `RAD-113`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-113` و`RAD-096` (و`RAD-108` إن أكّد المالك الاختبار الحي) بدليل الدمج و`CI`، ثم اعرض حالة **Batch 5** والمهام المفتوحة لأخذ التوجيه.

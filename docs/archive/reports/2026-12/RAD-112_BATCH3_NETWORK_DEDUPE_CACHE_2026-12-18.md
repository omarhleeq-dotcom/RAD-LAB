# تقرير RAD-112 — الدفعة 3: تقليص طلبات الشبكة وكاش القراءة (2026-12-18)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** تنفيذ **Batch 3 (`RAD-112`)** في Draft PR مستقل بعد دمج `#264` (`8b3ab46`): تقليص طلبات الشبكة المكررة وغير اللازمة على الشبكة البطيئة مع إبقاء جميع فحوص `visibilitychange` الأمنية دون تأخير، وبقاء `PILOT_SCHEMA_VERIFIED` مطابقة لـ`main` ([القرار](../../../DECISIONS.md#cleanup-perf-batch3-owner-2026-12-18)).
- **ميزانية الملفات الدقيقة:** 12 ملف كود/اختبار/بصمة (`navigation.ts`، `ExamCatalogue.tsx`، `useSavedSummary.ts`، `AttemptRecorder.tsx`، `OwnerAssessPanel.tsx`، `OwnerContentPanel.tsx`، `Management.tsx`، `AuthoringEntry.tsx`، `AssessPanel.tsx`، وملفَي الاختبار الجديدين [batch3-network.test](../../../../src/features/pilot/batch3-network.test.ts) و[batch3-assess-network.test](../../../../src/features/assess/batch3-assess-network.test.ts)، وتحديث 6 بصمات فقط في [frontend-schema](../../../../scripts/pages/frontend-schema.json)) + ملفات التوثيق والحالة، دون مس `CLAUDE.md` أو SQL أو `guardedFeatures`.
- **توضيح تقني:** أُضيف `invalidation++` داخل `refresh()` في [useSavedSummary](../../../../src/features/pilot/useSavedSummary.ts) لمنع كتابة قراءة جارية قديمة فوق الكاش بعد تحديث صريح؛ ويُصنَّف [batch3-assess-network.test](../../../../src/features/assess/batch3-assess-network.test.ts) احتياطيًا ضمن مسار `db` وفق `vitest.config.mts`، لذا شُغّل منفردًا مع حزم Assess غير المعتمدة على الخادوم.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. تغليف `Link` في [navigation](../../../../src/i18n/navigation.ts) لجعل `prefetch` افتراضيًا `false` مع السماح بالتجاوز الصريح `prefetch={true}`.
  2. تأجيل قراءة `useSavedSummary` في [ExamCatalogue](../../../../src/features/platform/ExamCatalogue.tsx) حتى اختيار فئة/منطقة فعلية.
  3. إضافة تشارك للطلبات الجارية وكاش قراءة لمدة 60ث في [useSavedSummary](../../../../src/features/pilot/useSavedSummary.ts) معزول بمرجع `AccountState` (`WeakMap`) مع إبطال فوري عند `refresh()` أو حفظ محاولة Practice (`savedAttempt`) أو `visibilitychange` أو تغيّر جيل الحساب.
  4. إعادة استخدام حالة `SessionProvider` في [AttemptRecorder](../../../../src/features/pilot/AttemptRecorder.tsx) لتفادي `auth.getSession()` وقراءة `profiles` عند توافر الحساب، مع إبقاء المسار الاحتياطي للتركيب المستقل.
  5. تأجيل قراءات `groups`/`versions`/`assignments` وتركيب `OwnerAssignments` و`OwnerContentPanel` في [OwnerAssessPanel](../../../../src/features/assess/OwnerAssessPanel.tsx) حتى فتح كل قسم مطوي (`Fold`) مع إبقاء `ManualGradingEntry` فورية لشارة العداد وإبقاء تبويبات `OwnerPanel.tsx` فورية.
  6. تأجيل `content_page_v1` في [OwnerContentPanel](../../../../src/features/assess/OwnerContentPanel.tsx) حتى فتح قسم «متقدم» (`details`).
  7. إسقاط استدعاء `quiz_capability_v1` غير اللازم للمالك في [Management](../../../../src/features/assess/selfservice/Management.tsx)، وتمرير `nameChecked` في [AssessPanel](../../../../src/features/assess/AssessPanel.tsx) إلى [AuthoringEntry](../../../../src/features/assess/AuthoringEntry.tsx) لإزالة تداخل `Rad062Entry` المكرر للمشرف.
- **المؤجل:** **Batch 4** (التنظيف الموجّه بما يشمل `ATTEMPT_COLUMNS`/`NOTE_COLUMNS`) ثم **Batch 5**؛ وتبقى `RAD-108` والمهام المعلّقة الأخرى مفتوحة.

## 3. تفصيل المهام
- **`RAD-111` ← `done` (الالتزام الأول `086fe42`):** أُغلقت بدليل دمج `#264` (`8b3ab46`) ونجاح CI على رأس المسودة (`188dbc5`: `unit`/`db`/`docs`/`build`/`check` و`Deploy Pages`) ونجاح CI (`49033306867`) و`Deploy Pages` (`49033307044`) على `main`.
- **`RAD-108` ← `review / owner`:** بقيت مفتوحة لعدم ورود تأكيد المالك لاختبار زر تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-112` ← `review / owner`:** اكتمل تنفيذ `Batch 3` في Draft PR مستقل؛ ينتظر مراجعة قياسات قبل/بعد قبل الإذن بـ`Batch 4`.

## 4. التغييرات المشتركة وScale
- **فحوص الأمان دون تأخير:** لم يُمس أي مستمع `visibilitychange` أمني في `P1Session.tsx` أو `P1View.tsx` أو `EmergencySession.tsx` أو `SelfServiceSession.tsx` أو `ManualGradingPanel.tsx` أو `server-clock.ts` أو `useAccount.ts`.
- **حدود S-STD-3 ورفعها:**
  - مهلة كاش `useSavedSummary` الثابتة `60_000` ملّي ثانية في الذاكرة فقط ومقيّدة بجيل `AccountState` وتُبطل تلقائيًا عند الحفظ أو تغيّر الرؤية أو `refresh()`؛ لا يُخزَّن أي خطأ أو طلب ملغى.
  - `Link` يقبل `prefetch={true}` صراحة لأي رابط يُثبت القياس حاجته لجلب مسبق.
  - الأقسام المطوية في [OwnerAssessPanel](../../../../src/features/assess/OwnerAssessPanel.tsx) و[OwnerContentPanel](../../../../src/features/assess/OwnerContentPanel.tsx) تثبت مفتوحة بعد أول فتح (`latch`) لحماية حالة النموذج والبيانات عند الإغلاق وإعادة الفتح.
  - يحتفظ [AttemptRecorder](../../../../src/features/pilot/AttemptRecorder.tsx) و[AuthoringEntry](../../../../src/features/assess/AuthoringEntry.tsx) بسلوكهما الافتراضي الآمن عند التركيب خارج الموفّر أو دون `nameChecked`.
  - تبقى تبويبات `OwnerPanel.tsx` فورية التزامًا برفض `P3` ([القرار](../../../DECISIONS.md#performance-p3-declined-owner-2026-11-25)).

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التقييم أو `gradePublicationV2` أو صور الأشعة أو اختبارات التوصيف والـ`golden`.
- **0 SQL / بقاء `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main`:** `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`؛ حُدِّثت فقط بصمات SHA-256 للملفات الستة المعدّلة في `browserBoundaries` بملف [frontend-schema](../../../../scripts/pages/frontend-schema.json) (`added: []`, `removed: []`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

| السيناريو | قبل (`main`) | بعد (`Batch 3`) | الملاحظة |
|---|---:|---:|---|
| جلب مسبق RSC عند عرض الروابط (`Link`) | `7–17` طلب `.txt` تلقائيًا | `0` تلقائيًا | `prefetch={false}` افتراضيًا مع إمكان `prefetch={true}` |
| فتح `/xray` (شاشة اختيار الفئة) | `2–6` طلبات (`summary` + `attempts`) | `0` | يُجلب الملخص عند اختيار فئة فقط |
| تنقل `/` ↔ `/xray#category=...` خلال 60ث أو تركيب متزامن | `2–6` طلبات لكل تنقل/تركيب | `0` للتكرار / دفعة `1` مشتركة للتزامن | معزول بـ`AccountState` ومبطل تلقائيًا |
| فتح `/practice` أو التبديل بين الفحوص (`AttemptRecorder`) | `getSession` + `1` قراءة `profiles` | `0` | يعيد استخدام `SessionProvider` |
| فتح `/owner?tab=assess` والأقسام مطوية | `6` RPCs زائدة (`5` مطوية + `quiz_capability_v1`) | `0` | تبقى `ManualGradingEntry` فورية للعداد |
| فتح `/assess?author=1` للمشرف | `2` استدعاء `name_entry_v1` | `1` | إزالة تداخل `Rad062Entry` |

- **أحجام `out/` عبر `health:sizes` (مقارنة بـ`Batch 2b`):** `ar.html`/`en.html` `242,335` (`+525`)، `training` `243,928` (`+525`)، `owner` `270,533` (`+639`)، `assess` `257,168` (`+41`)، `xray` `252,442` (`+539`)، `account` `239,312` (`+27`)، `terms` `231,694` (`+27`)، `supervisor` `232,009`، و`practice.html` (`chest-pa-erect`) `407,492` (`+150` B `gz`) — كلها دون السقوف المعتمدة (`errors: []`, `newImages: []`).
- **Verified:** `CI_TEST_LANE=unit npm test` (`162/162` ملفًا، `2662/2662` اختبارًا بما فيها [batch3-network.test](../../../../src/features/pilot/batch3-network.test.ts) `5/5`، `useSavedSummary` `11/11`، `owner-directory-request` `8/8`، `characterisation`، `demographics-independence`، `cross-family-pixels` `18/18`، `frontend-schema` `20/20`، و`frontend-manifest` `1/1`).
- **Verified:** تشغيل [batch3-assess-network.test](../../../../src/features/assess/batch3-assess-network.test.ts) منفردًا (`4/4`)، واجتياز حزم Assess/المالك المستهدفة (`owner-ux`، `owner-draft-install-ui`، `owner-assignments-ui`، `phase4d`، `selfservice-clock`، `selfservice-s3-ui`، `selfservice-p2`، `p1-wiring`، `emergency/browser`، `attempt-logger`، `session-account`).
- **Verified:** `npm run typecheck` (`0` أخطاء)، `npm run lint` (`0` أخطاء، تحذيران مسبقان في `simulator-layout-audit.mjs:94`)، `npm run health:source` (`errors: []`, `knip.errors: []`, `layers: []`, تكرار `2.63%`، `newClones: 0`)، `npm run health:test` (`9/9`)، `npm run build`، `npm run build:pages && npm run health:sizes`، وبوابة [pilot-schema-gate](../../../../scripts/pages/pilot-schema-gate.mjs) (`--print-marker` + التحقق الكامل).
- **Verified:** `npm run docs:sync` مرتين (0 تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`، `project-status.test.ts`، واختبارات Node للوثائق والحالة.
- **Inferred:** تحسن زمن الاستجابة واستهلاك البيانات على شبكات 3G/الإنترنت البطيء بفضل إلغاء الجلب المسبق التلقائي والطلبات المكررة والفورية للأقسام المطوية، دون قياس RTT حي في هذه الجلسة.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440`) ومحاكي الشبكة البطيئة لعدم تغيّر تخطيط الواجهة؛ ومسار `CI_TEST_LANE=db` واختبار `rad062-name.test.ts:86` (شاهد PostgreSQL المعزول) لغياب خادوم PostgreSQL/`age-keygen` محليًا.

## 7. البنود المفتوحة
- لم يؤكد المالك بعد اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- **Batch 4** (التنظيف الموجّه، بما يشمل `ATTEMPT_COLUMNS`/`NOTE_COLUMNS` وفحوص الصحة المتبقية) بانتظار مراجعة مسودة `RAD-112`؛ و**Batch 5** مؤجلة.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع مسودة `RAD-112` وقياسات قبل/بعد في هذا التقرير قبل الدمج.
2. أكّد عند فتح `/ar/owner` ← Assess نجاح زر **تثبيت المسودة** حيًا لإغلاق `RAD-108`.
3. **نص الجلسة التالية (`Batch 4` بعد دمج `Batch 3`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-108` إن أكّد المالك الاختبار الحي، ثم نفّذ **Batch 4** (التنظيف الموجّه للكود بما يشمل إزالة `ATTEMPT_COLUMNS`/`NOTE_COLUMNS` غير المستخدمة مع تحديث البصمات المتأثرة فقط دون SQL أو تغيير `PILOT_SCHEMA_VERIFIED`) في Draft PR مستقل.

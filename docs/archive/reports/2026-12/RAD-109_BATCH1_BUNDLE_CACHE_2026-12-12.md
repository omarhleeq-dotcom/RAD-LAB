# تقرير RAD-109 — الدفعة 1: تقليص حزم الترجمة وكاش الأصول (2026-12-12)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** تنفيذ **Batch 1 فقط** في Draft PR مستقل؛ إبقاء `P1SupervisorScope` و`P1Session` داخل [P1Session](../../../../src/features/supervisor/P1Session.tsx)؛ إبقاء فحص `visibilitychange` كما هو؛ **0 SQL / 0 تغيير في `browserBoundaries` أو `PILOT_SCHEMA_VERIFIED`**؛ إبقاء `RAD-108` مفتوحة (`review / owner`) حتى تأكيد اختبار `/ar/owner` الحي ([القرار](../../../DECISIONS.md#cleanup-perf-batch1-owner-2026-12-12)).
- **انحرافات تقنية مبررة ضمن الميزانية (21 مسارًا دون مس `CLAUDE.md` أو الملفات المؤجلة):**
  - كشف التحليل استيرادًا خفيًا إضافيًا لـ`appCopy` في [SharingConsent](../../../../src/features/supervisor-review/SharingConsent.tsx) عبر [SupervisorReview](../../../../src/features/supervisor-review/SupervisorReview.tsx)، فأُضيفا مع `AppCopy` في [copy](../../../../src/features/supervisor-review/copy.ts) لتمرير النصوص عبر `props` وإزالة أي تسريب لـ`messages/*.json`.
  - تجنّبنا `useMessages()` واستخدمنا `useTranslations('supervisor')` مع `Proxy` كسول في [P1View](../../../../src/features/supervisor/P1View.tsx) لأن مثبّت `next-intl` في [p1-guard-adversarial](../../../../src/features/supervisor/p1-guard-adversarial.test.ts) يعرّف `useLocale` و`useTranslations` فقط، ولأن مفتاح `studentNumber` يحوي `{n}`.
  - أُضيف انتظار استقرار واحد للتحميل الكسول `next/dynamic` في [owner-supervisor-picker.test](../../../../src/features/supervisor/owner-supervisor-picker.test.ts) و[p1-wiring.test](../../../../src/features/supervisor/p1-wiring.test.ts) دون تغيير أي توقع.
  - أُجري `git fetch --unshallow origin` لتوافر شجرة الأرشيف التاريخية `05b548b4` لاختبارَي `p1-schema` و`p1-guard-adversarial`.
- **سؤالَا القاعدة (`AGENTS.md`):** لم يتغيّر حكم أي قاعدة (`لا`)، وبقي رابط الدليل الأصلي لكل قرار (`نعم`).

## 2. المنجز والمؤجل
- **المنجز:** استخراج [SupervisorReviewSession](../../../../src/features/supervisor-review/SupervisorReviewSession.tsx) دون استيراد `./copy` أو `./synthetic` وإبقاء [ReviewSession](../../../../src/features/supervisor-review/ReviewSession.tsx) غلافًا رقيقًا؛ استخراج [P1View](../../../../src/features/supervisor/P1View.tsx) بتحميل `next/dynamic(..., { ssr: false })` في [P1Session](../../../../src/features/supervisor/P1Session.tsx) وتحويله مع [OwnerSupervisorPicker](../../../../src/features/supervisor/OwnerSupervisorPicker.tsx) إلى `useTranslations('supervisor')`؛ استبدال استيراد `messages/*.json` الكامل في [StudentPreview](../../../../src/features/authoring-review/StudentPreview.tsx) بالثابت المصغّر `PREVIEW_ASSESS_MESSAGES` (11 مفتاحًا فقط)؛ إضافة `Cache-Control` محدود لـ`/fonts/*` و`/images/*` في [\_headers](../../../../public/_headers)؛ تحديث `guardedFeatures.supervisorP1.consumer.sha256` وحده في [frontend-schema](../../../../scripts/pages/frontend-schema.json)؛ وإضافة حراس [scene.test](../../../../src/features/authoring-review/scene.test.ts) و[headers.test](../../../../src/features/pilot-db/headers.test.ts).
- **المؤجل:** لم تبدأ `Batch 2` ولا الدفعات اللاحقة بانتظار مراجعة المالك لهذه النتائج؛ وتبقى `RAD-108` والمهام المعلّقة الأخرى دون إغلاق.

## 3. تفصيل المهام
- **`RAD-108` ← `review` (`waiting_on: owner`):** سُجّل دمج `#261` وتطبيق `20261212000300` وتحديث `PILOT_SCHEMA_VERIFIED` ونجاح `Deploy Pages` على `main`؛ ينتظر تأكيد المالك لاختبار تثبيت مسودة حيًا من `/ar/owner`.
- **`RAD-109` ← `review` (`waiting_on: owner`):** اكتمل تنفيذ `Batch 1` في Draft PR مستقل؛ ينتظر مراجعة المالك لنتائج قبل/بعد قبل الإذن بـ`Batch 2`.

## 4. التغييرات المشتركة وScale
- **الحزم المشتركة:** اختفت حزمة الترجمة المشتركة الثقيلة (`93,506 B` gz / `401,356 B` raw على `main`) من جميع المسارات الـ94، وفُصلت شجرة مراجعة المشرف الكسولة في [P1View](../../../../src/features/supervisor/P1View.tsx) بحزمة `0ggc8phy3c8ts.js` (`20,068 B` raw / `5,407 B` gz) لا تُحمّل إلا عند فتح واجهة المشرف.
- **S-STD-3 وقيود التوسع والكاش:** يقتصر `PREVIEW_ASSESS_MESSAGES` على مفاتيح `assess.part` (3) و`assess.scene` (8) فقط (محمي بتطابق البايت في `scene.test.ts`، ويُوسَّع بالجمع إذا أضافت معاينة الطالب مفاتيح جديدة). تُحفظ HTML (`/*`) وبيانات API/الحسابات دون كاش عام؛ ويُقيَّد كاش `/fonts/*` (`max-age=604800, stale-while-revalidate=2592000`) و`/images/*` (`max-age=86400, stale-while-revalidate=604800`) بلا `immutable` لغياب التجزئة بالمحتوى.

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التقييم أو `gradePublicationV2` أو صور الأشعة أو اختبارات التوصيف والـ`golden`.
- التغيير الوحيد في [frontend-schema](../../../../scripts/pages/frontend-schema.json) هو `guardedFeatures.supervisorP1.consumer.sha256`؛ **0 SQL، 0 تغيير في `browserBoundaries`**، وبقيت البصمة مطابقة حرفيًا: `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`.

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

| المسار (`out/` عبر `health:sizes`) | قبل (`main` gz B) | بعد (`Batch 1` gz B) | الفرق (B / %) |
|---|---:|---:|---:|
| `ar.html` / `en.html` | `398,235` | `305,844` | `-92,391 (-23.2%)` |
| `ar/training.html` / `en/training.html` | `399,668` | `307,277` | `-92,391 (-23.1%)` |
| `ar/owner.html` / `en/owner.html` | `499,204` | `407,386` | `-91,818 (-18.4%)` |
| `ar/assess.html` / `en/assess.html` | `425,408` | `333,587` | `-91,821 (-21.6%)` |
| `practice.html` (مثال `chest-pa-erect`) | `500,041` | `407,650` | `-92,391 (-18.5%)` |
| `ar/xray.html` / `en/xray.html` | `343,967` | `251,576` | `-92,391 (-26.9%)` |
| `ar/account.html` / `en/account.html` | `331,371` | `238,980` | `-92,391 (-27.9%)` |
| `ar/supervisor.html` و`ar/terms.html` | `323,885` | `231,494` | `-92,391 (-28.5%)` |

- **Verified:** فحص `out/_next/static/chunks/*.js` (`37` ملفًا): **`ANY_FULL_MSG_CHUNK: []`** (صفر حزم تضم `messages/en.json` أو `messages/ar.json` الكاملة؛ أعلى حزمة `2svqlasljvck9.js` = `300,704 B` raw / `68,348 B` gz، وحزمة `P1View` الكسولة `0ggc8phy3c8ts.js` = `5,407 B` gz).
- **Verified:** `npm run build:pages && npm run health:sizes` (`errors: []`, `newImages: []`)، وتطابق `out/_headers` بايتًا مع `public/_headers` عند غياب `NEXT_PUBLIC_SUPABASE_URL`؛ وتطابق `--print-marker` واجتياز بوابة `pilot-schema-gate.mjs`.
- **Verified:** `npm run typecheck` (`0` أخطاء)؛ `npm run lint` (`0` أخطاء، تحذيران مسبقان فقط في `simulator-layout-audit.mjs:94`)؛ `npm run health:source` (`errors: []`, `knip.errors: []`, `layers: []`, التكرار `2.65%` و`64` clone و`0` جديد)؛ `npm run health:test` (`9/9`).
- **Verified:** حزمة Vitest المستهدفة (`16/16` ملفًا، `118/118` اختبارًا بما فيها `p1-schema` و`p1-guard-adversarial` و`p1-wiring` و`owner-supervisor-picker` و`p4-lifetime` و`finalize-headers` و`headers` و`scene` و`phase4d`)؛ والمسار الكامل `CI_TEST_LANE=unit npm test` (`159/159` ملفًا، `2649/2649` اختبارًا، بما فيها اختبارات التوصيف والـ`golden`).
- **Verified:** `npm run docs:sync` مرتين (`0 file(s) updated` في الثانية)، `docs:check -- --base origin/main` (`0` أخطاء)، `status:check -- --base origin/main --require-previous` (`OK`)، `git diff --check`، واختبارات الوثائق والحالة (`39/39` لـ`budgets`/`check-docs`/`sync`/`status`؛ و`115/127` في `docs:test`).
- **Inferred:** تسارع التحميل الأولي على الشبكات البطيئة يُستنتج من هبوط حجم التنزيل الأولي بنحو `~92 KB gz` لكل صفحة وإعادة استخدام الأصول الثابتة من كاش `/fonts/*` و`/images/*`، دون قياس RTT حي في هذه الجلسة.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440`) ومحاكي الشبكة البطيئة لعدم تطلبه في الدفعة 1 دون تغيير تخطيط الصفحة؛ وحزمة `CI_TEST_LANE=db` و`12` اختبارًا في `docs:test` (`roles-diagnostic`/`laptop-backup`/`restore-*`) لغياب PostgreSQL/`age-keygen` محليًا في الـVM.

## 7. البنود المفتوحة
- لم يتأكد المالك بعد من اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- `Batch 2` (ترجمات HTML/RSC وفصل `EXAMS`/`OUTLINES`/`Authoring`) بانتظار مراجعة المالك لنتائج `Batch 1`.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع نتائج **Batch 1** وتحقّق من الـDraft PR (أو عيّن الفحص على المتصفح والهاتف عند الرغبة قبل الدمج).
2. تأكد عند فتح `/ar/owner` ← تبويب Assess من نجاح زر تثبيت مسودة حيًا لإغلاق `RAD-108` أول التزام في الدفعة القادمة.
3. **نص الجلسة التالية (Batch 2 بعد دمج Batch 1):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-108` أول التزام إن أكّد المالك اختبار التثبيت الحي من `/ar/owner`، ثم نفّذ **Batch 2** (تقليص ترجمات HTML/RSC وفصل `EXAMS`/`OUTLINES`/`Authoring`) مع الإبقاء على `PILOT_SCHEMA_VERIFIED` دون تغيير.

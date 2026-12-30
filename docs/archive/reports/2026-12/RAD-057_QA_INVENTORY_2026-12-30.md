# RAD-057 — جرد بقايا QA الفعلية قبل التلميع البصري (الخطوة 2)

## 1. الانحرافات والميزانية
- **الهدف:** فك تأجيل `RAD-057` للخطوة 2 بتوجيه المالك (2026-12-30) بعد دمج `#277`، وجرد بقايا QA الفعلية محليًا قبل أي تعديل بصري.
- **الميزانية (5 ملفات توثيق، 0 وحدات مشتركة):** هذا التقرير، فهرس التقارير الآلي، [القرار](../../../DECISIONS.md#rad057-qa-inventory-owner-2026-12-30)، [الحالة](../../../project-status.md)، و[التسليم](../../../HANDOFF.md).
- **انحرافات:** لا توجد. صفر تعديلات على `src/` أو `messages/` أو `scripts/` أو الاختبارات أو SQL أو `frontend-schema.json` أو البصمات أو `package*.json` أو `AGENTS.md`/`CLAUDE.md`.
- **القيود القائمة:** `Assess` مؤجل، وتجميد `S-SHOULDER-Y-6` سارٍ، ولا إغلاقات معلقة مؤهلة (`--pending` يعرض فقط مهام Assess المؤجلة `RAD-059`/`RAD-060`/`RAD-105`).

## 2. ما أُنجز وما استُبعد
- **أُنجز:** بناء التصدير الساكن بلا pilot وبـpilot اصطناعي والبناء الإنتاجي، وتشغيل السكربتات المستهدفة دون تعديل، وسبر الأسباب الكامنة خلف أعطال `CONSENT_VERSION` و`credits-audit.mjs` بمسارات قراءة فقط، ومسح ساكن لجميع السكربتات الـ64 (`scripts/qa/*.mjs` الـ63 + `scripts/preview/smoke.mjs`).
- **استُبعد (خارج النطاق):** 16 سكربت Assess/Supervisor (مؤجل)، و6 سكربتات Supabase/DB حيّة، و4 مساعدات بلا تشغيل متصفح (`page-checks.mjs`، `png.mjs`، `rad-081-owner-proof.mjs`، `workspace.mjs`). لا إصلاح انتهازي لسكربت أو منتج.
- **البيئة المحلية:** Node `v22.23.5`، `playwright@1.65.1` (`--no-save`)، Chromium المثبت `/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`، `axe-core` المثبت مسبقًا؛ كل مخرجات المتصفح في `/tmp/rad057-qa-inventory/`.

## 3. جرد البقايا حسب المصدر (ما أُصلح مقابل ما يحتاج إصلاحًا)

### أ. أُصلح بالفعل (لا يُعاد فتحه)
| البند / المصدر | الدليل التاريخي | التحقق الحالي |
|---|---|---|
| `RAD-074 §7.1` تسميات إطار 390 | [RAD-077](../2026-10/RAD-077_REPORT_2026-10-24.md) (#130/#135) و[RAD-118](RAD-118_LABEL_REPAIRS_2026-12-19.md) (#272) | Verified: ضمن عينات `exam-audit`/`sim-layout`/`label-collisions` |
| `RAD-074 §7.2` الحوض EN390 Whole detector | [RAD-117](RAD-117_LABEL_AUDIT_2026-12-19.md) | Verified: `0/972` من المناظر الظاهرة (162 حالة × EN/AR × 390/1440) |
| `RAD-074 §7.3` سيناريو `clip-margin-only` | `RAD-080` (#134) و[RAD-098 3c](../2026-11/RAD-098_RADIOGRAPH_SESSION3C_2026-11-04.md) و[RAD-118](RAD-118_LABEL_REPAIRS_2026-12-19.md) | Verified: `45/45` (`en+ar × desktop`؛ `badFraction=0.000604 < 0.002`، `expectedNotes=0` مطابق لـ`golden/matrix.json`) |
| `RAD-074 §7.4` و`phone-navigation-audit` | [RAD-075](../2026-10/RAD-075_HOUSEKEEPING_REPORT_2026-10-24.md) (#124) | Verified: بعد تجاوز regex `CONSENT_VERSION` وحده: **274/274** و**18 axe** |
| `RAD-074 §7.5` مواصفات الصدر PA/الجانبي | [RAD-117](RAD-117_LABEL_AUDIT_2026-12-19.md) (#272) | Verified: كل الفحوص الـ17 تملك ملفات في `scripts/qa/label-states/` |
| `RAD-074 §7.7` تحذيرا lint في `simulator-layout-audit` | `RAD-113` (`196fb80`) | Verified: `eslint` خرج 0 (0 أخطاء، 0 تحذيرات) |
| `RAD-077 §6–7` المناظر الثانية/الرسغ/1440/الخطوات | [RAD-118](RAD-118_LABEL_REPAIRS_2026-12-19.md) (#272) | Verified: `wrist-lateral` `0/36`، `chest-pa-erect` `0/864`، `sim-layout` `876/876` و42 axe |
| `CLN-028` المناظر الجانبية للأطراف العليا | [RAD-068 Part 1](../../../RAD-068_PART1_REPORT_2026-10-22.md) | Verified: موحّد مسبقًا في `SeatedLimbSideView.tsx` |
| قارئ الدرجة في سكربتات الأسر (9) | [RAD-118](RAD-118_LABEL_REPAIRS_2026-12-19.md) (#272) | Verified من المرجع: `readResultScore`؛ لم تُعد الفحوص الـ9 كاملةً هنا |
| نص NIH المحدّث في `/credits` (#277) | [القرار](../../../DECISIONS.md#credits-nih-rad023-2026-12-30) | Verified: EN/AR × 390/1440، 17/17 بندًا، 3 أقسام، `noInternal=true`، `deferred`/`pendingLicense` حاضران، 0 axe |

### ب. يحتاج إصلاحًا قبل أي تعديل بصري (مقترح الدفعة 2b — أدوات QA فقط)
1. **انكسار regex `CONSENT_VERSION` في 17 سكربتًا (عائق حرج لأدوات pilot):** غيّر `1ebe90a` السطر [consent.ts:4](../../../../src/features/pilot/consent.ts) إلى شرط ثلاثي باقتباس مفرد (`RAD085_REVIEW_AVAILABLE ? '2026-11-02' : '2026-10-27'`)، فانهارت 17 أداة فورًا قبل فتح المتصفح بخطأ `TypeError` (القيمة الحية `'2026-11-02'`). النشطة المتأثرة (8): `phone-navigation-audit.mjs`، `ui1-pages-audit.mjs`، `appearance-audit.mjs`، `rad-069b1-pages-audit.mjs`، `category-history-audit.mjs`، `session-gate-audit.mjs`، `my-attempts-audit.mjs`، `pilot-schema-audit.mjs` (وتتبعها `pilot-consent-audit.mjs` و8 سكربتات Assess/RAD-085 المؤجلة).
2. **`scripts/preview/smoke.mjs`:** فشل حيًا بعد 41 فحص HTTP/390px ناجحًا عند السطر 67 (`modality-xray` مفقود لأن الرئيسية صارت `home-dashboard`) ثم `TimeoutError` بالسطر 70. بالكود أيضًا: `/xray` مسطح قديم (سطر 73)، وتجاهل ورقة الحالة/breadcrumb بالهاتف (أسطر 78–84)، واستدعاء `run-matrix.mjs` دون `CHROMIUM` افتراضي (سطر 130).
3. **`scripts/qa/credits-audit.mjs`:** فشل حيًا عند السطر 86 لتوقع غياب `.site-topbar .language-switcher` (منذ نقل مبدل اللغة للحاسوب في `RAD-069B1`، [AppShell.tsx:112](../../../../src/components/shell/AppShell.tsx)؛ الفعلي count=1 مخفي على 390 وظاهر على 1440). كشف السبر الحي عطلين إضافيين بصفحة النتيجة: مخالفة strict mode بالسطر 111 (`figure figcaption` يطابق 3 عناصر بسبب `SidGeometryExplainer`)، وفشل السطرين 113/115 لأن [ResultImage.tsx](../../../../src/features/evaluation/ResultImage.tsx) يطوي `figcaption` داخل `ResultDisclosure` (الطول المطوي `18` EN / `15` AR ولا يظهر `3462-3471` إلا بعد الفتح: `1628` EN / `1422` AR؛ بينما `footerCount=1`).
4. **`scripts/qa/result-marker-audit.mjs`:** فشل حيًا عند السطر 41 (`setRange`) بمخالفة strict mode: `getByLabel('Central ray — lateral offset from midline', { exact: true })` يطابق عنصرين (`<div role="group">` و`<input type="range">`). الإصلاح بتحديد `getByRole('slider', ...)` أو إعادة استخدام `workspace.mjs`.
5. **`scripts/qa/phone-navigation-audit.mjs` و`ui1-pages-audit.mjs`:** كلاهما **ينجح كاملًا** بعد تجاوز `CONSENT_VERSION` (`274/18` و`136/36`)؛ ينقصهما فقط إصلاح قراءة الإصدار وتوحيد مشغل Chromium (`phone-navigation-audit.mjs:14` يتجاهل `process.env.CHROMIUM`).
6. **سكربتات القشرة الأخرى المتقادمة:**
   - `appearance-audit.mjs`: فشل حيًا بعد تجاوز `CONSENT_VERSION` على طلب غير محاكى `POST /rest/v1/rpc/emergency_access_v1` (سطر 35)، ويبقي توقعًا قديمًا لغياب `.language-switcher` في الشريط العلوي (سطر 101).
   - `rad-069b1-pages-audit.mjs`: فشل حيًا على طلب غير محاكى `/rest/v1/rpc/participant_survey_v1` (سطر 49)، ويكتب افتراضيًا في `docs/review`.
   - `category-history-audit.mjs` و`session-gate-audit.mjs` و`my-attempts-audit.mjs` و`pilot-schema-audit.mjs`: تثبّت `/usr/bin/chromium` دون `process.env.CHROMIUM` وتنهار على `CONSENT_VERSION` وتفتقر لمحاكاة `emergency_access_v1`؛ والأولان يفتقران لـ`display_name`، و`session-gate-audit.mjs:95` يتوقع `initialReads=2` (يحتاج مراجعة بعد دمج قراءة الملف في `RAD-112`).

### ج. مؤجل للخطوة 3 (التلميع البصري) أو بقرار مالك (ليس عائق أدوات QA)
- **`RAD-077 B` (صياغة `side-marker`/`critical`):** مؤجّل بقرار المالك حتى تغيير قادم في بيانات فحص.
- **`RAD-077 C`:** قُبلت التعبئة الداكنة C1 (`#3a7380`)؛ أي تلميع إضافي للألوان ضمن الخطوة 3.
- **ملاحظات `RAD-069` البصرية:** التغميق الآلي بالمتصفح للثيم الفاتح وتفتّح حدود `1px` تحته ([B2a §7](../2026-10/RAD-069B2A_REPORT_2026-10-24.md))، مراجعة 404 بصريًا، وكثافة أيقونات `elbow-lateral`/`knee-lateral` ([B2b §8](../../../RAD-069B2B_PHASE_A_REPORT_2026-10-24.md))، وتحذير `a11y-audit` غير الحاجب لحجم منزلق `Patient rotation` (`316×16`) على الهاتف.
- **قرارات مالك/تشغيل:** فحوص المتصفح يدوية فقط (غير مضافة إلى [ci.yml](../../../../.github/workflows/ci.yml))، وفصل وضعي التصدير (بلا pilot ومع pilot اصطناعي)، والاحتفاظ بـ`O20`/`O91`/`RAD-073` مفتوحة، وتحديد ما يُصلح مقابل ما يُتقاعد من سكربتات الدفعات القديمة.

## 4. المشتركات والتوسّع (S-STD-3)
- لا تغيير برمجي مشترك في هذه الدفعة.
- **السقف المعلن:** 60 مشغل متصفح في 64 سكربتًا تتوزع على **5 أنماط إطلاق مختلفة** (`ENV_OR_USR_BIN`: 32، `ENV_OR_OPT_PW`: 19، `HARDCODED_USR_BIN`: 4، `ENV_ONLY`: 3، `NO_PATH_DEFAULT`: 2؛ إضافة إلى 4 مساعدات)، و11 سكربتًا تكتب افتراضيًا في `docs/review`، و4 تفتقر لـ`display_name` في `/rest/v1/profiles`، و13 تفتقر لمحاكاة `emergency_access_v1` أو catch-all `/rest/v1/rpc/`. هذا الانجراف الصامت يكسر الفحوص كلما تغيّر الشل أو `consent.ts` أو أُضيف RPC.
- **محفز الرفع:** موافقة المالك على دفعة 2b لاستخراج مساعد مشترك لمشغل Chromium ومحاكاة Supabase وقراءة `CONSENT_VERSION` وإلزام إخراج اللقطات خارج المستودع.

## 5. الطب والتقييم وسؤالا AGENTS
- لا تغيير في الطب أو التقييم أو الصور أو البصمات أو `credits.ts` أو `messages/*.json`.
- **هل تغيّر الحكم؟** فقط فك تأجيل `RAD-057` للخطوة 2 (جرد QA) بتوجيه المالك بتاريخ 2026-12-30؛ لم تتغير قواعد الطب أو QA أو تجميد `S-SHOULDER-Y-6` أو تأجيل `Assess`، ولم يُمنح استثناء `S-STD-1` بعد.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت كل الإحالات إلى [تقرير القبول](../../../OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog) وتقارير `RAD-068`/`RAD-069`/`RAD-074`/`RAD-075`/`RAD-077`/`RAD-098`/`RAD-117`/`RAD-118` دون حذف أو إعادة كتابة.

## 6. التحقق (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | `npm run build:pages` (بلا pilot ومع pilot اصطناعي) | نجح كلاهما (exit 0) |
| Verified | `scripts/preview/smoke.mjs` (دون تعديل) | فشل (exit 1): 41 ok، FAIL سطر 67، TimeoutError سطر 70 |
| Verified | `scripts/qa/credits-audit.mjs` (دون تعديل) | فشل (exit 1): سطر 86 (`language-switcher`)؛ والسبر كشف أعطال سطور 111/113/115 ونجاح `/credits` الجديد |
| Verified | `phone-navigation-audit` و`ui1-pages-audit` | دون تعديل: انهيار `CONSENT_VERSION`؛ بتجاوز السطر وحده: `274/18` و`136/36` (exit 0) |
| Verified | `appearance-audit` و`rad-069b1-pages-audit` | دون تعديل: `CONSENT_VERSION`؛ بتجاوزه: `emergency_access_v1` و`participant_survey_v1` (exit 1) |
| Verified | `category-history` / `session-gate` / `my-attempts` / `pilot-schema` | دون تعديل: انهيار فوري على `CONSENT_VERSION` (exit 1)؛ وتثبّت `/usr/bin/chromium` |
| Verified | `npm run build` + `eslint simulator-layout-audit.mjs` | نجحا (0 أخطاء، 0 تحذيرات) |
| Verified | `label-collisions` (`pelvis-whole`، `wrist-lat`، `chest-pa`) | نجحت: `0/972`، `0/36`، `0/864` |
| Verified | `run-matrix --only=clip-margin-only --devices=desktop` | نجح: `45/45` (`badFraction=0.000604`) |
| Verified | `a11y-audit` و`qa:exam-audit` (3) و`simulator-layout-audit` (3) و`hand-lateral-layout` (EN/AR) | نجحت: `50 ok/0 violations`، `198/198`، `876/876 + 42 axe`، `frac=0.714` |
| Verified | `result-marker-audit chest-pa-erect pelvis-ap-supine` | فشل (exit 1): strict mode بالسطر 41 (محدد `getByLabel`) |
| Verified | فحص التوثيق والاختبارات (`docs:sync` مرتان، `docs:check`، `status:check`، `vitest`، `git diff --check`) | نجحت: `sync` (`2` ← `0`)، `docs:check` (`0 errors`؛ صفر تحذيرات جديدة على ملفات الدفعة و17 سابقة)، `status:check` OK، `vitest` `59/59`، و`diff --check` نظيف |
| Inferred | عطل `category-history`/`session-gate` مع `display_name` و`initialReads=2` | مستنتج من الكود (توقّف التشغيل عند `CONSENT_VERSION`) |
| Not run (reason) | 16 سكربت Assess/Supervisor (مؤجل)، 6 سكربتات DB حيّة (خارج النطاق)، فحص الهاتف الحقيقي وبقية الفحوص الـ14 | خارج نطاق جرد التوثيق؛ لا دمج أو نشر إضافي |

## 7. البنود المفتوحة
- تحديد نطاق الدفعة 2b: إصلاح السكربتات النشطة (`smoke.mjs`، `credits-audit.mjs`، `phone-navigation-audit.mjs`، `ui1-pages-audit.mjs`، `result-marker-audit.mjs`، مساعد `CONSENT_VERSION`/Chromium/RPC)، والقرار بشأن إصلاح أو أرشفة السكربتات التاريخية (`appearance-audit`، `rad-069b1`، `my-attempts`، `pilot-schema`).
- قرار المالك حول إدخال أي فحص متصفح إلى CI وحسم `initialReads` في `session-gate-audit.mjs` وتأكيد حدود الخطوة 3 البصرية.
- تبقى `O20`/`O91`/`RAD-073` و`RAD-023` و`RAD-063` وتجميد `S-SHOULDER-Y-6` وتأجيل `Assess` قائمة.

## 8. قائمة المالك وموجّه الجلسة التالية
1. راجع الأعطال الـ6 المؤكدة في §3.ب واعتمد نطاق الدفعة 2b (واستثناء `S-STD-1` الضيق فقط لتحديث التوقعات المتقادمة في `smoke.mjs` و`credits-audit.mjs` و`result-marker-audit.mjs` و`appearance-audit.mjs` حيث تغيّر المنتج عمدًا).
2. قرر: إصلاح `category-history`/`session-gate`/`appearance`/`rad-069b1` أم الإبقاء على مجموعة QA أساسية فقط، وهل يبقى المتصفح يدويًا خارج CI.
3. **موجّه مقترح:** «ابدأ الخطوة 2b (RAD-057) من `main` بعد دمج تقرير الجرد: أصلح فقط سكربتات QA المعتمدة ومساعد Chromium/CONSENT_VERSION/RPC دون تعديل المنتج أو البصمات أو تخفيف العتبات، ثم تحقق حيًا وأعد تقرير S-STD-1 في Draft PR فقط.»

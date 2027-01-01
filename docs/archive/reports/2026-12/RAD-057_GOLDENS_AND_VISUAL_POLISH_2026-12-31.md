# RAD-057 — إعادة التقاط 3 صور ذهبية (الجزء A) والتلميع البصري لـPractice (الخطوة 3)

## 1. الانحرافات والميزانية
- **الهدف:** تنفيذ الجزء A (أول Commit مستقل لإعادة التقاط 3 صور ذهبية متقادمة ما قبل `RAD-080` وتحديث أسطرها الـ3 فقط) ثم الجزء B (الخطوة 3: تدقيق بصري حي لـPractice الداكن/الفاتح × EN/AR × 390/1440 وتلميع CSS وصفحة 404 الثنائية اللغة) وتسليمهما في Draft PR فقط.
- **الميزانية (16 ملفًا ≤ 18 كحد أقصى):**
  - **الجزء A (`054d921`، 4 ملفات):** `correct.png`، `marker-L-wrong-side.png`، `motion-none.png`، و`golden-image-checksums.json` (3 أسطر فقط).
  - **الجزء B (ملفَّا منتج + 5 لقطات مراجعة + 5 ملفات توثيق = 12 ملفًا):** `src/app/globals.css`، `src/app/global-not-found.tsx`، 5 ملفات JPEG مضغوطة في `docs/review/rad-057/` (مجموع `420K`، الأكبر `129K` ≤ `500 KiB`)، وهذا التقرير وفهرسه، و[القرار](../../../DECISIONS.md#rad057-step3-visual-polish-owner-2026-12-31)، و[الحالة](../../../project-status.md)، و[التسليم](../../../HANDOFF.md).
- **انحرافات تشغيلية (دون تغيير كود/اختبارات):**
  - استُهلكت مهلة الأمر المونوليتي (`npm run check` عند 10 دقائق أثناء اختبارات DB)، فاستُكمل التحقق الكامل عبر مسارات `vitest.config.mts` المتكاملة (`unit` + `db 1/2` + `db 2/2`). ثلاثة اختبارات DB في `rad062-authoring-limits.test.ts` و`rad085-template.test.ts` تجاوزت حد 5 ثوانٍ الافتراضي لفتح PostgreSQL المدمج فاجتازت كلها عند `--testTimeout=30000` دون تعديل أي اختبار.
  - توقّفت محاولة تشغيل التدقيق الإنتاجي الأولى على منفذ `3100` مشغول بعملية `next-server` متبقية من الجزء A (`EADDRINUSE`)، فأُعيد التشغيل على منفذ نظيف `3102`/`3103`.
- **القيود القائمة:** `Assess` مؤجل، وتجميد `S-SHOULDER-Y-6` سارٍ، ولا إغلاقات معلقة مؤهلة (`--pending` يعرض مهام Assess المؤجلة فقط).

## 2. ما أُنجز وما استُبعد
- **أُنجز (الجزء A):** إعادة التقاط الـ3 صور المفوضة من بناء `origin/main` على `EN / desktop` عبر `run-matrix.mjs --update-goldens --only=correct,marker-L-wrong-side,motion-none` وتحديث أسطر SHA-256 الـ3 فقط؛ بقيت الـ50 صورة الأخرى و`matrix.json` و`chest-pa-scenarios.json` و`chest-pa-case.json` وجميع بصمات `scene-dom` مطابقة بايتًا، ووصل `smoke.mjs` إلى `exit 0` (`198/198`).
- **أُنجز (الجزء B):**
  - رفع ارتفاع هدف لمس منزلقات الهاتف المدمجة في `Practice` من `16px` إلى `24px` عبر CSS خالص (`[data-phone-app] input[type="range"]`)، ما أزال تحذير `a11y-audit` (`Patient rotation` / `دوران المريض` `316×16`) مع بقاء بصمات DOM حرفية وصفوف المحاكي `≤ 84px`.
  - مواءمة `src/app/global-not-found.tsx` مع قشرة المنصة (الشعار `RAD·LAB`، شارة `404`، بطاقتان منفصلتان EN/AR، خط `RAD Arabic` للعربية، تثبيت التذييل بالأسفل، ورفع الروابط من `24/42px` إلى `44/46px`) مع حفظ `data-testid="not-found-en"`/`not-found-ar` و`noindex` وغياب لافتة المعاينة وسكربت الثيم.
  - تثبيت `.site-footer` أسفل الصفحات القصيرة (`flex` عمودي على `.site-layout`)، وإصلاح قصّ شارة «Coming soon» في `.desktop-sidebar` على `Assessments`، وتطبيق خطوط `RAD Inter`/`RAD Arabic` على الصفحات غير المحاكي (مع استبعاد `[data-workspace]`)، ورفع تباين وبطاقات `/credits` (`credits-notice` باللون التنبيهي و`credit-entry` على `panel`) و`/terms` و`/training` (`.saved-exam-card` على `panel` وزر `ⓘ` بحجم `44×44`) ورابط بدء المحاكاة (`44px`) وشارة `.category-soon` بسطر واحد.
- **استُبعد (خارج النطاق):** صفر تعديل على `StepField.tsx` أو `PositioningView.tsx` أو `messages/*.json` أو `src/data/**` أو `src/features/evaluation/**` أو `src/features/radiograph/**` أو `library-graphics.json`/`scripts/library-graphics/**` (فُحصت بطاقتا `elbow-lateral` و`knee-lateral` حيًا وثبت وضوحهما كما هما) أو `supabase/**` أو `frontend-schema.json` أو `package*.json` أو `.github/workflows/**` أو أي اختبار قائم.

## 3. تفاصيل المهام واللقطات
- **`RAD-057` (الجزء A — Commit `054d921`):**
  - `correct.png`: `36bf2bf1…` ← `fb4fdb02…`
  - `marker-L-wrong-side.png`: `8940f0ff…` ← `2409d2fd…`
  - `motion-none.png`: `32cb1f07…` ← `8be24a52…`
- **`RAD-057` (الجزء B — `review` / `waiting_on: owner`):**
  - [صفحة 404 قبل/بعد](../../../../docs/review/rad-057/not-found-before-after.jpg) (`72K`)
  - [منزلق الهاتف المدمج قبل/بعد](../../../../docs/review/rad-057/phone-slider-before-after.jpg) (`95K`)
  - [الشريط الجانبي والتذييل قبل/بعد](../../../../docs/review/rad-057/shell-sidebar-footer-before-after.jpg) (`78K`)
  - [الاعتمادات والشروط والتدريب قبل/بعد](../../../../docs/review/rad-057/credits-terms-training-before-after.jpg) (`129K`)
  - [فحص بطاقتَي elbow-lateral وknee-lateral الحيتين](../../../../docs/review/rad-057/library-cards-check.jpg) (`37K`)

## 4. المشتركات والتوسّع (S-STD-3)
- **المعاد استخدامه:** رموز الألوان القائمة في `src/app/globals.css` (`--color-*`، `--platform-*`، `--notice-*`، `--art-soft`)، ومكونات القشرة، و`scripts/qa/browser-env.mjs` و`scripts/qa/workspace.mjs` و`scripts/preview/serve-out.mjs`. لا اعتماد npm أو إطار CSS جديد.
- **الحدود والأسقف المعلنة:** (1) تخصيص `.site-layout:not([data-workspace]) .site-main` يستثني المحاكي عمدًا حتى لا تتغير خطوط `#case-heading` (`appearance-audit.mjs:184`)؛ (2) حد التغميق الآلي في المتصفح (`--force-dark-mode`) للثيم الفاتح يبقى حد متصفح لا يُعالَج بحيل CSS (`RAD-069B2A §5/§7`)؛ (3) **محفز الرفع:** أي قرار مستقبلي لتعديل قشرة المحاكي أو اعتماد ثيم ثالث يمر عبر قرار مالك منفصل وتجديد رموز `globals.css`.

## 5. الطب والتقييم وسؤالا AGENTS
- لا تغيير في الطب أو التقييم أو الدرجات أو الفيزياء أو الصور التشخيصية أو البصمات المحمية أو `credits.ts`.
- **تطابق البكسلات بين الثيم الداكن والفاتح:** `0` بكسل مختلف لصورة النتيجة ومشاهد المحاكي في `en390` (`320×396`، 2 مشهد)، `en1440` (`487×601`، 3 مشاهد)، `ar390` (`320×396`، 2 مشهد)، و`ar1440` (`487×601`، 3 مشاهد).
- **هل تغيّر الحكم؟** لا؛ بقيت قواعد الطب والتقييم وتجميد `S-SHOULDER-Y-6` وتأجيل `Assess` وإبقاء فحوص المتصفح يدوية خارج CI كما هي. اقتصرت الإضافة على استثناء `S-STD-1` الضيق المفوض للصور الذهبية الـ3 فقط وتنفيذ الخطوة 3 البصرية بانتظار فحص المالك على الهاتف.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت كل الإحالات إلى [تقرير 2b](RAD-057_QA_REPAIR_2B_2026-12-30.md) و[تقرير الجرد](RAD-057_QA_INVENTORY_2026-12-30.md) و[RAD-069B2A](../2026-10/RAD-069B2A_REPORT_2026-10-24.md) و[تقرير القبول](../../../OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog) دون حذف أو إعادة كتابة.

## 6. التحقق (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | الجزء A: `git diff --stat` + `vitest src/features/qa/` + `smoke.mjs` | 4 ملفات (`+3/-3`)؛ `15/15` ملف (`452/452`)؛ `smoke.mjs` `exit 0` (`198/198`) |
| Verified | `npm run typecheck` و`npm run lint` | `exit 0` (صفر أخطاء) |
| Verified | `CI_TEST_LANE=unit npm run test` (يشمل `scene-dom*` و`result-text-guard` و`characterisation` و`cross-family-pixels` و`credits` و`library-graphics` و`pelvis-geometry-drift` و`theme`) | `196/196` ملفًا، `2910/2910` اختبارًا PASS |
| Verified | `CI_TEST_LANE=db` (`1/2` + إعادة ملفَّين بمهلة 30 ث + `2/2` بمهلة 30 ث) | `52/54` + `2/2` (`rad062-authoring-limits` و`rad085-template`: `7/7`) + `57/57` (`443/443`) PASS |
| Verified | `npm run health:source` و`npm run health:test` | `errors: []` (تكرار `2.51%`، `0` نسخ ≥30، `0` Knip، `0` طبقات)؛ `10/10` |
| Verified | تصدير بلا pilot: `build:pages` + `health:sizes` + `smoke.mjs` + `credits-audit.mjs` | `errors: []` (بما فيها الصور الـ5 ≤ `500 KiB`)؛ `smoke.mjs` `198/198`؛ `credits-audit` `892 / 76 axe` |
| Verified | تدقيق 404 واللقطات (داكن/فاتح × EN/AR × 390/1440) | `badAxe: []`، `noindex`، بلا بانر، أهداف لمس `44–46px`، `RAD Arabic`، تذييل مثبت بالأسفل |
| Verified | تصدير pilot اصطناعي: `phone-navigation`، `ui1-pages` (داكن/فاتح)، `appearance`، `rad-069b1-pages` (داكن/فاتح) | `274/18`، `136/36` ×2، `336/50`، `84/38` ×2 (`exit 0`، مخرجات في `/tmp/`) |
| Verified | بناء إنتاجي: `a11y-audit.mjs` | `48 ok/info`، **`0` violations**، **`0` touch-target warnings** |
| Verified | بناء إنتاجي: `simulator-layout-audit.mjs` | `1736 checks, 84 axe runs, 0 failed` |
| Verified | بناء إنتاجي: `rad-069b2a-themes-audit.mjs --set=main` | `210 checks, 60 axe audits`، `0` بكسل مختلف للنتيجة والمشاهد |
| Verified | بناء إنتاجي: `qa:exam-audit` (6 فحوص، داكن وفاتح) | `396/396` داكن + `396/396` فاتح (`0` فشل) |
| Verified | بناء إنتاجي: `result-marker-audit.mjs chest-pa-erect pelvis-ap-supine` | `60/60 placements (tol 1 cm)` (`exit 0`) |
| Verified | فحوص التوثيق (`docs:sync` مرتان، `docs:check`، `status:check`، `credits.test.ts` + `project-status.test.ts`، `git diff --check`) | `sync`: `2` ← `0 file(s)`؛ `docs:check`: `0 errors` و`0` تحذيرات جديدة (`17` سابقة)؛ `status:check` OK؛ `59/59`؛ `diff --check` نظيف |
| Not run (reason) | فحص الهاتف الحقيقي، بقية الفحوص الـ11 في `qa:exam-audit`، وبقية `result-marker-audit` (15 فحصًا)، و`forced-dark` | المالك يفحص الهاتف؛ عينة تمثيلية شملت `elbow-lateral`/`knee-lateral`؛ حد `forced-dark` مسجّل سابقًا |

## 7. البنود المفتوحة
- قبول المالك لـ`RAD-057` بعد فحص الهاتف الحقيقي (الحالة الآن `review` / `waiting_on: owner`).
- حد التغميق التلقائي للمتصفح (`--force-dark-mode`) للثيم الفاتح (`RAD-069B2A §5/§7`) لا حل له من جهة الصفحة.
- تبقى `RAD-059`/`RAD-060`/`RAD-105` (`Assess` مؤجل) و`O20`/`O91`/`RAD-073` و`RAD-023` و`RAD-063` وتجميد `S-SHOULDER-Y-6` وتأجيل `047b.4` قائمة.

## 8. قائمة المالك الموحدة لفحص الهاتف
1. راجع اللقطات المضغوطة الخمس في `docs/review/rad-057/` (الروابط في §3) وDraft PR (`054d921` للجزء A + التزام الجزء B).
2. أوقف وضع «تغميق صفحات الويب» في متصفح الهاتف لهذا الموقع قبل فحص الثيم الفاتح.
3. افحص على الهاتف (EN وAR، الثيمين الداكن والفاتح):
   - صفحة 404 (رابط غير موجود): شعار `RAD·LAB`، خط العربية، وضوح البطاقتين، لمس مريح لروابط العودة والاعتمادات، وتثبيت التذييل.
   - `Practice` (390px): سحب ولمس المنزلقات المدمجة (`Patient rotation` والتوسيط والتقنية)، وبقاء التخطيط بلا تمرير أفقي أو قصّ، وتطابق صورة النتيجة والمشاهد.
   - الصفحات `/credits` و`/terms` و`/training` و`/account` والمكتبة (`/xray` وبطاقتا `elbow-lateral`/`knee-lateral` وشارة «Coming soon» في الشريط الجانبي على سطح المكتب).
4. **موجّه الإغلاق بعد الفحص:** «أوافق على نتائج فحص الهاتف للجزء A والجزء B في `RAD-057`: أغلق `RAD-057` إلى `done` مع حفظ أدلة الدمج والفحص، وحدّث `HANDOFF`، ثم اعرض قرارات `RAD-023` التالية.»

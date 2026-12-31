# RAD-057 — إعادة التقاط 3 صور ذهبية (A) والتلميع البصري لـPractice (B / الخطوة 3)

## 1. الانحرافات والميزانية
- **الهدف:** إنجاز الجزء A (إعادة التقاط 3 صور ذهبية ما قبل `RAD-080` فقط بتفويض المالك) والجزء B (الخطوة 3: التلميع البصري لـPractice) في Draft PR واحد من أحدث `origin/main` بعد دمج `#279`.
- **الميزانية الفعلية (16 ملفًا من سقف 18):**
  - **الجزء A (`7a6e33d`، 4 ملفات):** `correct.png` و`marker-L-wrong-side.png` و`motion-none.png` وأسطرها الـ3 في `golden-image-checksums.json`.
  - **الجزء B (12 ملفًا):** منتجان (`src/app/globals.css` و`src/app/global-not-found.tsx`) + 5 لقطات مراجعة JPEG مضغوطة في `docs/review/` (`745 KiB` إجمالًا، كل ملف `101–206 KiB ≤ 500 KiB`) + 5 ملفات توثيق (هذا التقرير وفهرسه و`DECISIONS.md` و`project-status.md` و`HANDOFF.md`). لم يُحتَج لملفي منتج إضافيين.
- **انحرافات / حدود:** صفر تعديل خارج النطاق؛ صفر مساس بالطب أو الدرجات أو `messages/**` أو `library-graphics.json` أو `credits.ts` أو `supabase/**` أو `frontend-schema.json` أو `package*.json` أو اختبارات Vitest. في شريحة الاختبار المحلية للقاعدة `db 2/4` حدثت مهلات `initdb ETIMEDOUT` / `5000ms` على 3 ملفات Assess غير ملموسة (تفاصيل §6)؛ سيتحقق منها CI الكامل على الـDraft PR.

## 2. ما أُنجز وما استُبعد
- **أُنجز (A):** إعادة التقاط الصور الـ3 على `EN / desktop` من بناء إنتاجي لـ`origin/main`، وتحديث أسطرها الـ3 فقط، واجتياز `vitest src/features/qa/` (`452/452`) و`smoke.mjs` (`exit 0`، `82/82` مباشرًا + `198/198` في `run-matrix.mjs`).
- **أُنجز (B):** تدقيق بصري حي قبل/بعد (EN/AR × 390/1440 × داكن/فاتح)، رفع هدف لمس المنزلقات المدمجة على الهاتف إلى `24px` بلا تغيير DOM (`0` تحذيرات `a11y-audit`)، تلميع صفحة 404 الثنائية اللغة بأهداف `44–46px`، إصلاح قصّ شارة `Coming soon` بالسايدبار (`100%` و`200%`)، الفوتر اللاصق، فراغ بطاقة `/training` الشقيقة، وتباين حدود/بطاقات `/credits` و`/terms` و`/account`؛ والتحقق الحي من وضوح `elbow-lateral`/`knee-lateral` دون تعديل `library-graphics.json`.
- **استُبعد (بقي كما هو):** `Assess` مؤجل، وتجميد `S-SHOULDER-Y-6` سارٍ، و`RAD-077 B` و`RAD-023` و`RAD-063` و`O20`/`O91`/`RAD-073` مفتوحة كما هي، وفحص الهاتف الحقيقي متروك للمالك.

## 3. تفاصيل المهام (الجزء A والجزء B)

### الجزء A — الصور الذهبية الـ3 المفوَّضة فقط (`7a6e33d`)
| الملف | التغيير | الدليل |
|---|---|---|
| `scripts/qa/golden/images/correct.png` | `125910 → 125911` بايت | التقطت من `EN / desktop` (`64/64`) |
| `scripts/qa/golden/images/marker-L-wrong-side.png` | `125927 → 125927` بايت | التقطت من `EN / desktop` (`64/64`) |
| `scripts/qa/golden/images/motion-none.png` | `80180 → 80227` بايت | التقطت من `EN / desktop` (`64/64`) |
| `scripts/qa/characterisation/golden-image-checksums.json` | `3 insertions(+), 3 deletions(-)` فقط | الـ50 صورة الأخرى و`matrix.json` و`chest-pa-*.json` مطابقة بايتًا |

### الجزء B — التلميع البصري لـPractice (قبل → بعد)
| البند / الملف | قبل | بعد | الدليل البصري |
|---|---|---|---|
| منزلقات الهاتف المدمجة (`globals.css`) | `inputH=16px`؛ تحذير `Patient rotation 316×16` | `inputH=24px` (`max groupH=74px ≤ 84px`)؛ **0** تحذيرات `a11y` | [لقطة المنزلقات والأيقونات](../../../review/rad-057-phone-sliders-after.jpg) |
| صفحة 404 الثنائية اللغة (`global-not-found.tsx`) | أقسام مسطّحة، روابط `42px`/`24px`، فوتر مرتفع | بطاقات بشارة `404`، شعار القشرة، فوتر لاصق، روابط `44–46px`، **0** axe | [404 داكن](../../../review/rad-057-404-before-after-dark.jpg) · [404 فاتح](../../../review/rad-057-404-before-after-light.jpg) |
| الشريط الجانبي والفوتر اللاصق (`globals.css`) | قصّ `Coming soo` (`smallRight 263 > 248`)؛ فوتر بمنتصف الصفحة | عرض `16.75rem` وشارة ملتفة (`242 ≤ 268` عند 100%، `485 ≤ 536` عند 200%) وفوتر أسفل الشاشة | [القشرة و`/credits`](../../../review/rad-057-shell-credits-before-after.jpg) |
| حدود الفاتح و`/credits` و`/terms` و`/account` (`globals.css`) | `--color-line: #dce5ea` وبطاقات/تنبيهات مسطّحة وخط نظام خارج `.platform-page` | `#cdd9e1` بالفاتح، تنبيه `--notice-*`، ظلال `--card-shadow`، وحقول/أزرار `≥ 44px` دون تسرب خط `RAD` للمحاكي | [القشرة و`/credits`](../../../review/rad-057-shell-credits-before-after.jpg) |
| شبكة `/training` الموسَّعة (`globals.css`) | تمدّد البطاقة الشقيقة لفراغ أبيض/داكن فارغ | `align-items: start` وسطح `--color-panel` وظل `--card-shadow` | [شبكة `/training`](../../../review/rad-057-training-before-after.jpg) |
| وضوح `elbow-lateral` و`knee-lateral` | فحص بصري حي فقط (مقبولة في `RAD-069B2B` و`RAD-077 C1`) | مقروءة وواضحة على بطاقات الداكن والفاتح دون تعديل `library-graphics.json` | [لقطة المنزلقات والأيقونات](../../../review/rad-057-phone-sliders-after.jpg) |

## 4. المشتركات والتوسّع (S-STD-3)
- **التوحيد:** أُضيفت رموز `--card-shadow` و`--card-shadow-hover` و`--platform-soft` و`--platform-control` على `:root` و`:root[data-theme="dark"]` في `globals.css` مع قواعد CSS محصورة خارج `[data-workspace]` لحماية خط المحاكي وبصمات DOM حرفيًا (تطبيق درس `RAD-069B2A §1`).
- **الأسقف ومحفز الرفع:** (1) حد تغميق المتصفح التلقائي (`--force-dark-mode`) للثيم الفاتح وتفتّح حدود `1px` بالداكن (`RAD-069B2A §5/§7`) لا حل له من الصفحة دون تشويه الألوان؛ يُرفع عند تغيير سياسة المتصفح أو إقرار تصميم جديد. (2) فحوص المتصفح تبقى يدوية خارج CI؛ محفز الرفع: قرار المالك بضم فحص دخان متصفح إلى CI. (3) لقطات المراجعة مضغوطة (`745 KiB` من سقف `5 MB` و`101–206 KiB` من سقف `500 KiB` لكل صورة).

## 5. الطب والتقييم وسؤالا AGENTS
- لا تغيير في الطب أو الدرجات أو الفيزياء أو `messages/*.json` أو `credits.ts` أو `library-graphics.json` أو بصمات `scene-dom*` أو `result-text-guard` أو `characterisation` (عدا الأسطر الـ3 المفوَّضة في الجزء A). تطابق البكسلات **0 اختلاف** لصورة النتيجة والمشاهد بين الداكن والفاتح.
- **هل تغيّر الحكم؟** لا؛ بقيت قواعد الطب والتقييم وتجميد `S-SHOULDER-Y-6` وتأجيل `Assess` وإبقاء المتصفح خارج CI كما هي، واقتصر التنفيذ على تفويض المالك للصور الـ3 والخطوة 3 البصرية.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت كل الإحالات إلى `#279` و[تقرير 2b](RAD-057_QA_REPAIR_2B_2026-12-30.md) و[RAD-069B2A](../2026-10/RAD-069B2A_REPORT_2026-10-24.md) و[RAD-076](../../../DECISIONS.md#rad076-housekeeping-owner-2026-10-24) و[بقايا القبول](../../../OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog) دون حذف أو إعادة كتابة.

## 6. التحقق (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | الجزء A: `vitest src/features/qa/` + `smoke.mjs` | `15/15` (`452/452`)؛ `smoke.mjs` `exit 0` (`82/82` + `198/198`) |
| Verified | `typecheck` و`lint` (`eslint .`) | 0 أخطاء، 0 تحذيرات |
| Verified | `CI_TEST_LANE=unit npx vitest run` | `196/196` ملفًا (`2,910/2,910` اختبارًا) — يشمل `scene-dom*` و`result-text-guard` و`characterisation` و`cross-family-pixels` |
| Verified | `CI_TEST_LANE=db CI_DB_SHARD=1/4` | `19/19` ملفًا (`204/204` اختبارًا) |
| Verified | `health:source` و`health:test` و`health:sizes` | تكرار `2.51%` (0 نسخ ≥ 30، 0 Knip، 0 طبقات)؛ `10/10`؛ `errors: []` (كل الصفحات والصور الـ5) |
| Verified | تصدير بلا pilot: `smoke.mjs` و`credits-audit.mjs` | `82/82 + 198/198` (`exit 0`)؛ `892` فحصًا / `76` axe (`exit 0`) |
| Verified | تدقيق حي (404، سايدبار 100%/200%، فوتر، منزلقات، CTAs) | `74/74` فحصًا (`0` فشل)؛ روابط 404 `44–46px`؛ `inputH=24` و`max groupH=74` |
| Verified | تصدير pilot اصطناعي (6 سكربتات) | `phone-navigation` `274/18`؛ `ui1-pages` داكن/فاتح `136/36` لكل منهما؛ `appearance` `336/50`؛ `rad-069b1` داكن/فاتح `84/38` لكل منهما؛ `rad-069b2a --set=pilot` `32/8` |
| Verified | إنتاجي (`next start`): `a11y-audit.mjs` | `48 ok`، **0 violations**، **0 warnings** (زال تحذير `Patient rotation 316×16`) |
| Verified | إنتاجي: `simulator-layout-audit.mjs` و`result-marker-audit.mjs` | `1,736` فحصًا / `84` axe / `0 failed`؛ `60/60` (`tol 1 cm`) |
| Verified | إنتاجي: `qa:exam-audit` (6 فحوص شاملة `elbow-lateral`/`knee-lateral`) | داكن `396/396` (`0` فشل)؛ فاتح `396/396` (`0` فشل) |
| Verified | إنتاجي: `rad-069b2a-themes-audit.mjs --set=main` | `210` فحصًا / `60` axe؛ **0 بكسلات مختلفة** للنتيجة والمشاهد (`en/ar × 390/1440`) |
| Verified | التوثيق (`docs:sync` مرتان، `docs:check`، `status:check`، `credits/status` tests، `git diff --check`) | مزامنة idempotent وفحوص نظيفة (انظر نتائج التشغيل النهائي قبل الدفع) |
| Not run (reason) | `db` شريحة `2/4` (`27/30` نجحت؛ 3 ملفات Assess غير ملموسة أصابت مهلة `initdb ETIMEDOUT`/`5000ms` محليًا بلا فشل تأكيد) وشريحتا `3/4`–`4/4` | سقف قرص/مهلة PostgreSQL المضمن محليًا على اختبارات غير معدّلة؛ مصفوفة `db-vitest` في CI تشغّل الأربع شرائح تلقائيًا على الـDraft PR |
| Not run (reason) | فحص الهاتف الحقيقي، وسكربتات Assess الـ16 والـDB الحية الـ6 | خارج إمكانية/نطاق الجلسة المحلية؛ المالك يفحص الهاتف و`Assess` مؤجل |

- *ملاحظة:* في أول محاولة لـ`next start` بقي خادم قديم على المنفذ `3100` (`EADDRINUSE`) فأُوقف وشُغِّل خادم طازج `./node_modules/.bin/next start -p 3100` ومرت كل الفحوص الـ4 أعلاه بنجاح كامل.

## 7. البنود المفتوحة
- **`RAD-057`:** ينتظر فحص المالك على الهاتف (`review` / `waiting_on: owner`) لإغلاقه `done`.
- **حدود متصفح معروفة:** التغميق التلقائي للثيم الفاتح (`--force-dark-mode`) وتفتّح حدود `1px` بالداكن (`RAD-069B2A §5/§7`).
- **مهام قائمة دون تغيير:** `RAD-077 B`، `RAD-023`، `RAD-063`، `O20`/`O91`/`RAD-073`، `RAD-059`/`RAD-060`/`RAD-105`، وتجميد `S-SHOULDER-Y-6`.

## 8. قائمة فحص المالك الموحّدة على الهاتف وموجّه الإغلاق
1. **أوقف تغميق المتصفح التلقائي للموقع** قبل الفحص حتى ترى الثيمين الحقيقيين لا تعديل المتصفح.
2. افتح مسارًا غير موجود (`/no-such-page`): افحص بطاقتي EN/AR في الداكن والفاتح ووضوح الشعار والفوتر وسهولة الضغط على أزرار العودة والمصادر.
3. افتح المحاكي على الهاتف (EN/AR) وجرّب المنزلقات المدمجة (الدوران، التوسيط، التقنية): تأكد من سهولة السحب وعدم قصّ النص أو تمرير الصفحة.
4. تفحّص الرئيسية والمكتبة (`elbow-lateral` و`knee-lateral`) وصفحة الفحص و`/credits` و`/terms` و`/training` و`/account` في الثيمين: الحدود الفاتحة، الفوتر أسفل الشاشة، عدم تمدّد بطاقة `/training`، وتطابق صورة الأشعة والمشاهد بين الداكن والفاتح.
5. **موجّه جاهز للإغلاق بعد الفحص والدمج:** «بناءً على قبول المالك على الهاتف للـPR المدموج، أغلق `RAD-057` إلى `done` مع ربط دليل القبول والـPR المدموج في `project-status.md` و`HANDOFF.md` ضمن دفعة توثيق فقط.»

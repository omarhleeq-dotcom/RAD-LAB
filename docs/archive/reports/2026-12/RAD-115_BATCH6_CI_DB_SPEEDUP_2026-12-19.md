# تقرير RAD-115 — الدفعة 6: تسريع وظيفة `db` في GitHub Actions (2026-12-19)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** بعد دمج `#268` (`ad3f44d`) وتأكيد المالك اختبار `/practice` هاتفيًا وتثبيت المسودة حيًا من `/ar/owner`، أُغلقت `RAD-114` و`RAD-108` في الالتزام الأول (`a7ee7f1`)، ونُفّذت **Batch 6 (`RAD-115`)** في Draft PR مستقل وفق [القرار](../../../DECISIONS.md#cleanup-perf-batch6-owner-2026-12-19).
- **ميزانية الملفات (8 ملفات فقط، دون `src/**` أو `supabase/**` أو `scripts/**` أو `frontend-schema.json` أو `AGENTS.md` أو `CLAUDE.md`):**
  - 3 ملفات إعداد/CI: [vitest.config.mts](../../../../vitest.config.mts)، [.github/actions/db-prepare/action.yml](../../../../.github/actions/db-prepare/action.yml) (جديد)، [.github/workflows/ci.yml](../../../../.github/workflows/ci.yml).
  - 5 ملفات توثيق: `DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` (آلي عبر `docs:sync`).
- **ملاحظة محلية واقعية:** المستنسخ المحلي ضحل (`shallow = true`، `394` التزامًا)، فتعذّر تشغيل ملفات B التاريخية السبعة في `unit` محليًا لغياب الشجرة `05b548b...` (تعمل في CI عبر `fetch-depth: 0`).
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. تقسيم وظيفة `db` الأحادية إلى `db-rehearsals-backup` و`db-rehearsals-workers` و`db-vitest` (3 shards عبر `matrix: [1, 2, 3]` مع `fail-fast: false`) فوق إجراء مشترك [db-prepare](../../../../.github/actions/db-prepare/action.yml)، مع إبقاء وظيفة `db` مجمّعة مانعة تغذّي `check` دون تغيير اسمها أو عقدها.
  2. تخصيص مدخلات الإعداد لكل وظيفة: `age`/`postgresql-16` في `backup` فقط، `postgres:17.11-bookworm` في `backup` و`workers` فقط، وصورة `supabase/postgres:17.11.0.016` مع `setup-rad085-postgres.mjs` في الوظائف الثلاث (مع تخطّيها في `db-vitest` فقط لـPR التوثيق الخالص المثبت عدم قراءته برمجيًا).
  3. نقل `29` ملف اختبار Assess/review غير معتمد على DB إلى مسار `unit` في [vitest.config.mts](../../../../vitest.config.mts) (`16` منطقًا نقيًا + `5` واجهة jsdom في `assess` + `5` في `authoring-review` + `3` في `supervisor-review`)، مع إبقاء أي ملف جديد تحت تلك المجلدات افتراضيًا في `db`.
  4. توسيع فلتر مسارات PR مع إبقائه fail-closed: دفع `main` وأي خطأ/SHA ناقص/فرق فارغ يشغّل الكل؛ التوثيق المثبت عدم قراءته خارج `docs/**` و`scripts/docs/**` و`scripts/status/**` يتخطّى البروفات الثقيلة و`db-vitest`؛ ومسارات الواجهة خارج رسم العامل (`messages/*.json`، `src/components/`، `src/features/{platform,radiograph}/`، `src/i18n/`، `src/styles/`) تتخطّى البروفات الثلاث الثقيلة فقط وتستمر في تشغيل shards الـ`db-vitest` الثلاثة.
  5. قياس وتحليل أبطأ 5 ملفات في `db` دون إضعاف أي اختبار أو وضع `embedded`/`supabase17`.
- **المؤجل:** تحسين التوازي الداخلي أو قوالب DB داخل أبطأ 5 ملفات Vitest يؤجَّل إن لزم بعد قياس زمن CI الفعلي على Draft PR.

## 3. تفصيل المهام
- **`RAD-108` ← `done` (الالتزام الأول `a7ee7f1`):** دمج `#261` (`c1aa4fc`) وتطبيق `20261212000300` و`PILOT_SCHEMA_VERIFIED` ونجاح `Deploy Pages` (`48997125861`) وتأكيد المالك الحي من `/ar/owner` بتاريخ `2026-12-19`.
- **`RAD-114` ← `done` (الالتزام الأول `a7ee7f1`):** دمج `#268` (`ad3f44d`) بعد نجاح `CI` (`50423677897`) و`Deploy Pages` (`50423677946`) على `f65e906`، و`CI` (`50425448765`) و`Deploy Pages` (`50425448641`) على `main`، وتأكيد المالك فحص `/practice` هاتفيًا.
- **`RAD-115` ← `review / owner`:** اكتمل التنفيذ والتحقق المحلي (Commit `31f146a`)؛ بانتظار قياس CI الحي على Draft PR ومراجعة المالك.

## 4. التغييرات المشتركة وScale (S-STD-3)
- `.github/actions/db-prepare/action.yml` يوحّد إعداد Node/`npm ci`/مصنّف المسارات ويمنع الانحراف بين الوظائف المتوازية؛ **سقف/شرط الرفع:** تبقى قائمة `nonWorkerUi` محافظة ومربوطة برسم استيراد `server-worker*` الحالي؛ أي استيراد جديد منه لتلك المجلدات يتطلّب إزالته من القائمة فورًا.
- `vitest.config.mts` يوسّع `databaseGlobs` عبر `globSync` مع فحص `existsSync` لكل ملف معفى كي يفشل فورًا إن حُذف أو أُعيدت تسميته؛ **سقف/شرط الرفع:** عدد shards (`3`) ثابت حاليًا ويمكن رفعه إلى `4` إن أظهر القياس الحي أن shard 3/3 يتجاوز هدف `3–4` دقائق بسبب تكدّس الملفين الأبطأ.

## 5. التأثير الطبي والتصحيح والعقد
- **0 تعديل** في `src/**` أو `supabase/**` أو `scripts/**` أو المحتوى الطبي أو خوارزميات التصحيح أو الصور المجمّدة أو اختبارات `golden`/RLS/`visibilitychange`.
- **0 SQL / 0 تعديل في `frontend-schema.json`:** بصمة `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main` (`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

### أ. خط الأساس قبل Batch 6 (`main` في GitHub Actions)
| التشغيل | المرجع | `build` | `docs` | `unit` | `db` | `check` | ملاحظة داخل `db` |
|---|---|---:|---:|---:|---:|---:|---|
| `50425448765` | `ad3f44d` (`#268`) | `55s` | `23s` | `180s` | **`659s`** (~11.0 د) | `4s` | Vitest `db` = `365s`؛ البروفات/الإعداد = `~294s` |
| `50414545495` | `8030b6c` (`#267`) | `73s` | `25s` | `147s` | **`677s`** (~11.3 د) | `2s` | Vitest `140` ملفًا = `380.44s` (مجموع الملفات `1,051.5s`) |

### ب. تحليل أبطأ 5 ملفات `db` Vitest (من `50414545495`)
| الملف | الزمن | السبب الجذري (دون حذف حراس) |
|---|---:|---|
| `src/features/assess/rad062-supervisor-grading.test.ts` | `130.5s` | `embedded` + `supabase17`، استنساخ قالب PG17 لكل اختبار، وسقف `100` عملية وسباق إنهاء |
| `src/features/assess/manual-grading-m09.test.ts` | `109.7s` | `jsdom` مع M09 حقيقي (`embedded` + `supabase17`) وحلقة إعادة تشغيل `100` عملية |
| `src/features/assess/rad085-review-fixes.test.ts` | `63.3s` | شهود أقفال وانتهاء (`pg_sleep`) واستعادة ومحو وحدود معدّل في الوضعين |
| `src/features/assess/rad062-supervisor-locks.test.ts` | `63.1s` | سباقات الأقفال وحواجز COMMIT ومحو D3 في `embedded` + `supabase17` |
| `src/features/assess/rad059-alternate.test.ts` | `50.8s` | شهود مهلة المراحل وإلغاء المرحلة 5 وفصل العامل في `embedded` + `supabase17` |

### ج. قياس بعد Batch 6 (Draft PR — سيُحدَّث فور اكتمال التشغيل الحي)
- بانتظار رابط Draft PR وأول تشغيل `CI` حي لتسجيل الأزمنة الدقيقة لكل من `db-rehearsals-backup` و`db-rehearsals-workers` و`db-vitest (1..3)` و`db` و`unit` و`check`.

### د. قائمة التحقق
- **Verified:** تقسيم `vitest.config.mts`: `303 = 192 unit + 111 db` (`0` تكرار/فقد)، وshards: `37 + 37 + 37 = 111` (`0` تكرار).
- **Verified:** اجتياز جميع الملفات الـ`29` المنقولة تحت `CI_TEST_LANE=unit` (`223/223` اختبارًا في `13.42s`).
- **Verified:** `actionlint` (`exit=0`)، وتكافؤ `1:1` لجميع خطوات `run` الـ`23` في `db` الأصلية وبقاء `unit`/`docs`/`build`/`check` مطابقة تمامًا، ونجاح `11/11` حالة لاختبار فلتر المسارات (تشمل `push`، التوثيق غير المقروء، `PHONE_PACKET`، وثيقة يذكرها الكود، واجهة غير عاملة، ملفات حساسة، إعادة تسمية، SHA مفقود/غير موجود).
- **Verified:** `npm run typecheck`، `npm run lint` (`0` أخطاء/تحذيرات)، `npm run health:source` (`errors: []`، `knip.errors: []`، `layers: []`، `newClones: 0`)، `npm run health:test` (`9/9`).
- **Verified:** `git diff --stat origin/main -- src supabase scripts/pages/frontend-schema.json AGENTS.md CLAUDE.md` فارغ.
- **Verified:** `npm run docs:sync` مرتين (`0` تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`.
- **Not run (reason):** ملفات B التاريخية الـ`7` في تشغيل `unit` المحلي (`185/192` نجحت، `2880/2882` اختبارًا) لأن المستنسخ المحلي ضحل (`shallow = true`) ويفتقد `05b548b...` — ستُتحقَّق تلقائيًا في CI (`fetch-depth: 0`). وكذلك مسار `db` الكامل محليًا لغياب أدوات `age`/`pg_dump` وصور Docker محليًا — سيُقاس حيًا في Draft PR.
- **Inferred:** هبوط الزمن الجداري لمسار `db` من `~11.0–11.3 د` إلى `~3–4 د` بتوازي الوظائف وتقسيم Vitest إلى 3 shards.

## 7. البنود المفتوحة
- تشغيل Draft PR والتحقق من نجاح جميع الوظائف (`full_rehearsals=true` و`full_db_vitest=true`) وتسجيل قياس CI الفعلي في هذا التقرير و`project-status.md`.
- مراجعة المالك لمسودة Batch 6 بعد اكتمال القياس الحي (يبقى **Draft PR** دون دمج).

## 8. قائمة المالك ونص الجلسة التالية
1. راجع أزمنة CI الفعلية قبل/بعد في القسم 6 بعد تحديث هذا التقرير من تشغيل Draft PR، وتحقق من بقاء بوابة `check` و`db` مانعتَين.
2. بعد الدمج (إن وافقت)، أكّد إن كنت تريد متابعة تحسين توازن shards أو تقليص زمن أبطأ ملفين (`rad062-supervisor-grading` و`manual-grading-m09`).
3. **نص الجلسة التالية (بعد مراجعة ودمج Draft PR Batch 6):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-115` بأدلة الدمج و`CI` الفعلية قبل/بعد، ثم انتظر توجيه المالك للمهمة التالية (مثل `RAD-102`/`RAD-103` أو أي بند مفتوح في `status:summary -- --pending`).

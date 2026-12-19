# تقرير RAD-115 — الدفعة 6: تسريع وظيفة `db` في GitHub Actions (2026-12-19)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** بعد دمج `#268` (`ad3f44d`) وتأكيد المالك اختبار `/practice` هاتفيًا وتثبيت المسودة حيًا من `/ar/owner`، أُغلقت `RAD-114` و`RAD-108` في الالتزام الأول (`a7ee7f1`)، ونُفّذت **Batch 6 (`RAD-115`)** في Draft PR `#269` وفق [القرار](../../../DECISIONS.md#cleanup-perf-batch6-owner-2026-12-19).
- **ميزانية الملفات (8 ملفات فقط، دون `src/**` أو `supabase/**` أو `scripts/**` أو `frontend-schema.json` أو `AGENTS.md` أو `CLAUDE.md`):**
  - 3 ملفات إعداد/CI: [vitest.config.mts](../../../../vitest.config.mts)، [.github/actions/db-prepare/action.yml](../../../../.github/actions/db-prepare/action.yml) (جديد)، [.github/workflows/ci.yml](../../../../.github/workflows/ci.yml).
  - 5 ملفات توثيق: `DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` (آلي عبر `docs:sync`).
- **ملاحظات واقعية:**
  - المستنسخ المحلي ضحل (`shallow = true`، `394` التزامًا)، فتعذّر تشغيل ملفات B التاريخية السبعة في `unit` محليًا، ثم تحقَّقت جميعها (`192/192`) في CI (`fetch-depth: 0`).
  - ارتفعت دقائق المُشغّلات المجموعيّة لمسار `db` من `~11.0` د تسلسليًا إلى `~14.5` د متوازيًا (`868s` مجموعًا) مقابل توفير `~7.2` د من زمن الانتظار الجداري لكل تشغيل كامل.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. تقسيم وظيفة `db` الأحادية إلى `db-rehearsals-backup` و`db-rehearsals-workers` و`db-vitest` (3 shards عبر `matrix: [1, 2, 3]` مع `fail-fast: false`) فوق إجراء مشترك [db-prepare](../../../../.github/actions/db-prepare/action.yml)، مع إبقاء وظيفة `db` مجمّعة مانعة تغذّي `check` دون تغيير اسمها أو عقدها.
  2. تخصيص مدخلات الإعداد لكل وظيفة: `age`/`postgresql-16` في `backup` فقط، `postgres:17.11-bookworm` في `backup` و`workers` فقط، وصورة `supabase/postgres:17.11.0.016` مع `setup-rad085-postgres.mjs` في الوظائف الثلاث (مع تخطّيها في `db-vitest` فقط لـPR التوثيق الخالص المثبت عدم قراءته برمجيًا).
  3. نقل `29` ملف اختبار Assess/review غير معتمد على DB إلى مسار `unit` في [vitest.config.mts](../../../../vitest.config.mts) (`16` منطقًا نقيًا + `5` واجهة jsdom في `assess` + `5` في `authoring-review` + `3` في `supervisor-review`)، مع إبقاء أي ملف جديد تحت تلك المجلدات افتراضيًا في `db`.
  4. توسيع فلتر مسارات PR مع إبقائه fail-closed: دفع `main` وأي خطأ/SHA ناقص/فرق فارغ يشغّل الكل؛ التوثيق المثبت عدم قراءته خارج `docs/**` و`scripts/docs/**` و`scripts/status/**` يتخطّى البروفات الثقيلة و`db-vitest`؛ ومسارات الواجهة خارج رسم العامل (`messages/*.json`، `src/components/`، `src/features/{platform,radiograph}/`، `src/i18n/`، `src/styles/`) تتخطّى البروفات الثلاث الثقيلة فقط وتستمر في تشغيل shards الـ`db-vitest` الثلاثة.
  5. قياس وتحليل أبطأ 5 ملفات في `db` وقياس CI الحي قبل/بعد دون إضعاف أي اختبار أو وضع `embedded`/`supabase17`.
- **المؤجل:** تحسين توازن shards أو قوالب DB داخل أبطأ ملفين (`rad062-supervisor-grading` و`manual-grading-m09`) يُؤجَّل طالما ظل الزمن الجداري أقل من 4 دقائق.

## 3. تفصيل المهام
- **`RAD-108` ← `done` (الالتزام الأول `a7ee7f1`):** دمج `#261` (`c1aa4fc`) وتطبيق `20261212000300` و`PILOT_SCHEMA_VERIFIED` ونجاح `Deploy Pages` (`48997125861`) وتأكيد المالك الحي من `/ar/owner` بتاريخ `2026-12-19`.
- **`RAD-114` ← `done` (الالتزام الأول `a7ee7f1`):** دمج `#268` (`ad3f44d`) بعد نجاح `CI` (`50423677897`) و`Deploy Pages` (`50423677946`) على `f65e906`، و`CI` (`50425448765`) و`Deploy Pages` (`50425448641`) على `main`، وتأكيد المالك فحص `/practice` هاتفيًا.
- **`RAD-115` ← `review / owner`:** اكتمل التنفيذ والقياس الحي في Draft PR `#269` (`CI` `50495407109`، `Deploy Pages` `50495407063`)؛ بانتظار مراجعة المالك وقرار الدمج.

## 4. التغييرات المشتركة وScale (S-STD-3)
- `.github/actions/db-prepare/action.yml` يوحّد إعداد Node/`npm ci`/مصنّف المسارات ويمنع الانحراف بين الوظائف المتوازية؛ **سقف/شرط الرفع:** تبقى قائمة `nonWorkerUi` محافظة ومربوطة برسم استيراد `server-worker*` الحالي؛ أي استيراد جديد منه لتلك المجلدات يتطلّب إزالته من القائمة فورًا.
- `vitest.config.mts` يوسّع `databaseGlobs` عبر `globSync` مع فحص `existsSync` لكل ملف معفى كي يفشل فورًا إن حُذف أو أُعيدت تسميته؛ **سقف/شرط الرفع:** تفاوت shards (`106s`/`217s`/`188s`) بسبب تجزئة SHA-1 الافتراضية؛ إذا تجاوزت `db-vitest` أربع دقائق مستقبلًا يُرفع عدد shards إلى `4` أو يُضاف مُوزِّع متوازن بالأزمنة.

## 5. التأثير الطبي والتصحيح والعقد
- **0 تعديل** في `src/**` أو `supabase/**` أو `scripts/**` أو المحتوى الطبي أو خوارزميات التصحيح أو الصور المجمّدة أو اختبارات `golden`/RLS/`visibilitychange`.
- **0 SQL / 0 تعديل في `frontend-schema.json`:** بصمة `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main` (`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

### أ. مقارنة `CI` الفعلية قبل/بعد (`main` مقابل Draft PR `#269` — تشغيل كامل `full_rehearsals=true, full_db_vitest=true`)
| المقياس / الوظيفة | قبل `50425448765` (`ad3f44d`) | قبل `50414545495` (`8030b6c`) | بعد `50495407109` (`fe017d9`) | التغيير (مقابل `ad3f44d` / `8030b6c`) |
|---|---:|---:|---:|---|
| `db` التوازي الجداري (`backup`/`workers`/`vitest`) | `659s` | `677s` | **`217s`** | **`-67.1%` / `-67.9%`** |
| `db` شاملًا المجمّع `db` (`3s`) | `659s` | `677s` | **`227s`** | **`-65.6%` / `-66.5%`** |
| إجمالي جدار `CI` حتى نهاية `check` | `669s` (11m09s) | `685s` (11m25s) | **`250s` (4m10s)** | **`-62.6%` / `-63.5%`** |
| `unit` | `180s` | `147s` | `221s` (`192/192`، `157.45s` Vitest) | `+41s` لنقل `29` اختبارًا |
| `build` / `docs` / `check` | `55s` / `23s` / `4s` | `73s` / `25s` / `2s` | `65s` / `22s` / `5s` | مطابقة ضمن التباين الطبيعي |

### ب. تفصيل وظائف `db` المتوازية في التشغيل الحي (`50495407109`)
| الوظيفة | الحالة | الزمن الكلي | تفاصيل Vitest / المصنّف |
|---|---|---:|---|
| `db-rehearsals-backup` | `success` | `191s` (3m11s) | `full_rehearsals=true, full_db_vitest=true` |
| `db-rehearsals-workers` | `success` | `163s` (2m43s) | `full_rehearsals=true, full_db_vitest=true` |
| `db-vitest (1)` | `success` | `106s` (1m46s) | `37/37` passed (`69.39s`)، كلاهما `true` |
| `db-vitest (2)` | `success` | `217s` (3m37s) | `37/37` passed (`170.97s`)، كلاهما `true` |
| `db-vitest (3)` | `success` | `188s` (3m08s) | `37/37` passed (`140.13s`)، كلاهما `true` |
| `db` (المجمّع المانع) | `success` | `3s` | يتطلّب نجاح الثلاثة وجميع shards |

### ج. تحليل أبطأ 5 ملفات `db` Vitest (خط الأساس `50414545495`)
| الملف | الزمن | السبب الجذري (دون حذف حراس) |
|---|---:|---|
| `src/features/assess/rad062-supervisor-grading.test.ts` | `130.5s` | `embedded` + `supabase17`، استنساخ قالب PG17 لكل اختبار، وسقف `100` عملية وسباق إنهاء |
| `src/features/assess/manual-grading-m09.test.ts` | `109.7s` | `jsdom` مع M09 حقيقي (`embedded` + `supabase17`) وحلقة إعادة تشغيل `100` عملية |
| `src/features/assess/rad085-review-fixes.test.ts` | `63.3s` | شهود أقفال وانتهاء (`pg_sleep`) واستعادة ومحو وحدود معدّل في الوضعين |
| `src/features/assess/rad062-supervisor-locks.test.ts` | `63.1s` | سباقات الأقفال وحواجز COMMIT ومحو D3 في `embedded` + `supabase17` |
| `src/features/assess/rad059-alternate.test.ts` | `50.8s` | شهود مهلة المراحل وإلغاء المرحلة 5 وفصل العامل في `embedded` + `supabase17` |

### د. قائمة التحقق
- **Verified (حي على Draft PR `#269` — `fe017d9`):** نجاح `CI` (`50495407109`) بجميع وظائفه الـ`10` مع `full_rehearsals=true` و`full_db_vitest=true` ومجموع `303/303` ملف اختبار (`192 unit + 37 + 37 + 37 db`)، ونجاح `Deploy Pages` (`50495407063`).
- **Verified (محليًا):** تقسيم `vitest.config.mts` (`303 = 192 + 111`، `0` تكرار/فقد)، واجتياز `29/29` ملفًا منقولًا (`223/223` اختبارًا في `13.42s`) تحت `CI_TEST_LANE=unit`.
- **Verified (محليًا):** `actionlint` (`exit=0`)، تكافؤ `1:1` للخطوات الـ`23` في `db` الأصلية وبقاء `unit`/`docs`/`build`/`check` مطابقة، و`11/11` اختبارًا لفلتر المسارات.
- **Verified (محليًا):** `npm run typecheck`، `npm run lint` (`0` أخطاء/تحذيرات)، `npm run health:source` (`errors: []`، `knip.errors: []`، `layers: []`، `newClones: 0`)، `npm run health:test` (`9/9`)، وخلوّ `git diff --stat origin/main -- src supabase scripts/pages/frontend-schema.json AGENTS.md CLAUDE.md`.
- **Verified:** `npm run docs:sync` مرتين (`0` تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`.
- **Not run (reason):** ملفات B التاريخية الـ`7` ومسار `db` الكامل محليًا (المستنسخ ضحل ويفتقد `age`/`pg_dump`/صور Docker) — **تحقّق كلاهما حيًا في CI `50495407109`**. ومسار تخطّي PR التوثيق/الواجهة الخالص لم يُختبَر حيًا على PR آخر (مختبَر بوحدات `11/11` محليًا).
- **Inferred:** هبوط زمن PRs التوثيق والواجهة غير العاملة أكثر عند التخطّي الآمن مع بقاء دفع `main` كاملًا.

## 7. البنود المفتوحة
- مراجعة المالك لمسودة Draft PR `#269` ونتائج `CI` النهائية بعد توثيق القياس الحي، ثم قرار الدمج (تبقى **Draft** دون دمج).
- التحقق على أول PR توثيق خالص لاحق من مسار التخطّي السريع لـ`db-vitest` فعليًا على GitHub Actions.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع أزمنة CI الفعلية قبل/بعد في القسم 6 وتأكد من بقاء المجمّع `db` وبوابة `check` مانعتَين قبل الدمج من Draft PR `#269`.
2. إن رغبت لاحقًا بخفض الزمن أكثر من `~3.6` د، قرّر إن كنت تريد رفع shards إلى `4` أو موازنتها زمنيًا أو دراسة تحسين قوالب أبطأ ملفين.
3. **نص الجلسة التالية (بعد مراجعة ودمج Draft PR `#269`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-115` بأدلة الدمج و`CI` الفعلية قبل/بعد، ثم انتظر توجيه المالك للمهمة التالية (مثل `RAD-102`/`RAD-103` أو أي بند مفتوح في `status:summary -- --pending`).

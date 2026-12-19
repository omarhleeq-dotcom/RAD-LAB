# تقرير RAD-116 — الدفعات 7–9: النظام والسرعة والمرونة وCI (2026-12-19)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** تنفيذ ثلاث دفعات متتالية غير بصرية وغير رسمية (نظام/سرعة/أداء/مرونة/CI) على Draft PR `#270` (`perf/rad116-batches-7-8-9` من `50d3ab8` بعد الالتزام الأول `61968fd` لإغلاق `RAD-115`) وفق [القرار](../../../DECISIONS.md#cleanup-perf-batches7-8-9-owner-2026-12-19)، وبالتحقق الآلي من الكود والاختبارات والبناء وCI فقط.
- **ميزانية الملفات (22 ملف كود/CI/اختبار + 5 ملفات توثيق):**
  - **الدفعة 7 (`f839a33`، 3 ملفات):** `pipeline.ts`، `RadiographCanvas.tsx` (بلا تعديل JSX/CSS)، `pipeline-performance.test.ts` (جديد).
  - **الدفعة 8 (`6a5ed38`، 14 ملفًا):** `read-timeout.ts` (جديد)، `client.ts`، `profile-read.ts`، `training.ts`، `saved-results.ts`، `useAccount.ts`، `useSavedResults.ts`، `useOwnerData.ts`، `TrainingSummary.tsx`، `OwnerTraining.tsx`، `owner-dashboard-deferred.ts`، `SessionGate.tsx`، `scripts/pages/frontend-schema.json` (10 بصمات فقط)، `read-resilience.test.ts` (جديد).
  - **الدفعة 9 (`2012506`، 5 ملفات):** `scripts/pages/pilot-schema-gate.mjs`، `vitest.config.mts`، `.github/workflows/ci.yml`، `.github/actions/db-prepare/action.yml`، `src/features/qa/db-sharding.test.ts` (جديد).
  - **التوثيق (5 ملفات):** `DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، `docs/archive/reports/README.md` (آلي عبر `docs:sync`).
- **بلا مساس:** `0` تغييرات في `supabase/**` و`AGENTS.md` و`CLAUDE.md` و`scripts/qa/radiograph-pixel-witnesses.json` أو أي JSX/CSS/رسم/طب/تصحيح.
- **ملاحظات بيئة:** المستنسخ ضحل (تعذّر `p1-schema.test.ts` محليًا ونجح في CI بـ`fetch-depth: 0`)، ولا تتوافر `actionlint` أو حزمة Python `yaml` على الـVM فاستُخدم `bash -n` وفحص مسافات YAML بـNode.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **الدفعة 7 (`f839a33`):** تسريع `renderRadiograph` (تثبيت `SQRT3`، `boxBlurInto` بمسار صفوف مقسّم و`colSum` من `Float64Array`، تمويه غاوسي بمخزنين، حساب أعمدة X مسبقًا، `sampleRow`، دمج القناع في `Math.fround(fm * d) > 0.5`، إعادة استخدام `scratchB`/`scratchC` بكسلٍ كسول، مراحل لاحقة موضعية، تخطّي `meanOf` عند `!modified`) وحصر `lumaCache` في `Uint8Array` (1 B/px، سقف LRU = 4، إسقاط الوعود المرفوضة) ومسار `Uint32Array` في `fillGrayscaleRgba`.
- **الدفعة 8 (`6a5ed38`):** إضافة `read-timeout.ts` (`PILOT_READ_TIMEOUT_MS = 15_000`، `ReadTimeoutError` باسم `AbortError`، `withAbortSignal`، `withReadTimeout`)؛ مسح الوعد المرفوض في `client.ts` لإتاحة إعادة المحاولة؛ تصنيف `AbortError` كـ`"network"`؛ تمرير `signal` في `profile-read.ts` و`training.ts` و`saved-results.ts` (قبل/بعد كل صفحة ترقيم)؛ إلغاء/مهلة/استقرار مراجع (`useMemo`) في `useAccount.ts` و`SessionGate.tsx` و`useSavedResults.ts` و`useOwnerData.ts` و`TrainingSummary.tsx` و`OwnerTraining.tsx` و`owner-dashboard-deferred.ts` دون أي إعادة محاولة لطلبات الكتابة.
- **الدفعة 9 (`2012506`):** كاش AST محدود LRU (`MAX_AST_CACHE = 512`) في `pilot-schema-gate.mjs` بمفتاح `` `${filePath}\0${digest(text)}` ``؛ تجزئة `CI_DB_SHARD` متوازنة بـGreedy LPT إلى 4 shards (فشل مغلق لأي قيمة غير صالحة أو خارج مسار `db`)؛ ودمج التثبيتات/السحوبات الأربعة المستقلة في `.github/actions/db-prepare/action.yml` داخل خطوة bash متوازية تفشل مغلقًا مع طباعة سجلات الخطأ.
- **إغلاقات موثّقة:** إغلاق `RAD-093` (`#205`) و`RAD-094` (`#216`) و`RAD-106` (`#243`) بعد التحقق من الدمج وCI.
- **المؤجل:** بؤرة `hand-pa rotation/max` (`893.06 → 899.56 ms`) سببها حلقة `prepareLimbRow`/`warpColumnsShiftU` في `src/features/radiograph/limb-effects.ts` (خارج ميزانية الدفعة 7)؛ لم يُجرَ أي تدقيق بصري بناءً على توجيه المالك.

## 3. تفصيل المهام
- **`RAD-115` ← `done` (`61968fd`):** الالتزام الأول وفق D2 بأدلة دمج `#269` (`50d3ab8`) وCI `main` (`50497551126`).
- **`RAD-093` ← `done`:** `#205` (`b65a48e`، `2026-11-02`)، فحوص PR `6/6`، و`main` CI `41444814707` وDeploy Pages `41444814713`.
- **`RAD-094` ← `done`:** `#216` (`6532d47`، `2026-11-03` بعد `#213` `5fc5a9d`)، فحوص PR `6/6`، و`main` CI `41602739407` وDeploy Pages `41602739335`.
- **`RAD-106` ← `done`:** `#243` (`fccc1d2`، `2026-12-04`)، CI `5/5` في PR و`47319096658` على `main` (فشل Deploy Pages `47319096595` حينها بسبب `SCHEMA_OUTCOME: failure` قبل `#261`؛ أخضر حاليًا على `main` `50497551278`).
- **`RAD-116` ← `review / owner`:** الدفعات 7–9 على Draft PR `#270`؛ بانتظار CI الحي للدفعة 9 ومراجعة المالك.

## 4. التغييرات المشتركة وScale (S-STD-3)
- `src/features/pilot/read-timeout.ts`: وحدة نقية مشتركة (0 شبكة/DB)؛ سقف مهلة القراءة `15_000 ms` عبر ثابت مهيّأ واحد، ويُرفع/يُخصص إذا ظهرت استعلامات مشروعة أبطأ.
- `RadiographCanvas.tsx` (`MAX_LUMA_CACHE_ENTRIES = 4`): سقف LRU يحمي ذاكرة الهاتف من النمو غير المحدود؛ يُرفع فقط بقياس ذاكرة فعلي إن لزم تبديل أكثر من 4 فحوص متزامنة.
- `pilot-schema-gate.mjs` (`MAX_AST_CACHE = 512`): كاش مرتبط بمسار الملف وSHA-256 للمحتوى؛ أي تعديل بايت واحد يُبطله فورًا.
- `vitest.config.mts` (أوزان LPT + `CI_DB_SHARD=i/4`): أوزان مبنية على قياسات `50414545495` وافتراضي `2` لكل ملف جديد؛ إذا تجاوزت `db-vitest` أربع دقائق تُحدّث الأوزان أو يُرفع عدد shards.
- `.github/actions/db-prepare/action.yml`: التوازي يحفظ شرط فشل الكل إن فشل أي مسار فرعي ويطبع السجل المؤقت كاملًا.

## 5. التأثير الطبي والتصحيح والعقد
- **0 تغيير طبي أو تصحيحي أو بصري:** `18/18` بصمات SHA-256 لمخرجات `renderRadiograph` متطابقة بتًا ببت، و`scripts/qa/radiograph-pixel-witnesses.json` لم يتغيّر.
- **0 SQL / بصمة المخطط مطابقة:** `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main` (`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`).
- حُدّثت **10 بصمات `browserBoundaries` فقط** في `scripts/pages/frontend-schema.json` (مطابقة للدفعة 8).
- بقيت حراس `visibilitychange` وRLS/النسخ الاحتياطي/العمال وعقد `db`/`check` بلا إضعاف وبلا إعادة محاولة لعمليات الكتابة.

## 6. التحقق والجودة (QA) ومقارنة قبل/بعد

### أ. الدفعة 7 — `renderRadiograph` (وسيط ms، `18/18` بصمات SHA-256 متطابقة)
| الفحص | `baseline` | `rotation/max` | `blur+pen+noise` |
|---|---:|---:|---:|
| `chest-pa-erect` | `72.87 → 53.06` (`-27.2%`) | `212.94 → 53.08` (`-75.1%`) | `400.3 → 317.73` (`-20.6%`) |
| `chest-lateral-erect` | `69.81 → 49.56` (`-29.0%`) | `138.68 → 74.38` (`-46.4%`) | `387.14 → 300.05` (`-22.5%`) |
| `hand-pa` | `141.74 → 112.43` (`-20.7%`) | `893.06 → 899.56` (`+0.7%`) | `816.23 → 508.77` (`-37.7%`) |
| `hand-lateral` | `43.96 → 30.82` (`-29.9%`) | `172.43 → 167.52` (`-2.8%`) | `167.53 → 133.92` (`-20.1%`) |
| `foot-ap` | `190.53 → 118.11` (`-38.0%`) | `262.38 → 209.58` (`-20.1%`) | `743.87 → 490.06` (`-34.1%`) |
| `pelvis-ap-supine` | `229.44 → 149.87` (`-34.7%`) | `853.96 → 746.6` (`-12.6%`) | `1033.66 → 768.13` (`-25.7%`) |

- `cross-family-pixels.test.ts`: **`237,880 ms → 154,933 ms` (`-34.9%`)**.
- **الذاكرة (مُستنتَجة حسابيًا من الشيفرة — Inferred):** `lumaCache` من `Float32Array` (4 B/px غير محدود) إلى `Uint8Array` (1 B/px، `-75%` وسقف 4)؛ وتخصيصات `Float32Array` في `renderRadiograph` عند 1.8M px: الضغط `~151.2 → ~43.2 MB` (`-71%`)، الأساس `28.8 → 21.6 MB` (`-25%`).

### ب. الدفعة 9 — كاش AST وتوازن shards وأحجام الحزم (`health:sizes`)
- `pilot-schema-gate.mjs`: بارد `1308.4 → 1239.5 ms`، **دافئ `612.2 → 188.6 ms` (`-69.2%`)** (`reachable: 348`, `boundaries: 48`).
- توازن `CI_DB_SHARD` (111 ملف DB): `1/4: 19 (est=167)`، `2/4: 30 (est=168)`، `3/4: 34 (est=167)`، `4/4: 28 (est=166)`.
- أحجام gzip مقابل الدفعة 5 (`RAD-114`): `practice.html` `255,272 → 255,907` (`+635 B`)، `ar/en.html` `243,247 → 243,946` (`+699 B`)، `owner.html` `271,471 → 272,259` (`+788 B`)، `assess.html` `258,074 → 258,707` (`+633 B`)؛ كلها ضمن الحدود (`errors: []`, `newImages: []`).

### ج. أزمنة CI الحية (GitHub Actions — ثوانٍ)
| التشغيل | الإجمالي | `unit` | `build` | `docs` | `db-vitest` | `backup` / `workers` | `db` / `check` |
|---|---:|---:|---:|---:|---|---:|---|
| `main` `50497551126` (`50d3ab8`) | `215s` | `185s` | `68s` | `18s` | `110s` / `180s` / `145s` | `193s` / `167s` | `2s` / `3s` |
| الدفعة 7 `50501298917` (`f839a33`) | `215s` | **`130s`** | `79s` | `20s` | `107s` / `159s` / `195s` | `133s` / `183s` | `2s` / `2s` |
| الدفعة 8 `50501900583` (`6a5ed38`) | `237s` | `199s` | `74s` | `18s` | `144s` / `205s` / `150s` | `180s` / `183s` | `3s` / `3s` |

### د. حالة كل فحص
- **Verified:**
  - الدفعة 7: `18/18` بصمات متطابقة، `15/15` ملفات radiograph (`287/287`)، `typecheck`/`lint`/`health:source`/`health:test (9/9)`، CI `50501298917` (`10/10`) وDeploy Pages `50501298916` (`86s`).
  - الدفعة 8: `13/13` ملفات pilot/schema + `read-resilience.test.ts` (`5/5`)، `typecheck`/`lint` (0 أخطاء و0 تحذيرات)، `health:source`/`health:test (9/9)`، `MARKER MATCH: OK`، CI `50501900583` (`10/10`) وDeploy Pages `50501900581` (`72s`).
  - الدفعة 9 محليًا: `db-sharding.test.ts` (`3/3`)، `schema-gate.test.ts` (`4/4`)، `frontend-schema.test.ts` (`20/20`)، `bash -n` (46 سطرًا)، فحص YAML بلا tabs، `typecheck`/`lint`/`health:source` (`newClones: 0`, `knip.errors: []`, `layers: []`)/`health:test (9/9)`/`build`/`build:pages`/`health:sizes`، `MARKER MATCH: OK`.
  - الإغلاقات: `#205` (`b65a48e`، `6/6`)، `#216` (`6532d47`، `6/6`)، `#243` (`fccc1d2`، `5/5`).
- **Inferred:** وفر ذاكرة `lumaCache` و`Float32Array` أعلاه محسوب من البنية وليس من heap profiler؛ تباين `unit` (`185→130→199s`) يعكس تباين المشغّلات مع تفوّق محلي مؤكد (`-34.9%`).
- **Not run (reason):**
  - تدقيقات المتصفح/EN/AR/axe/لقطات الشاشة: لم تُشغّل بناءً على توجيه المالك (لا تغيير واجهة أو رسم).
  - `actionlint` وفحص `PyYAML`: غير مثبتين على الـVM.
  - `p1-schema.test.ts` محليًا: مستنسخ ضحل (مُتحقّق في CI `50501298917` و`50501900583`).
  - CI الحي للدفعة 9 + التوثيق: يُطلق عند دفع الالتزام الأخير ويُقرأ وضعه مرة واحدة دون ترصّد.

## 7. البنود المفتوحة
- انتظار نتيجة CI الحي للدفعة 9 + التوثيق على Draft PR `#270` ومراجعة المالك وقراره بالدمج.
- متابعة اختيارية لاحقة: تحسين `prepareLimbRow`/`warpColumnsShiftU` في `src/features/radiograph/limb-effects.ts` لتقليص `hand-pa rotation/max` (`~900 ms`).
- تبقى مهام الهاتف والمراجعة الأخرى كما هي في `npm run status:summary -- --pending`.

## 8. قائمة المالك وموجز الجلسة التالية
- **لا يُطلب منك فحص واجهة أو هاتف.** المطلوب فقط:
  1. مراجعة نتائج CI الحية على Draft PR `#270` (`https://github.com/omarhleeq-dotcom/RAD-LAB/pull/270`).
  2. إن رغبت: الموافقة على تحويل `#270` إلى Ready ودمجه على `main`، أو طلب دفعة لاحقة (مثل `limb-effects.ts`).
- **موجه الجلسة التالية:**
  > بعد دمج #270، أغلِق RAD-116 بأدلة الدمج وCI الحية للدفعة 9 (خصوصًا زمن db-vitest الأربعة وdb-prepare المتوازي مقارنةً بـmain 50497551126)، ثم انتظر توجيه المالك للمهمة التالية.

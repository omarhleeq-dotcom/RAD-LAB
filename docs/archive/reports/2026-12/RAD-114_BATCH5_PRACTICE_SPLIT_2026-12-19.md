# تقرير RAD-114 — الدفعة 5: تقسيم صفحة المحاكي `/practice` (2026-12-19)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** بعد دمج `#267` (`8030b6c`)، تنفيذ **Batch 5 (`RAD-114`)** في Draft PR مستقل لتقليل حمولة `/practice` الأولية، مع تسجيل خطة **Batch 6 (`RAD-115`)** في `DECISIONS.md` و`project-status.md` دون تنفيذها ودون تعديل `AGENTS.md` (المحدَّد بـ`38/40` سطرًا) ([القرار](../../../DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19)).
- **ميزانية الملفات الدقيقة (31 ملفًا، دون `CLAUDE.md` أو `AGENTS.md` أو `frontend-schema.json` أو SQL):** 26 ملف كود واختبار (17 معدّلًا + 9 جديدة) + 5 ملفات توثيق (`DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` عبر `docs:sync`).
- **ملاحظتان واقعيتان:**
  1. دمج `main` الأخير تضمّن تحديث Dependabot (`next 16.5.1`، `next-intl 4.17.1`، `pglite 0.6.3`، `knip 6.55.0`)، ما سبّب زيادة طفيفة `+825..+971` B `gz` في الصفحات غير المعدّلة؛ لذلك نُسب الهبوط الكبير في `/practice` إلى التقسيم مع إظهار الأرقام الكاملة بصدق.
  2. أُصلحت محاكاة الوحدات العائلية الخمس في الاختبار الجديد [batch5-practice-split.test](../../../../src/features/platform/batch5-practice-split.test.ts) عبر `importOriginal` كي تحتفظ `DETECTOR_FIGURES` و`scenes.tsx` بتصديراتهما الحقيقية؛ كما أُزيلت 4 إعادات تصدير غير مستخدمة من [scene-layouts](../../../../src/features/positioning/scene-layouts.tsx) استجابةً لـKnip.
- **ملاحظة `RAD-108`:** بقيت مفتوحة (`review / owner`) لعدم ورود تأكيد المالك لاختبار زر تثبيت المسودة حيًا من `/ar/owner`.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. تمرير حالات الفحص الواحد مركّبةً من الخادوم في [practice/page](../../../../src/app/[locale]/[modality]/[exam]/practice/page.tsx) إلى [PracticeEntry](../../../../src/features/platform/PracticeEntry.tsx) دون استيراد `resolve`/`library` في العميل.
  2. إضافة `sceneId` إلى [meta](../../../../src/data/exams/meta.ts) (والتحقق منه في [meta.test](../../../../src/data/exams/meta.test.ts)) كي تستنتجه [scenes](../../../../src/features/positioning/scenes.tsx) من البيانات الخفيفة لا من `EXAMS`.
  3. تحويل `loadCase` في [simulation-store](../../../../src/stores/simulation-store.ts) لقبول `RadCase | string` مع حارس `loadSeq` وتحميل ديناميكي احتياطي لـ`@/data/cases` حفاظًا على سكربتات QA القديمة، وتحديث [simulation-store.test](../../../../src/stores/simulation-store.test.ts).
  4. فصل الأنواع والمشاهد المشتركة في [detector-figure-shared](../../../../src/features/positioning/detector-figure-shared.tsx) و[scene-layout-types](../../../../src/features/positioning/scene-layout-types.ts) وتحديث [fit-view](../../../../src/features/positioning/fit-view.ts) و[DetectorWorkspace](../../../../src/features/positioning/DetectorWorkspace.tsx) (`projectionFigures`) و[PositioningView](../../../../src/features/positioning/PositioningView.tsx).
  5. تقسيم الأشكال والمخططات إلى 5 عائلات ([family-chest](../../../../src/features/positioning/family-chest.tsx)، [family-wrist](../../../../src/features/positioning/family-wrist.tsx)، [family-hand](../../../../src/features/positioning/family-hand.tsx)، [family-elbow](../../../../src/features/positioning/family-elbow.tsx)، [family-lower-limb](../../../../src/features/positioning/family-lower-limb.tsx)) + تضمين تخطيطَي [PelvisScene](../../../../src/features/positioning/PelvisScene.tsx) و[ShoulderScene](../../../../src/features/positioning/ShoulderScene.tsx)، وإبقاء [detector-figures](../../../../src/features/positioning/detector-figures.tsx) و[scene-layouts](../../../../src/features/positioning/scene-layouts.tsx) واجهتَين متوافقتَين.
  6. التحميل الكسول للوحدات العائلية عبر [LazyPositioningScene](../../../../src/features/positioning/LazyPositioningScene.tsx) في [PhoneWorkspace](../../../../src/features/simulation/PhoneWorkspace.tsx) و[SimulationWorkspace](../../../../src/features/simulation/SimulationWorkspace.tsx) مع تحميل كسول لـ`ResultPanel` وتحديث [locale-state.test](../../../../src/features/simulation/locale-state.test.ts) وإضافة [batch5-practice-split.test](../../../../src/features/platform/batch5-practice-split.test.ts).
- **المؤجل:** **Batch 6 (`RAD-115`)** مسجّلة خطةً فقط دون تنفيذ؛ و`RAD-108` والمهام المعلّقة الأخرى لم تُمسّ.

## 3. تفصيل المهام
- **`RAD-113` و`RAD-096` ← `done` (الالتزام الأول `8e782f1`):** دُمج `#267` (`8030b6c`) بعد نجاح `CI` (`50413318464`) و`Deploy Pages` (`50413318456`) على `5f2eb38`، و`CI` (`50414545495`) و`Deploy Pages` (`50414545502`) على `main`.
- **`RAD-108` ← `review / owner`:** بقيت مفتوحة لعدم ورود تأكيد اختبار زر تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-114` ← `review / owner`:** اكتمل التقسيم والتحقق المحلي في Draft PR مستقل بانتظار مراجعة المالك وفحص الهاتف/الشبكة البطيئة.
- **`RAD-115` ← `planned / owner`:** خطة تسريع وظيفة `db` في CI موثَّقة في [DECISIONS](../../../DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19) للتنفيذ في Draft PR مستقل لاحقًا.

## 4. التغييرات المشتركة وScale (S-STD-3)
- `EXAM_META.sceneId` أضاف حقلًا بياناتيًا خفيفًا قابلًا للتوسيع لكل فحص دون استيراد `EXAMS`؛ و`projectionFigures` على `DetectorFigure` يربط إسقاطات الأطراف داخل وحدة عائلتها فقط.
- `loadCase(RadCase | string)` يحافظ على التزامن عند تمرير `RadCase` ويؤمّن مسار `string` القديم عبر `loadSeq` واستيراد ديناميكي؛ **سقف/شرط الرفع:** تبقى `import("@/data/cases")` الاحتياطية حتى تُحوَّل سكربتات QA الأربعة القديمة (`rad-078`/`rad-079`/`rad-081`/`rad085`) لتمرير `RadCase`.
- `LazyPositioningScene` يعزل تحميل العائلة النشطة عبر `switch (id)` شامل؛ **سقف/شرط الرفع:** تجمع [family-lower-limb](../../../../src/features/positioning/family-lower-limb.tsx) الركبة والقدم والكاحل (`32,181` B `gz`، وتتقاسم `30rk4__eg83tc.js` = `10,532` B `gz` مع `ResultPanel`) ويمكن فصلها إلى 3 وحدات إن أضاف فحص جديد حجمًا ملحوظًا.

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التصحيح أو صور الأشعة المجمّدة أو اختبارات `golden`/التوصيف/البكسلات أو حراس `visibilitychange`.
- **0 SQL / 0 تعديل في [frontend-schema](../../../../scripts/pages/frontend-schema.json):** `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main` (`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

### أ. حزم JS+CSS الأولية (`health:sizes`، gzip level 9)
| الصفحة | قبل (`main`) | بعد (`Batch 5`) | الفرق |
|---|---:|---:|---:|
| جميع صفحات `practice.html` (34 EN/AR) | `407,492` | **`255,259`** | **`-152,233` (`-37.4%`)** |
| `ar.html` / `en.html` | `242,335` | `243,247` | `+912` (تحديث Dependabot) |
| `training.html` | `243,928` | `244,839` | `+911` |
| `owner.html` | `270,533` | `271,504` | `+971` |
| `assess.html` | `257,168` | `258,114` | `+946` |
| `xray.html` | `252,442` | `253,267` | `+825` |
| `account.html` | `239,312` | `240,187` | `+875` |

### ب. HTML / RSC `.txt` وصافي الفتح الأول (`out/ar/xray/*/practice.{html,txt}`، B `gz`)
| الفحص | HTML قبل←بعد | RSC `.txt` قبل←بعد | حزمة العائلة الكسولة | صافي الفتح الأول قبل←بعد (قبل التعريض) |
|---|---:|---:|---:|---:|
| `chest-pa-erect` | `24,288`←`40,696` (`+16,408`) | `21,850`←`38,053` | `19,804` | `431,780`←**`315,759`** (`-26.9%`) |
| `hand-pa` | `25,393`←`38,440` (`+13,047`) | `22,964`←`35,887` | `24,226` | `432,885`←**`317,925`** (`-26.6%`) |
| `foot-ap` | `25,445`←`39,144` (`+13,699`) | `23,015`←`36,539` | `32,181` | `432,937`←**`326,584`** (`-24.6%`) |
| `pelvis-ap-supine` | `25,102`←`35,681` (`+10,579`) | `22,644`←`32,989` | `13,542` | `432,594`←**`304,482`** (`-29.6%`) |
| `shoulder-grashey-erect` | `25,360`←`36,026` (`+10,666`) | `22,892`←`33,352` | `17,842` | `432,852`←**`309,127`** (`-28.6%`) |

### ج. الحزم الكسولة عند الطلب (القشرة المشتركة للمشاهد `373kqjertsu2d.js` = `9,825` B `gz`)
| الوحدة الكسولة | عدد الحزم | الحجم الخام | `gz` | ملاحظة |
|---|---:|---:|---:|---|
| `PelvisScene` | `2` | `38,595` | `13,542` | تشمل القشرة |
| `ElbowFamilyScene` | `2` | `44,443` | `15,459` | تشمل القشرة |
| `ShoulderScene` | `2` | `49,113` | `17,842` | تشمل القشرة |
| `ChestFamilyScene` | `3` | `62,047` | `19,804` | تشمل القشرة |
| `WristFamilyScene` | `3` | `56,801` | `20,284` | تشمل القشرة |
| `HandFamilyScene` | `3` | `65,787` | `24,226` | تشمل القشرة |
| `LowerLimbFamilyScene` | `4` | `93,550` | `32,181` | تشارك `30rk4__eg83tc.js` (`10,532`) مع `ResultPanel` |
| `ResultPanel` (بعد التعريض) | `3` | `95,218` | `32,761` | `22,229` إضافية فقط بعد `LowerLimb` |

- حزمة كل الفحوص القديمة `10v0h7zeevj0b.js` (`354,695` B خام / `78,225` B `gz`) **غير مرتبطة** بأي `practice.html`. لصدر `PA` مع `ResultPanel` بعد التعريض: `348,520` B `gz` (ما زال `-83,260` / `-19.3%` أقل من السابق).
- **Verified:** `npm run lint` (`0` أخطاء وتحذيرات) و`eslint` بعد آخر تعديلَين؛ `npm run typecheck` و`tsc --noEmit`.
- **Verified:** `npm run health:source` (`errors: []`، `knip.errors: []`، `knip.reviewed: 10`، `layers: []`، `64` clone، `2.625%`، `newClones: 0`)؛ `npm run health:test` (`9/9`).
- **Verified:** `CI_TEST_LANE=unit npm test` (`162/162` ملفًا قائمًا، `2662/2662` اختبارًا بما فيها `cross-family-pixels` و`characterisation`) + إعادة تشغيل `batch5-practice-split.test.ts` بعد إصلاح `importOriginal` (`6/6`) = **`163/163` ملفًا / `2668/2668` اختبارًا**.
- **Verified:** `npm run build && npm run build:pages && npm run health:sizes` (`errors: []`، `newImages: []`)؛ `git diff --stat scripts/pages/frontend-schema.json` فارغ؛ `pilot-schema-gate` مطابق لـ`main`.
- **Verified:** `npm run docs:sync` مرتين (`0` تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`، `project-status.test.ts`، واختبارات Node للوثائق والحالة.
- **Inferred:** تحسّن زمن الفتح الأول لـ`/practice` على شبكات 3G نتيجة إزالة `152.2 KB gz` من الحزمة الأولية الحاجبة وتأجيل `ResultPanel` والمشاهد الستة الأخرى.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440` وشبكة 3G) لعدم توفّر حزمة `playwright` أو `/opt/pw-browsers` محليًا؛ ومسار `CI_TEST_LANE=db` محليًا لغياب PostgreSQL/`age-keygen` (سيعمل في CI تلقائيًا عند فتح الـDraft PR).

## 7. البنود المفتوحة
- لم يؤكد المالك بعد اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- مراجعة ودمج مسودة `RAD-114` بعد نجاح CI والتحقق على الهاتف/الشبكة الحقيقية.
- **Batch 6 (`RAD-115`)** مخطَّطة وموثَّقة لتسريع وظيفة `db` في CI ضمن Draft PR مستقل بعد الدمج.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع مسودة `RAD-114` ونتائج قبل/بعد وCI، وجرّب فتح `/practice` (AR/EN) والتعريض على هاتفك.
2. أكّد عند فتح `/ar/owner` ← Assess نجاح زر **تثبيت المسودة** حيًا لإغلاق `RAD-108`.
3. **نص الجلسة التالية (بعد دمج `RAD-114`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-114` (و`RAD-108` إن أكّد المالك الاختبار الحي) بأدلة الدمج و`CI`، ثم نفّذ **Batch 6 (`RAD-115`)** لتسريع وظيفة `db` في GitHub Actions وفق `docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19` في Draft PR مستقل دون حذف حراس الأمان أو RLS أو بوابة `check` ومع قياس زمن CI قبل/بعد.

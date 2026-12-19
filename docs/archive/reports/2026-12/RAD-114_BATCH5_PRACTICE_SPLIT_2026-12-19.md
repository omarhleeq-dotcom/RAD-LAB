# تقرير RAD-114 — الدفعة 5: تقسيم صفحة المحاكي `/practice` (2026-12-19)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** بعد دمج `#267` (`8030b6c`)، تنفيذ **Batch 5 (`RAD-114`)** في Draft PR مستقل لتقليل حمولة `/practice` الأولية، مع تسجيل خطة **Batch 6 (`RAD-115`)** في `DECISIONS.md` و`project-status.md` دون تنفيذها ودون تعديل `AGENTS.md` (المحدَّد بـ`38/40` سطرًا) ([القرار](../../../DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19)).
- **ميزانية الملفات المعدّلة بعد إصلاح CI (36 ملفًا، دون `CLAUDE.md` أو `AGENTS.md` أو `frontend-schema.json` أو SQL):** 31 ملف كود واختبار (17 معدّلًا + 14 جديدة تشمل وحدات الأشكال النقية الخمس `figures-*.tsx`) + 5 ملفات توثيق (`DECISIONS.md`، `project-status.md`، `HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` عبر `docs:sync`).
- **ملاحظات واقعية:**
  1. دمج `main` الأخير تضمّن تحديث Dependabot (`next 16.5.1`، `next-intl 4.17.1`، `pglite 0.6.3`، `knip 6.55.0`)، ما سبّب زيادة `+825..+971` B `gz` في الصفحات غير المعدّلة؛ لذلك عُرضت الأرقام الكاملة بصدق.
  2. أُصلحت محاكاة الوحدات العائلية الخمس في [batch5-practice-split.test](../../../../src/features/platform/batch5-practice-split.test.ts) عبر `importOriginal`، وأُزيلت 4 إعادات تصدير غير مستخدمة من [scene-layouts](../../../../src/features/positioning/scene-layouts.tsx) استجابةً لـKnip.
  3. **إصلاح فشل CI (`50419149586` — مهمة `db`):** نجحت `build` و`deploy` و`docs` و`unit` و`139/140` ملفًا (`1159/1160` اختبارًا) في `db`، وفشل اختبار حارس التبعية في [scene.test](../../../../src/features/authoring-review/scene.test.ts) (السطر 20) لأن `StudentPreview` ← `PracticalScene` ← [detector-figures](../../../../src/features/positioning/detector-figures.tsx) سحب `PositioningView` و`*SideView` عبر `family-*.tsx` فدخلت 3 وحدات محظورة (`centering.ts`، `hand-geometry.ts`، `lower-limb-geometry.ts`). حُلّ بفصل الأشكال النقية في 5 وحدات `figures-*.tsx` (مطابقةً لنمط `PelvisFigure`/`ShoulderFigure`) وربط `detector-figures.tsx` بها.
- **ملاحظة `RAD-108`:** بقيت مفتوحة (`review / owner`) لعدم ورود تأكيد المالك لاختبار زر تثبيت المسودة حيًا من `/ar/owner`.
- **سؤالَا `AGENTS.md`:** لم يتغيّر حكم أي قاعدة (**لا**)، وبقي رابط الدليل الأصلي لكل قرار (**نعم**).

## 2. المنجز والمؤجل
- **المنجز:**
  1. تمرير حالات الفحص الواحد مركّبةً من الخادوم في [practice/page](../../../../src/app/[locale]/[modality]/[exam]/practice/page.tsx) إلى [PracticeEntry](../../../../src/features/platform/PracticeEntry.tsx) دون استيراد `resolve`/`library` في العميل.
  2. إضافة `sceneId` إلى [meta](../../../../src/data/exams/meta.ts) (و[meta.test](../../../../src/data/exams/meta.test.ts)) كي تستنتجه [scenes](../../../../src/features/positioning/scenes.tsx) من البيانات الخفيفة لا من `EXAMS`.
  3. تحويل `loadCase` في [simulation-store](../../../../src/stores/simulation-store.ts) لقبول `RadCase | string` مع حارس `loadSeq` وتحميل ديناميكي احتياطي لـ`@/data/cases` وتحديث [simulation-store.test](../../../../src/stores/simulation-store.test.ts).
  4. فصل الأنواع والمشتركات في [detector-figure-shared](../../../../src/features/positioning/detector-figure-shared.tsx) و[scene-layout-types](../../../../src/features/positioning/scene-layout-types.ts) وتحديث [fit-view](../../../../src/features/positioning/fit-view.ts) و[DetectorWorkspace](../../../../src/features/positioning/DetectorWorkspace.tsx) (`projectionFigures`) و[PositioningView](../../../../src/features/positioning/PositioningView.tsx).
  5. فصل الأشكال النقية في 5 وحدات ([figures-chest](../../../../src/features/positioning/figures-chest.tsx)، [figures-wrist](../../../../src/features/positioning/figures-wrist.tsx)، [figures-hand](../../../../src/features/positioning/figures-hand.tsx)، [figures-elbow](../../../../src/features/positioning/figures-elbow.tsx)، [figures-lower-limb](../../../../src/features/positioning/figures-lower-limb.tsx)) ومشاهد العائلات في 5 وحدات (`family-*.tsx`) + تضمين تخطيطَي [PelvisScene](../../../../src/features/positioning/PelvisScene.tsx) و[ShoulderScene](../../../../src/features/positioning/ShoulderScene.tsx)، وإبقاء [detector-figures](../../../../src/features/positioning/detector-figures.tsx) و[scene-layouts](../../../../src/features/positioning/scene-layouts.tsx) متوافقتَين دون سحب `PositioningView` إلى `StudentPreview`.
  6. التحميل الكسول عبر [LazyPositioningScene](../../../../src/features/positioning/LazyPositioningScene.tsx) في [PhoneWorkspace](../../../../src/features/simulation/PhoneWorkspace.tsx) و[SimulationWorkspace](../../../../src/features/simulation/SimulationWorkspace.tsx) مع تحميل كسول لـ`ResultPanel` وتحديث [locale-state.test](../../../../src/features/simulation/locale-state.test.ts) وإضافة [batch5-practice-split.test](../../../../src/features/platform/batch5-practice-split.test.ts).
- **المؤجل:** **Batch 6 (`RAD-115`)** مسجّلة خطةً فقط دون تنفيذ؛ و`RAD-108` والمهام المعلّقة الأخرى لم تُمسّ.

## 3. تفصيل المهام
- **`RAD-113` و`RAD-096` ← `done` (الالتزام الأول `8e782f1`):** دُمج `#267` (`8030b6c`) بعد نجاح `CI` (`50413318464`) و`Deploy Pages` (`50413318456`) على `5f2eb38`، و`CI` (`50414545495`) و`Deploy Pages` (`50414545502`) على `main`.
- **`RAD-108` ← `review / owner`:** بقيت مفتوحة لعدم ورود تأكيد اختبار زر تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-114` ← `review / owner`:** اكتمل التقسيم وإصلاح حارس `StudentPreview` في Draft PR `#268` بانتظار إعادة CI ومراجعة المالك وفحص الهاتف.
- **`RAD-115` ← `planned / owner`:** خطة تسريع وظيفة `db` في CI موثَّقة في [DECISIONS](../../../DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19) للتنفيذ في Draft PR مستقل لاحقًا.

## 4. التغييرات المشتركة وScale (S-STD-3)
- `EXAM_META.sceneId` امتداد بياناتي خفيف دون استيراد `EXAMS`؛ و`projectionFigures` يربط إسقاطات الأطراف داخل وحدة أشكالها النقية فقط.
- `loadCase(RadCase | string)` يحافظ على التزامن عند تمرير `RadCase` ويؤمّن مسار `string` القديم عبر `loadSeq` واستيراد ديناميكي؛ **سقف/شرط الرفع:** تبقى `import("@/data/cases")` الاحتياطية حتى تُحوَّل سكربتات QA الأربعة القديمة (`rad-078`/`rad-079`/`rad-081`/`rad085`) لتمرير `RadCase`.
- `LazyPositioningScene` يعزل تحميل العائلة النشطة عبر `switch (id)` شامل؛ **سقف/شرط الرفع:** تجمع [family-lower-limb](../../../../src/features/positioning/family-lower-limb.tsx) الركبة والقدم والكاحل (`32,016` B `gz`، وتتقاسم `30rk4__eg83tc.js` = `10,532` B `gz` مع `ResultPanel`) ويمكن فصلها إلى 3 وحدات إن أضاف فحص جديد حجمًا ملحوظًا.

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التصحيح أو صور الأشعة المجمّدة أو اختبارات `golden`/التوصيف/البكسلات أو حراس `visibilitychange`.
- **0 SQL / 0 تعديل في [frontend-schema](../../../../scripts/pages/frontend-schema.json):** `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main` (`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`).

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

### أ. حزم JS+CSS الأولية (`health:sizes`، gzip level 9)
| الصفحة | قبل (`main`) | بعد (`Batch 5` + إصلاح CI) | الفرق |
|---|---:|---:|---:|
| جميع صفحات `practice.html` (34 EN/AR) | `407,492` | **`255,272`** | **`-152,220` (`-37.4%`)** |
| `ar.html` / `en.html` | `242,335` | `243,247` | `+912` (Dependabot) |
| `training.html` | `243,928` | `244,839` | `+911` |
| `owner.html` | `270,533` | `271,471` | `+938` |
| `assess.html` | `257,168` | `258,074` | `+906` |
| `xray.html` | `252,442` | `253,267` | `+825` |
| `account.html` | `239,312` | `240,187` | `+875` |

### ب. HTML / RSC `.txt` وصافي الفتح الأول (`out/ar/xray/*/practice.{html,txt}`، B `gz`)
| الفحص | HTML قبل←بعد | RSC `.txt` قبل←بعد | حزمة العائلة الكسولة | صافي الفتح الأول قبل←بعد (قبل التعريض) |
|---|---:|---:|---:|---:|
| `chest-pa-erect` | `24,288`←`40,700` (`+16,412`) | `21,850`←`38,057` | `19,917` | `431,780`←**`315,889`** (`-26.8%`) |
| `hand-pa` | `25,393`←`38,443` (`+13,050`) | `22,964`←`35,892` | `24,008` | `432,885`←**`317,723`** (`-26.6%`) |
| `foot-ap` | `25,445`←`39,148` (`+13,703`) | `23,015`←`36,543` | `32,016` | `432,937`←**`326,436`** (`-24.6%`) |
| `pelvis-ap-supine` | `25,102`←`35,685` (`+10,583`) | `22,644`←`32,992` | `13,556` | `432,594`←**`304,513`** (`-29.6%`) |
| `shoulder-grashey-erect` | `25,360`←`36,030` (`+10,670`) | `22,892`←`33,356` | `17,849` | `432,852`←**`309,151`** (`-28.6%`) |

### ج. الحزم الكسولة عند الطلب
| الوحدة الكسولة | عدد الحزم | الحجم الخام | `gz` | ملاحظة |
|---|---:|---:|---:|---|
| `PelvisScene` | `2` | `38,504` | `13,556` | — |
| `ElbowFamilyScene` | `2` | `44,428` | `15,513` | — |
| `ShoulderScene` | `2` | `49,022` | `17,849` | — |
| `ChestFamilyScene` | `2` | `62,390` | `19,917` | انخفضت من `3` إلى `2` |
| `WristFamilyScene` | `2` | `56,742` | `20,273` | انخفضت من `3` إلى `2` |
| `HandFamilyScene` | `2` | `65,626` | `24,008` | انخفضت من `3` إلى `2` |
| `LowerLimbFamilyScene` | `3` | `93,584` | `32,016` | انخفضت من `4` إلى `3`؛ تشارك `30rk4__eg83tc.js` (`10,532`) مع `ResultPanel` |
| `ResultPanel` (بعد التعريض) | `3` | `95,218` | `32,761` | `22,229` إضافية فقط بعد `LowerLimb` |

- لا ترتبط أي حزمة كبيرة شاملة للـ17 فحصًا (`bigAll17: []`) بأي `practice.html`. لصدر `PA` مع `ResultPanel` بعد التعريض: `348,650` B `gz` (`-83,130` / `-19.3%` أقل من السابق).
- **Verified (بعد إصلاح `figures-*.tsx`):** `src/features/authoring-review/scene.test.ts` (**`4/4`**)، وجميع اختبارات `scene-dom*.test.ts` (8 ملفات)، `chest-drawings`، `limb-generalisation`، `marker-badge`، `phone-frame-rows`، `marker-guidance`، `fit-view`، و`batch5-practice-split` (`16/18` ملفًا في التشغيل المستهدف).
- **Verified (بعد إصلاح `figures-*.tsx`):** `npm run health:source` (`errors: []`، `knip.errors: []`، `knip.reviewed: 10`، `layers: []`، `64` clone، `2.624%`، `newClones: 0`، `537` مصدرًا)، `npm run typecheck`، `npm run lint` (`0` أخطاء وتحذيرات)، `npm run build && npm run build:pages && npm run health:sizes` (`errors: []`، `newImages: []`)، `git diff --stat scripts/pages/frontend-schema.json` فارغ.
- **Verified (قبل إصلاح `figures-*.tsx` على PR `#268` CI `50419149586`):** نجحت `build` و`deploy` (`50419149594`) و`docs` و`unit` (`163/163` / `2668/2668`)، و`139/140` ملفًا في `db` (بما فيها `rad062-name` و`stage-candidate`).
- **Verified:** `npm run docs:sync` مرتين (`0` تغييرات في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`.
- **Inferred:** تحسّن زمن الفتح الأول لـ`/practice` على شبكات 3G لإزالة `152.2 KB gz` حاجبة وتقليل طلبات الحزم الكسولة إلى `2` لمعظم العائلات.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440` و3G) لغياب `playwright`/`/opt/pw-browsers` محليًا؛ واختبارا PostgreSQL المحليّان في التشغيل المستهدف (`rad062-name.test.ts` و`stage-candidate.test.ts`) لغياب PostgreSQL/`/tmp/radlab-ops-postgres` محليًا (سيُعاد تشغيل `CI_TEST_LANE=db` تلقائيًا في CI بعد دفع الإصلاح).

## 7. البنود المفتوحة
- لم يؤكد المالك بعد اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- انتظار إعادة تشغيل CI على Draft PR `#268` بعد دفع إصلاح `figures-*.tsx`، ثم مراجعة المالك وتجربة الهاتف قبل الدمج.
- **Batch 6 (`RAD-115`)** مخطَّطة وموثَّقة لتسريع وظيفة `db` في CI ضمن Draft PR مستقل بعد الدمج.

## 8. قائمة المالك ونص الجلسة التالية
1. تحقق من نجاح CI الجديد على Draft PR `#268`، وجرّب فتح `/practice` (AR/EN) والتعريض على هاتفك.
2. أكّد عند فتح `/ar/owner` ← Assess نجاح زر **تثبيت المسودة** حيًا لإغلاق `RAD-108`.
3. **نص الجلسة التالية (بعد دمج `#268`):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-114` (و`RAD-108` إن أكّد المالك الاختبار الحي) بأدلة الدمج و`CI`، ثم نفّذ **Batch 6 (`RAD-115`)** لتسريع وظيفة `db` في GitHub Actions وفق `docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19` في Draft PR مستقل دون حذف حراس الأمان أو RLS أو بوابة `check` ومع قياس زمن CI قبل/بعد.

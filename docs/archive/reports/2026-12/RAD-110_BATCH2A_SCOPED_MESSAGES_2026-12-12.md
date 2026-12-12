# تقرير RAD-110 — الدفعة 2أ: تقليص ترجمات HTML/RSC لكل مسار (2026-12-12)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** تنفيذ **Batch 2a فقط** في Draft PR مستقل بعد دمج `#262`؛ تمرير نطاقات الترجمة اللازمة فقط عبر [layout](../../../../src/app/%5Blocale%5D/layout.tsx) وكل مسار، وتقليص نطاقَي `radiograph` و`positioning*`/`scene*` في `practice` حسب الفحص، وإبقاء **Batch 2b (`EXAMS`/`OUTLINES`/`Authoring`)** للمرحلة التالية ([القرار](../../../DECISIONS.md#cleanup-perf-batch2a-owner-2026-12-12)).
- **توضيح تقني مكتشف أثناء التدقيق:** يركّب `/emergency` مكون [EmergencySession](../../../../src/features/emergency/EmergencySession.tsx) الذي يستدعي `SelfServiceSession` ← `AssessConsent`، فأُدرجت `assessConsentUi` و`assessConsentV2` و`assessHistory` في `ROUTE_NAMESPACES.emergency` بملف [scope](../../../../src/i18n/scope.ts)، وأُبقي [credits](../../../../src/app/%5Blocale%5D/credits/page.tsx) و[exam](../../../../src/app/%5Blocale%5D/%5Bmodality%5D/%5Bexam%5D/page.tsx) و[terms](../../../../src/app/%5Blocale%5D/terms/page.tsx) و[not-found](../../../../src/app/%5Blocale%5D/not-found.tsx) بلا مجمّع لأن مكوّناتها العميلة تستعمل مفاتيح التخطيط فقط.
- **سؤالَا القاعدة (`AGENTS.md`):** لم يتغيّر حكم أي قاعدة (`لا`)، وبقي رابط الدليل الأصلي لكل قرار (`نعم`).

## 2. المنجز والمؤجل
- **المنجز:** إنشاء [scope](../../../../src/i18n/scope.ts) و[MergeMessages](../../../../src/i18n/MergeMessages.tsx) و[ScopedMessages](../../../../src/i18n/ScopedMessages.tsx) و[scope.test](../../../../src/i18n/scope.test.ts)؛ وتعديل [layout](../../../../src/app/%5Blocale%5D/layout.tsx) لإرسال 7 مفاتيح تخطيط فقط (`emergency.menuEntry` و`supervisor.title` مقلّصة) وتغليف المسارات الـ11 بـ`<ScopedMessages>`، وتضييق [practice](../../../../src/app/%5Blocale%5D/%5Bmodality%5D/%5Bexam%5D/practice/page.tsx) عبر `practiceMessages`.
- **المؤجل:** **Batch 2b** (`EXAMS`/`OUTLINES`/`Authoring`) ثم **Batch 3–5**؛ وتبقى `RAD-108` والمهام المعلّقة الأخرى دون إغلاق.

## 3. تفصيل المهام
- **`RAD-109` ← `done` (أول التزام):** أُغلق بدليل دمج `#262` (`cb78294`) ونجاح CI و`Deploy Pages`.
- **`RAD-108` ← `review` (`waiting_on: owner`):** بقي مفتوحًا بانتظار تأكيد المالك لاختبار تثبيت المسودة حيًا من `/ar/owner`.
- **`RAD-110` ← `review` (`waiting_on: owner`):** اكتمل تنفيذ `Batch 2a` في Draft PR مستقل؛ ينتظر مراجعة قياسات قبل/بعد قبل البدء بـ`Batch 2b`.

## 4. التغييرات المشتركة وScale
- **الآلية:** يحتفظ الجذر بمفاتيح التخطيط المشتركة فقط، ويدمج `MergeMessages` حزمة المسار فوقها على مستوى الموفّر فتختفي النصوص غير المستخدمة من HTML وملفات RSC `.txt` دون تغيير واجهة المكوّنات.
- **S-STD-3 وقيود التوسع:** يشتق `practiceMessages` مفاتيح `wordingNs` المسموحة تلقائيًا من [projections](../../../../src/data/projections.ts)، وإذا أضاف مسار جديد مكوّنًا عميلًا بنطاق جديد يلزم إضافته إلى `ROUTE_NAMESPACES` أو `SCENE_NAMESPACES` وتحميه اختبارات [scope.test](../../../../src/i18n/scope.test.ts) فورًا. لم تزد أصول JS سوى الغلاف الخفيف (`MergeMessages`).

## 5. التأثير الطبي والتصحيح والعقد
- لا تغيير في المحتوى الطبي أو خوارزميات التقييم أو `gradePublicationV2` أو صور الأشعة أو اختبارات التوصيف والـ`golden`.
- **0 SQL / 0 تعديل في [frontend-schema](../../../../scripts/pages/frontend-schema.json) أو `browserBoundaries`:** بقيت `PILOT_SCHEMA_VERIFIED` مطابقة حرفيًا لـ`main`: `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`.

## 6. التحقق والجودة (QA) وقياسات قبل/بعد

| الملف (`out/`) | قبل خام / `gz` (B) | بعد خام / `gz` (B) | الوفر (`gz` B / %) |
|---|---:|---:|---:|
| `ar.html` / `ar.txt` | `246,468 / 52,478` · `227,219 / 50,126` | `59,467 / 16,310` · `47,255 / 14,290` | `-36,168 (-68.9%)` · `-35,836 (-71.5%)` |
| `en.html` / `en.txt` | `184,801 / 45,345` · `165,912 / 42,874` | `47,155 / 14,336` · `35,323 / 12,308` | `-31,009 (-68.4%)` · `-30,566 (-71.3%)` |
| `ar/training.html` / `.txt` | `248,876 / 52,927` · `228,434 / 50,347` | `50,065 / 13,306` · `37,147 / 11,129` | `-39,621 (-74.9%)` · `-39,218 (-77.9%)` |
| `ar/xray.html` / `.txt` | `262,622 / 55,847` · `233,280 / 51,257` | `64,447 / 16,568` · `42,693 / 12,509` | `-39,279 (-70.3%)` · `-38,748 (-75.6%)` |
| `ar/owner.html` / `.txt` | `248,371 / 52,746` · `228,615 / 50,354` | `110,331 / 29,039` · `95,072 / 26,778` | `-23,707 (-44.9%)` · `-23,576 (-46.8%)` |
| `ar/assess.html` / `.txt` | `246,990 / 52,476` · `227,812 / 50,130` | `63,223 / 17,513` · `50,937 / 15,500` | `-34,963 (-66.6%)` · `-34,630 (-69.1%)` |
| `ar/account.html` / `.txt` | `246,640 / 52,529` · `227,522 / 50,142` | `57,159 / 15,369` · `45,093 / 13,396` | `-37,160 (-70.7%)` · `-36,746 (-73.3%)` |
| `ar/terms.html` / `.txt` | `259,003 / 55,745` · `227,084 / 50,003` | `51,978 / 11,275` · `28,220 / 8,809` | `-44,470 (-79.8%)` · `-41,194 (-82.4%)` |
| `ar/xray/chest-pa-erect/practice.*` | `251,869 / 53,193` · `230,826 / 50,676` | `91,421 / 24,137` · `76,463 / 21,746` | `-29,056 (-54.6%)` · `-28,930 (-57.1%)` |
| `ar/xray/hand-pa/practice.*` | `251,731 / 53,171` · `230,753 / 50,668` | `97,502 / 25,244` · `82,455 / 22,869` | `-27,927 (-52.5%)` · `-27,799 (-54.9%)` |

- **Verified:** تطابق بايتي كامل مع صفر أخطاء `onError` لـ`PositioningScene` و`ResultPanel` عبر جميع الفحوص الـ17 × جميع الحالات × EN/AR في [scope.test](../../../../src/i18n/scope.test.ts)؛ واجتياز `CI_TEST_LANE=unit npm test` (`160/160` ملفًا، `2655/2655` اختبارًا).
- **Verified:** `npm run typecheck` (`0` أخطاء)، `npm run lint` (`0` أخطاء، تحذيران مسبقان في `simulator-layout-audit.mjs:94`)، `npm run health:source` (`errors: []`, `knip.errors: []`, `layers: []`, تكرار `2.64%` و`0` جديد)، و`npm run health:test` (`9/9`).
- **Verified:** `npm run build:pages && npm run health:sizes` (`errors: []`, `newImages: []`; `ar.html` `305,992 B`, `training` `307,424 B`, `assess` `333,749 B`, `owner` `407,507 B`, `practice` `407,806 B` للأصول المربوطة)، واجتياز `pilot-schema-gate.mjs` دون تعديل `frontend-schema.json`؛ وخلوّ ملفات `.html/.txt` غير التدريبية من `radiograph` و`supervisorReview` و`positioningWrist`، وخلوّ `chest-pa-erect` من `positioningAnkle` ومفاتيح `radiograph.wrist-pa`.
- **Verified:** `npm run docs:sync` مرتين، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `project-status.test.ts`، واختبارات الوثائق/الحالة.
- **Inferred:** تسارع فتح الصفحات الأولى وتنقلات App Router (`.txt`) على الشبكات البطيئة يُستنتج من انخفاض HTML وRSC بنحو `45%–82% gz` دون قياس شبكة حي.
- **Not run (reason):** فحص المتصفح الحي Playwright/axe (`EN/AR` `390/1440`) ومحاكي الشبكة البطيئة لعدم تغيّر تخطيط الواجهة؛ و`CI_TEST_LANE=db` واختبارات `docs:test` الخاصة بـPostgreSQL/`age-keygen` لغياب الخادوم محليًا.

## 7. البنود المفتوحة
- لم يتأكد المالك بعد من اختبار زر **تثبيت المسودة** حيًا من `/ar/owner` لإغلاق `RAD-108`.
- **Batch 2b** (فصل `EXAMS`/`OUTLINES`/`Authoring`) بانتظار مراجعة المالك لنتائج `RAD-110`.

## 8. قائمة المالك ونص الجلسة التالية
1. راجع قياسات `Batch 2a` في مسودة الـPR (أو اختبر الترجمات على المتصفح إن شئت قبل الدمج).
2. عند تجربة زر تثبيت المسودة حيًا من `/ar/owner` ← تبويب Assess، أكّد النتيجة لإغلاق `RAD-108` أول التزام في الدفعة التالية.
3. **نص الجلسة التالية (Batch 2b بعد دمج Batch 2a):**
> اقرأ `AGENTS.md`، ونفّذ `npm run docs:context` و`npm run status:summary`؛ أغلِق `RAD-108` إن أكّد المالك الاختبار الحي، ثم نفّذ **Batch 2b** (فصل `EXAMS`/`OUTLINES`/`Authoring` دون تغيير المحتوى الطبي أو التقييم، وبقاء `PILOT_SCHEMA_VERIFIED` دون تغيير) في Draft PR مستقل.

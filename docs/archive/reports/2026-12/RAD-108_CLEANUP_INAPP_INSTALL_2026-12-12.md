# تقرير RAD-108 — ترقية SQL المرحلي والتثبيت من صفحة المالك وإصلاحات التنظيف (2026-12-12)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** إغلاق `RAD-107` بعد نجاح `Test 3` الحي، وترقية ملفات `supabase/staged/` إلى ترحيلات رسمية، وإتاحة تثبيت مسودات `single-choice`/`written-answer` المؤقّتة للمالك داخل الموقع دون SQL، وإصلاح تكرار الموافقة وتذبذب `p4-lifetime` ([القرار](../../../DECISIONS.md#assess-owner-inapp-install-2026-12-12)).
- **الملفات ضمن الميزانية (24 مسارًا دون تعديل `CLAUDE.md` أو الملفات المؤجلة):**
  - الالتزام الأول: [DECISIONS](../../../DECISIONS.md)، [project-status](../../../project-status.md).
  - الترحيلات والفحص: [0100 single_student_v2](../../../../supabase/migrations/20261212000100_rad107_single_student_v2.sql)، [0200 install_candidate_v2](../../../../supabase/migrations/20261212000200_rad107_install_candidate_v2.sql)، [0300 drafts_page](../../../../supabase/migrations/20261212000300_rad108_owner_drafts_page.sql)، [فحص الجاهزية](../../../../supabase/checks/selfservice-v2-install-rad085-review-ready.sql).
  - الواجهة والاختبارات: [draft-install](../../../../src/features/assess/selfservice/draft-install.ts)، [OwnerDraftInstall](../../../../src/features/assess/selfservice/OwnerDraftInstall.tsx)، [adapter](../../../../src/features/assess/selfservice/adapter.ts)، [SelfServiceSession](../../../../src/features/assess/selfservice/SelfServiceSession.tsx)، [AssessPanel](../../../../src/features/assess/AssessPanel.tsx)، [p4-lifetime.test](../../../../src/features/supervisor/p4-lifetime.test.ts)، [owner-draft-install.test](../../../../src/features/assess/owner-draft-install.test.ts)، [owner-draft-install-ui.test](../../../../src/features/assess/owner-draft-install-ui.test.ts).
  - العقد وبصمات الاختبار: [frontend-schema](../../../../scripts/pages/frontend-schema.json)، [frontend-manifest.test](../../../../src/features/deployment/frontend-manifest.test.ts)، [rad062-supervisor-catalogue.test](../../../../src/features/assess/rad062-supervisor-catalogue.test.ts)، [rad062-erasure-operations.test](../../../../src/features/assess/rad062-erasure-operations.test.ts)، [rad062-name.test](../../../../src/features/assess/rad062-name.test.ts)، [selfservice-p2.test](../../../../src/features/assess/selfservice-p2.test.ts).
  - الوثائق: [STAGE_V2_CANDIDATE](../../../STAGE_V2_CANDIDATE.md)، [HANDOFF](../../../HANDOFF.md)، هذا التقرير، وفهرس [README](../README.md) (عبر `docs:sync`).

## 2. المنجز والمؤجل
- **المنجز:** إغلاق `RAD-107` بالأدلة الحية؛ ترقية `assign_student_v2` و`install_candidate_v2`/`install_draft_v2` بـ`create or replace`؛ إضافة `assess.selfservice_drafts_page_v1(uuid, integer)` للمالك فقط ولوحة `OwnerDraftInstall` في تبويب المالك؛ تمرير `consentHandled` لإزالة تكرار `AssessConsent` في `/ar/assess`؛ توحيد قراءة `Date.now()` داخل `snapshot()` في `p4-lifetime.test.ts`؛ تحديث `frontend-schema.json` وعلامة `PILOT_SCHEMA_VERIFIED` والاختبارات المثبّتة.
- **المؤجل:** ترشيح/تثبيت بنود المحاكي يبقى عبر `stage-candidate.mjs --install`؛ نافذة P7 والعامل الآلي وإغلاق المهام المعلّقة وبقية جلسة تنظيف الكود (`RAD-109`).

## 3. تفصيل المهام
- **`RAD-107` ← `done`:** دُمج `#260` على `main` مع تأكيد المالك للتحقق الحي (`version` `54ab9913-8b7f-4470-b515-e158734fbd97`، إسناد `29dcd8d8-7a5e-44f2-8807-e8bb5837162a`، وفتح وإجابة 20 سؤالًا على `rad-lab.pages.dev/ar/assess`).
- **`RAD-108` ← `review` (`waiting_on: owner`):** تكتمل بالدمج وتطبيق ترحيل `0300` على الإنتاج وتحديث `PILOT_SCHEMA_VERIFIED` وتأكيد تثبيت مسودة من صفحة المالك دون SQL (`next_id: RAD-109`).

## 4. التغييرات المشتركة وScale
- **التغييرات المشتركة:** `SelfServiceSession` تضيف `consentHandled?: boolean` (افتراضي `false` فيبقى المالك والطوارئ والسجل دون تغيير) وتعرض `OwnerDraftInstall` عند `mode === 'manage' && owner` فقط؛ `bindSelfService` و`SELF_SERVICE_RPCS` لم يتغيرا وتتحمل الواجهة غياب `0300` بتنبيه معزول.
- **حدود S-STD-3 وScale:** (1) `selfservice_drafts_page_v1` تقيد الصفحة بـ`p_limit` بين `1` و`100` (الافتراضي وحد العميل `50`) بترقيم cursor على `authoring_drafts.id`؛ (2) `directInstallable` تسمح فقط لمسودات `mixed` ذات `single-choice`/`written-answer` ومؤقّتة (`durationSeconds` `1..604800`)، ويُرفع المنع لمسودات المحاكي بأداة CLI أو جسر مراجعة مستقبلي؛ (3) حفظت الترحيلات بصمة العلاقات (`5c45889099a878446fd3a16a9569940f`) ولم تعدّل `selfservice_rest_ready_v1` (`21` مسارًا).

## 5. التأثير الطبي والتصحيح
- لا تغيير في المحتوى الطبي أو صور الأشعة أو عتبات Practice أو خوارزمية التصحيح `gradePublicationV2`؛ تبقى `publications.document` حاملة لـ`authorDisplayName: null` دون تسريب نصوص الأسئلة أو الإجابات أو بيانات شخصية في قائمة المسودات.

## 6. التحقق والجودة (QA)
- **Verified:** `npm run typecheck`؛ `npm run lint` (`0` أخطاء، تحذيران مسبقان في `simulator-layout-audit.mjs`)؛ `npm run health:source` (`errors: []`، التكرار `2.65%`، `newClones: 0`، `knip.errors: []`، `layers: []`)؛ `npm run health:test` (`9/9`).
- **Verified:** `npm run build && npm run build:pages && npm run health:sizes` (`errors: []`، `newImages: []`؛ صفحات `ar/owner` و`en/owner` `496759` بايت و`ar/assess` و`en/assess` `423595` بايت دون تجاوز حد `500 KiB`)؛ بصمة `pilot-schema-gate.mjs --print-marker`: `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`.
- **Verified:** اختبارات PG18 وUI المستهدفة بعد آخر تعديل كود: `owner-draft-install-ui.test.ts` (`3/3`)، `owner-draft-install.test.ts` (`2/2`)، `p4-lifetime.test.ts` (`8/8`)، و`rad062-supervisor-catalogue.test.ts` المضمّن + البصمة (`9/9`)؛ ومع تاريخ Git الكامل (`git fetch --unshallow origin`): نجاح `12/13` ملفًا (`70/71` اختبارًا) في `p1-guard-adversarial` و`p1-schema` و`assess-d/e/f` و`c2` و`owner-dashboard-deferred` و`rad062-{erasure-operations,name,manual-grading,freeze-foundation,lifecycle}` + `4/5` في `selfservice-promotion.test.ts`.
- **Verified:** `CI_TEST_LANE=unit npm test` نجحت `152/159` ملفًا (`2638/2640` اختبارًا)، والملفات السبعة المتبقية المرتبطة بأرشيف `05b548b4` (`p1-guard-adversarial` و6 اختبارات مخطط قديمة) نجحت بالكامل فور جلب التاريخ الكامل أعلاه؛ ونجحت قبل تعديل محاكاة `Rad062Entry` اختبارات `install-v2-e2e` (`3/3`) و`stage-candidate` (`1/1`) و`single-student-v2` (`1/1`) و`selfservice-s3-reads` (`5/5`) و`selfservice-p2` (`18/18`) و`selfservice-s4-preflight` (`3/3`) و`rad062-provenance` (`5/5`) و`frontend-manifest` (`1/1`).
- **Verified:** `npm run docs:sync` مرتين (`0 file(s) updated` في الثانية)، `docs:check -- --base origin/main`، `status:check -- --base origin/main --require-previous`، `git diff --check`، اختبارات Node لوثائق/حالة المنظومة (`48/48`)، فحص روابط `docs/` (`0` مفقود)، و`vitest` على `project-status.test.ts` (`40/40`) و`credits.test.ts` (`19/19`).
- **Not run (reason):** فحوص المتصفح الحية Playwright + axe (`EN/AR` `390/1440`) لعدم تثبيت ثنائيات Playwright في بيئة VM الحالية (تم التحقق باختبارات `jsdom` لـ`EN/AR` وبناء التصدير الثابت)؛ وحاويات `supabase/postgres:17.11` في مسار CI `db` (`No such image` محليًا، وتعمل في GitHub Actions)؛ وتطبيق `0300` وتحديث `PILOT_SCHEMA_VERIFIED` على الإنتاج.

## 7. البنود المفتوحة
- لم يُتحقق من إغلاق `assess.launch_gate` بعد فتحه لتجربة `Test 3` الحية؛ وعامل التصحيح ما زال `NOLOGIN` حتى نافذة P7.
- فحص الهاتف لـ`RAD-102` و`RAD-103`، وإغلاق المهام المعلّقة، وجلسة التنظيف الشاملة اللاحقة (`RAD-109`).

## 8. قائمة المالك ونص الجلسة التالية
1. بعد مراجعة ودمج طلب السحب، نفّذ في **SQL Editor** على Supabase (ويُفضّل فحص/إغلاق `launch_gate` إن لم يكن الاختبار مفتوحًا للطلاب):
   - شغّل محتوى [`20261212000300_rad108_owner_drafts_page.sql`](../../../../supabase/migrations/20261212000300_rad108_owner_drafts_page.sql) (ويمكن أيضًا تشغيل `0100` و`0200` بأمان لأنها `create or replace`).
2. في إعدادات مستودع GitHub (`Settings -> Secrets and variables -> Actions -> Variables`) حدّث `PILOT_SCHEMA_VERIFIED` إلى:
   `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`
3. بعد اكتمال نشر Pages، افتح `/ar/owner` ← تبويب Assess لتأكيد ظهور **تثبيت للنشر** دون SQL، و`/ar/assess` لتأكيد ظهور صندوق الموافقة مرة واحدة فقط.
4. **نص الجلسة التالية (التنظيف الشامل RAD-109):**
> اقرأ `AGENTS.md` و`npm run docs:context` و`npm run status:summary`؛ تحقق من تأكيد المالك لتطبيق ترحيل `0300` وتحديث `PILOT_SCHEMA_VERIFIED` وحالة `launch_gate`، ثم ابدأ جلسة تنظيف الكود الشاملة ضمن خطة وميزانية معتمدة.

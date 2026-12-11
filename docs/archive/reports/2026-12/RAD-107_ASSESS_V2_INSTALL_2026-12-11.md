# تقرير RAD-107 — تثبيت مرشّح ومسودة Assess v2 للمالك وتجربة Test 3 (2026-12-11)

## 1. الانحرافات والميزانية
- **نطاق المالك المعتمد:** استئناف محدود لـ Assess (الطريق أ الموسّع، [القرار](../../../DECISIONS.md#assess-test3-install-owner-2026-12-11)) دون تعديل واجهة المستخدم أو `supabase/migrations/` أو `frontend-schema.json` أو `PILOT_SCHEMA_VERIFIED` لحماية نشر Pages؛ توضع دالة التثبيت في `supabase/staged/` مثل [single-student-v2](../../../../supabase/staged/single-student-v2.sql)، وتُؤجّل ترقية الترحيلات إلى جلسة التنظيف الشاملة.
- **الميزانية (11 ملفًا فقط):**
  1. [install-candidate-v2](../../../../supabase/staged/install-candidate-v2.sql) (جديد): دالتا `assess.install_candidate_v2` و`assess.install_draft_v2` للمالك فقط.
  2. [stage-author-revision](../../../../scripts/assess/stage-author-revision.ts) (تعديل): التحقق من المالك عبر `public.is_owner()` وإضافة `stageAndInstallCandidate`.
  3. [stage-candidate](../../../../scripts/assess/stage-candidate.mjs) (تعديل): توكن المالك (`Owner access token: `) وخيار `--install`.
  4. [stage-candidate.test](../../../../src/features/assess/stage-candidate.test.ts) (تعديل): رفض الطالب والمشرف والتحقق من جلسة المالك والتثبيت الذري.
  5. [install-v2-e2e.test](../../../../src/features/assess/install-v2-e2e.test.ts) (جديد): اختبار PostgreSQL كامل للسيناريوهات A/B/C بلا إدخال يدوي في `versions`/`publications`/`content_submissions`.
  6. [STAGE_V2_CANDIDATE](../../../STAGE_V2_CANDIDATE.md)، 7. [DECISIONS](../../../DECISIONS.md)، 8. [project-status](../../../project-status.md)، 9. [HANDOFF](../../../HANDOFF.md)، 10. هذا التقرير، 11. فهرس التقارير [README](../README.md) (بـ`docs:sync`).

## 2. المنجز والمؤجل
- **المنجز في المسودة:** سد الفجوة ③ بين `content_submit_v2` (`content_candidates_v2`) وظهور الامتحان عند المالك (`selfservice_metadata_page_v1`) وإسناده (`assign_student_v2` و`quiz_publish_v1`) وتصحيحه؛ إعادة ترطيب `provenance` داخل `publications.document`، وتصحيح ثغرة توكن المشرف في CLI #259 ليصبح توكن المالك، واختبار السلسلة الكاملة محليًا.
- **المؤجل:** فحص المرحلة 0 على الإنتاج وتطبيق SQL الحي وتنفيذ Test 3 عند المالك؛ ترقية `install-candidate-v2.sql` (و`single-student-v2.sql`) إلى `supabase/migrations/` ضمن جلسة التنظيف؛ نافذة P7 الكاملة.

## 3. تتبع المهام
- أُضيفت `RAD-107` في [الحالة](../../../project-status.md) بحالة `review` / `waiting_on: owner` مع `next_id: RAD-108`.
- حُدّثت `RAD-105` لتسجيل دمج #242 وإحالة مسار تثبيت v2 وTest 3 المرحلي إلى `RAD-107` دون إغلاق P7.
- سُجّل قرار الاستئناف المحدود في [DECISIONS](../../../DECISIONS.md#assess-test3-install-owner-2026-12-11) وحُدّث [HANDOFF](../../../HANDOFF.md) (17 سطرًا ضمن السقف).

## 4. التغييرات المشتركة وScale
- لا تغيير في مكونات React أو `selfservice/` أو `server-validation*` أو الترحيلات القائمة أو `frontend-schema.json` أو بصمة Pages (`pilot-v1:550d9399ca536a1ae265af742eb5904833b8897235f326efc3ea1eb3e87d0e25`).
- **حدود S-STD-3 ومحرّكات رفعها:** (1) بقاء SQL في `supabase/staged/` حتى جلسة التنظيف حيث يُرقّى مع تحديث شهادة `PILOT_SCHEMA_VERIFIED`؛ (2) `install_draft_v2` ترفض غير المؤقت (`22023`) أو المحتوي على محاكٍ (`55000`) ويُرفع ذلك باستخدام `stage-candidate.mjs --install`؛ (3) خيار `--install` يمرر `p_views = null` فيرفض `full-practical` (`22023`) حتى تفعيل مسار العروض العملية/الطريق ب؛ (4) حد 3 مسودات للمؤلف في RAD-062 لم يتغير؛ (5) استخدام `create function` دون `or replace` يفشل بأمان عند إعادة التطبيق إلا بعد الترقية.

## 5. الطبي والتصحيح
- لا تغيير على البيانات الطبية أو صور الأشعة أو خوارزمية التصحيح `gradePublicationV2`؛ الدرجات العظمى (`random_pool_maximum_v1`) ومفاتيح الأسئلة تطابق TS (`stageCandidate`).
- `content_submit_v2` تجرّد `provenance` من `privateItems` بينما `validatePublicationV2` تشترطها للتصحيح الآلي؛ تعيد `install_candidate_v2` ترطيب `authorDisplayName: null` لبنود المؤلف (بلا PII) وتحفظ سجل `review` المثبّت بالكامل لبنود المحاكي.

## 6. QA
- **Verified:** `npm run typecheck`؛ `npm run lint` (`0` أخطاء، تحذيران مسبقان في `scripts/qa/simulator-layout-audit.mjs`)؛ `npm run health:source` (`errors: []`، التكرار `2.667%`، `newClones: 0`، `knip.errors: []`)؛ `npm run health:test` (`9/9`).
- **Verified:** `npm run build && npm run build:pages && npm run health:sizes` (`errors: []`، `newImages: []`) وبقاء بصمة `pilot-schema-gate.mjs --print-marker` ثابتة.
- **Verified:** اختبار Vitest المستهدف (`install-v2-e2e.test.ts`، `stage-candidate.test.ts`، `single-student-v2.test.ts`، `credits.test.ts`، `frontend-manifest.test.ts`: `5/5` ملفات، `25/25` اختبارًا، `32.61s`) و(`selfservice-s3-reads.test.ts`، `rad062-provenance.test.ts`: `2/2` ملفان، `10/10` اختبارات، `23.67s`).
- **Verified:** `45/45` في اختبارات `scripts/docs/*.test.mjs` و`scripts/status/*.test.mjs` النقية، وفحص روابط `docs/` في الكود (`0` مفقود)، و`npm run docs:sync` مرتين (`0 file(s) updated` في الثانية)، و`docs:check -- --base origin/main` و`status:check -- --base origin/main --require-previous` و`git diff --check`.
- **Not run (reason) / Partial:** `CI_TEST_LANE=unit npm test` توقف في البيئة بانتهاء مهلة ~10د (`exit -1`) مع فشل 3 اختبارات تاريخية (`p1-guard-adversarial`، `p1-schema`، `owner-dashboard-deferred-schema`) لنقص الكائن `05b548b4` في الاستنساخ السطحي (`387` commit، بينما CI يعمل بـ`fetch-depth: 0`).
- **Not run (reason):** بقية `CI_TEST_LANE=db` وبروفات Docker/`docs:test` الكاملة (تحتاج `postgres:17.11` و`psql`/`age-keygen` وتاريخ Git الكامل، وتعمل في مهمة CI `db`)؛ تدقيقات Playwright/axe للمتصفح EN/AR 390/1440 (لا تعديل واجهة)؛ استعلام وفحوص الإنتاج الحية.

## 7. البنود المفتوحة
- فحص المرحلة 0 على قاعدة الإنتاج الحية، تطبيق SQL المرحلي، وتجربة Test 3 عبر واجهة المشرف/المالك/الطالب.
- ترقية الملفات المرحلية إلى `supabase/migrations/` وإغلاق 10 مهام في `review/owner` (`npm run status:summary -- --pending`).

## 8. قائمة المالك والموجّه التالي
1. نفّذ **استعلام المرحلة 0** للقراءة فقط في SQL Editor على Supabase الحي:
```sql
select
  (select max(version) from supabase_migrations.schema_migrations) as last_migration,
  to_regclass('assess.content_candidates_v2')            is not null as v2_drafts,
  to_regclass('assess.assignment_windows')               is not null as windows,
  to_regprocedure('assess.student_exams_page_v1(uuid,integer)') is not null as student_list,
  to_regprocedure('assess.assign_student_v2(uuid,integer,uuid,uuid)') is not null as single_student,
  (select count(*) from assess.authoring_drafts)         as drafts_count;
```
2. إذا كانت الترحيلات وحتى P7/S3 مفعّلة: طبّق [install-candidate-v2](../../../../supabase/staged/install-candidate-v2.sql) (و[single-student-v2](../../../../supabase/staged/single-student-v2.sql) للإسناد المفرد إن لزم)، ثم استخدم من اللابتوب توكن المالك:
```bash
node --env-file-if-exists=.env.local scripts/assess/stage-candidate.mjs DRAFT_UUID REVISION --install
```
أو لمسودات الاختيار/الكتابي فقط في SQL Editor: `begin; set local role authenticated; select set_config('request.jwt.claim.sub', 'OWNER_UUID', true); select assess.install_draft_v2('DRAFT_UUID', REVISION); commit;`
3. **الموجّه المقترح للجلسة التالية (التنظيف الشامل):**
> اقرأ `AGENTS.md` ثم تحقق عبر `npm run docs:context` و`npm run status:summary -- --pending` من حالة `RAD-107` و`install-candidate-v2.sql` و`single-student-v2.sql`. بعد تأكيد المالك نتائج المرحلة 0 وTest 3، نفّذ جلسة التنظيف الشاملة، ورقّ الملفات المرحلية إلى `supabase/migrations/` مع تحديث شهادة `frontend-schema.json` وفق خطة معتمدة دون تجاوز حدود Assess القائمة.

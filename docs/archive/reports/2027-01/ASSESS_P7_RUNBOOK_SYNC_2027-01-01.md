# مواءمة دليل P7 وتسجيل قرارات المالك قبل النافذة الحية (2027-01-01)

## 1. الانحرافات والميزانية
- **المرجع:** Commit 3 على المسودة المفتوحة `#282` (`docs/rad057-close-assess-readiness-2027-01-01`) فوق الالتزامين `b97b33d` (إغلاق `RAD-057`) و`9e3ff16` (تقرير [التدقيق](ASSESS_READINESS_AUDIT_2027-01-01.md)).
- **الميزانية (8 ملفات توثيق في Commit 3؛ 9 إجمالًا على `#282`):** `docs/DECISIONS.md`، `docs/ASSESS_P7_LAPTOP_RUNBOOK.md`، `docs/ASSESS_SELF_SERVICE_DESIGN.md`، `docs/ASSESS_S4_OPERATIONS.md`، `docs/project-status.md`، `docs/HANDOFF.md`، هذا التقرير، و`docs/archive/reports/README.md` (آليًا عبر `docs:sync`).
- **الحدود:** صفر تعديل على الكود أو SQL أو `MANIFEST.json` أو `frontend-schema.json` أو الاختبارات أو `CLAUDE.md` أو `status-archive.md`؛ صفر عمليات حية أو rebase؛ **Draft PR فقط**.

## 2. ما أُنجز وما استُبعد
- **أُنجز:** تسجيل قرارات المالك الثلاثة الصريحة بتاريخ `2027-01-01` في [DECISIONS](../../../DECISIONS.md#assess-p7-readiness-owner-2027-01-01)، وإزالة كل انحرافات ما بعد `#242`/`#261` من [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md)، ومواءمة [التصميم](../../../ASSESS_SELF_SERVICE_DESIGN.md) و[عمليات S4](../../../ASSESS_S4_OPERATIONS.md)، وتحديث وصفَي `RAD-097`/`RAD-105` وربط القرار في `RAD-059`/`RAD-062` داخل [project-status](../../../project-status.md)، وتحديث [HANDOFF](../../../HANDOFF.md).
- **استُبعد:** أي تغيير كود/SQL/بيانات أو إغلاق مبكر لأي من مهام `Assess` السبع قبل توفر الأدلة الحية أو المراجعات المستقلة (`O108`)؛ لم يُلمس `MANIFEST.json` (`8/8`) أو `RAD-023` أو `RAD-073` أو تجميد `S-SHOULDER-Y-6`.

## 3. تفصيل المهام والتعديلات
| الملف | التعديل المنفّذ |
|---|---|
| [DECISIONS](../../../DECISIONS.md#assess-p7-readiness-owner-2027-01-01) | توثيق: (1) إبقاء الخيار `C` لـ`RAD-097` ونص `v3` المعتمد لـ`RAD-062`، (2) تنفيذ بنود `RAD-059` الـ3 حيًا في `P7`، (3) جرد IPv6 قراءة فقط لـ`radlab-egress` مع بقاء NAT/IPv4 `COST STOP`، (4) نطاق دفعة التحديث |
| [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md) | حالة ما بعد `#242`/`#261`؛ فحص/إغلاق `assess.launch_gate` بعد `Test 3` ([RAD-108 §7](../2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md)) قبل الخطوة 5؛ مسار عدم إعادة تطبيق الترحيلات الـ44؛ استبدال الفحص القديم بـ[selfservice-v2-install-rad085-review-ready.sql](../../../../supabase/checks/selfservice-v2-install-rad085-review-ready.sql) (`functions=8c59b49c...`، `relations=5c458890...`) والعلامة `pilot-v1:29cc2708...` (مع إبقاء عنوان القسم 4 حرفيًا)؛ مواءمة `7.3` لـ`assess_job_b` المباشر (`--no-expiry`)؛ جرد IPv6 قراءة فقط في `12.4`؛ فحصي `RAD-062`/`RAD-060` في `13` وربط أدلة الإغلاق في `14` |
| [التصميم](../../../ASSESS_SELF_SERVICE_DESIGN.md) | تحديث سطر الحالة و`§12` والعنوان الفرعي الأخير لدمج `#242`/`#260`/`#261` والفحص النشط والعلامة مع إبقاء رابط `#4-دمج-pr-الترقية-وفتح-النشر-github-l` وحكم عدم التشغيل |
| [عمليات S4](../../../ASSESS_S4_OPERATIONS.md) | تحديث المقدمة وحدود الأدلة لدمج `#242`/`#261` وقرار جرد IPv6 قراءة فقط مع بقاء `COST STOP` وعدم التشغيل |
| [project-status](../../../project-status.md) | تحديث وصفَي `RAD-097` و`RAD-105` فقط (دون تغيير أي `status`) وربط القرار في `source_ref` لـ`RAD-059`/`062`/`097`/`105` وحفظ `RAD-057 -> done` |
| [HANDOFF](../../../HANDOFF.md) | تحديث الملخص والمتابعة لجاهزية دليل `P7` التوثيقية دون SHAs أو أرقام revision أو عبارات دمج معلّق |

### خريطة إغلاق مهام `Assess` السبع (دون إغلاق مبكر)
- **5 مهام تُغلق بأدلة نافذة `P7` الحية (أول commit تالٍ وفق `D2`):** `RAD-097` (الخطوات `8–10`: `R1→R2 CAS→R3`)، `RAD-059` (`7.3`، `11`، `12.1/12.3`)، `RAD-060` (`13`: إغلاق/تنافس/فقد ACK)، `RAD-062` (`13`: قبول `v3` حيًا)، `RAD-105` (`0.2`، `8–14`: المسارات الثلاثة والإشعارات والإيقاف/الاستئناف).
- **مهمتان خارجيتان:** `RAD-063` (شق النسخة الحديثة يُستوفى في `P7 0.2`؛ `O108` مستقل) و`RAD-056` (`review / reviewer` حتى `O108`).

## 4. التغييرات المشتركة والتوسّع (S-STD-3)
- صفر وحدات مشتركة أو كود/SQL/سكربت عُدّلت.
- تبقى أسقف `Assess` الحالية ومحفزات رفعها بلا تغيير: `20/240s` (عمر معلق `>15د`)، نافذة `7` أيام (قرار مالك)، ترقيم `100/200` (بحث خادمي)، فجوة استعادة `<5د`، نسخ لابتوب `RAD-086`، تسعير GCP غير المتحقق وملاحظة `Monitoring` (`2027-09-01`)، و`COST STOP` لتقييد المصدر المدفوع.

## 5. الطب والتصحيح وسؤالا AGENTS
- صفر تغيير في الحقائق الطبية أو الدرجات أو صور الأشعة أو الذهبيات أو البصمات أو `MANIFEST.json`.
- **هل تغيّر الحكم؟** لا؛ بقيت قرارات التصميم المعتمدة وبوابات `P7` و`O108` وتجميد `S-SHOULDER-Y-6` كما هي، وتأكد تنفيذ بنود `RAD-059` حيًا وجرد IPv6 قراءة فقط دون تفعيل مدفوع.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت روابط [DECISIONS](../../../DECISIONS.md) و[خطة RAD-059](../../../RAD-059_REMAINING_PLAN_2026-11-02.md) و[نسخ اللابتوب](../../../RAD-086_LAPTOP_BACKUP_RUNBOOK.md) و[التدقيق](ASSESS_READINESS_AUDIT_2027-01-01.md) وتقارير المراحل السابقة سليمة دون حذف أو إعادة كتابة.

## 6. التحقق والجودة (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | `git fetch` و`git checkout` لفرع `#282` | `HEAD=9e3ff16` فوق `origin/main=f3b4811` (قبل Commit 3) |
| Verified | `npm run docs:sync -- --base origin/main` (مرتان) | الأولى: تحديث فهرس `README.md` فقط؛ الثانية: `0 file(s) updated` |
| Verified | `npm run docs:check -- --base origin/main` | `0 errors, 17 review warnings` (صفر تحذيرات جديدة) |
| Verified | `npm run status:check -- --base origin/main --require-previous` | خروج `0` (`OK`) |
| Verified | `git diff --check` و`status:summary -- --pending` | نظيف؛ `3/115` معلّقة (`RAD-059`/`060`/`105`) |
| Verified | فحص مسارات `docs/*.md` المرجعية وعبارة `DEFERRED by the owner` | `0` مفقود؛ العبارة محفوظة في `docs/DECISIONS.md` |
| Not run (reason) | `npx vitest run src/data/credits.test.ts src/features/qa/project-status.test.ts` | `node_modules` غير مثبّت محليًا في VM؛ يُنفّذ في CI `unit` عند الدفع |
| Not run (reason) | بناء التطبيق وPlaywright/axe وأي SQL حي أو GCP/Scheduler/XLSX | دفعة توثيق فقط وفق `AGENTS.md` |

## 7. البنود المفتوحة
- تنفيذ نافذة `P7` الحية بقيادة المالك (`≤5` ساعات، مع فحص/إغلاق `assess.launch_gate` قبل الخطوة 5) لإنتاج أدلة `RAD-097`/`059`/`060`/`062`/`105` وشق `RAD-086` من `RAD-063`.
- المراجعات المستقلة `O108` لـ`RAD-063` و`RAD-056`، وبقاء `RAD-023` و`RAD-073` و`S-SHOULDER-Y-6` وDependabot `#275`/`#276` دون مساس.

## 8. قائمة المالك الموحّدة وبرومبت الجلسة القادمة
1. راجع المسودة `#282` (الالتزامات 1–3) بعد انتهاء فحوص CI الخضراء، وادمجها عند موافقتك (الوكيل لا يضغط Ready/Merge).
2. بعد الدمج، افتح نافذة اللابتوب الحية `P7` (`≤5` ساعات) من `origin/main` النظيف وفق [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md):
   - اكتب جملة إذن النافذة الجديدة ونفّذ نسخة `RAD-086` حديثة (`0.2`).
   - افحص وأغلق `assess.launch_gate` إن كانت مفتوحة بعد `Test 3` ثم تحقّق بـ`selfservice-v2-install-rad085-review-ready.sql` (`1.1–1.2`).
   - نفّذ الخطوات `4–14` (بما فيها `7.3`، `R1→R2 CAS→R3`، `OD7`، تنبيهات `≤1/س` و`70%`، جرد IPv6 قراءة فقط، المسارات الثلاثة، `RAD-062` `v3`، و`RAD-060` إغلاق/تنافس/فقد ACK).
3. أعد أدلة UTC المنقّحة فقط (دون أسرار أو عناوين أو بيانات طلاب) لإغلاق المهام في أول commit تالٍ وفق `D2`.

**برومبت الجلسة القادمة (بعد إتمام نافذة `P7`):**
> اقرأ `AGENTS.md` ثم `npm run docs:context` و`npm run status:summary`. راجع أدلة UTC المنقّحة من نافذة `P7` الحية، وأغلق فقط المهام التي استوفت `done_when` بالكامل (`RAD-097`/`059`/`060`/`062`/`105`، مع توثيق شق `RAD-086` في `RAD-063` وإبقاء `O108` و`RAD-056` مفتوحتين حتى المراجعين المستقلين) في دفعة توثيق (Draft PR فقط) مع `docs:sync` مرتين و`docs:check` و`status:check` و`git diff --check`. لا تعدّل الكود أو SQL أو تختلق أدلة غير مرفوعة.

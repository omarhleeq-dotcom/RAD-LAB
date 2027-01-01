# إغلاق RAD-057 وتدقيق جاهزية Assess وخريطة إغلاق مهامه السبع (2027-01-01)

## 1. الانحرافات والميزانية
- **المرجع:** فرع توثيق من `origin/main` (`f3b48115b0634b41a5a4b2b8263dec49cb07d235`) في التزامين: **Commit 1** (إغلاق `RAD-057` وفق [D2](../../../DECISIONS.md#workflow-owner-2026-11-01) + قرار استئناف تجهيز `Assess` للتخطيط فقط) و**Commit 2** (هذا التقرير + [HANDOFF](../../../HANDOFF.md) + فهرس التقارير الآلي).
- **الميزانية (5 ملفات توثيق فقط):** `docs/project-status.md`، `docs/DECISIONS.md`، هذا التقرير، `docs/HANDOFF.md`، و`docs/archive/reports/README.md` (عبر `docs:sync`). صفر تعديل على الكود أو SQL أو السكربتات أو الاختبارات أو `CLAUDE.md` أو `status-archive.md`؛ صفر عمليات حية؛ **Draft PR فقط**.
- **حالة طلبات السحب (Verified عبر `docs:context -- --pr` و`gh`):** `#280` (`22c1b4b`، 2027-01-01)، `#281` (`f3b4811`، 2027-01-01)، `#241` (`009a206`، 2026-11-05)، `#242` (`2a21f3e`، 2026-12-04)، `#260` (`94cddb3`، 2026-12-11)، `#261` (`c1aa4fc`، 2026-12-12) — جميعها **MERGED**. (ملاحظة تاريخية: فشل `deploy` على رأس `#242` و`unit`/`check` على `#260` سابقًا قبل دمج `#261` وتحديث البصمة؛ `main` الحالي أخضر بالكامل.)

## 2. ما أُنجز وما استُبعد
- **أُنجز:** إغلاق `RAD-057` إلى `done` بأدلته الحقيقية (Commit 1)، وتدقيق الانحرافات على `main` (`f3b4811`)، وإعداد خريطة إغلاق مرتّبة بالاعتماديات للمهام السبع بإعادة استخدام الأدلة القائمة: [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md)، [تصميم الخدمة الذاتية](../../../ASSESS_SELF_SERVICE_DESIGN.md)، [عمليات S4](../../../ASSESS_S4_OPERATIONS.md)، [خطة Assess](../../../ASSESS_IMPLEMENTATION_PLAN.md)، [نسخ اللابتوب](../../../RAD-086_LAPTOP_BACKUP_RUNBOOK.md)، و[دليل الهاتف](../../../RAD-059_PHONE_RUNBOOK.md) دون إنشاء خطط مكررة أو إعادة طلب قرارات تصميم معتمدة.
- **استُبعد:** أي تعديل كود/SQL/أدلة/بصمات؛ أي تشغيل حي على Supabase أو GCP أو Secret Manager أو Scheduler أو استيراد XLSX؛ لم تتغير حالة أي مهمة `Assess` السبع أو `RAD-023` أو `RAD-073` أو تجميد [S-SHOULDER-Y-6](../../../DECISIONS.md#exam-freeze-current).

## 3. تفصيل المهام وجرد الانحرافات وخريطة الإغلاق

### Commit 1 — إغلاق `RAD-057` ← `done`
دُمج `#280` (`22c1b4b`) و`#281` (`f3b4811`) على `main`؛ نجح `CI` (`53068103465`) و`Deploy Pages` (`53068103522`). الإفادة الصريحة للمالك: `owner phone check on deployed main, 2027-01-01` (EN/AR × داكن/فاتح، بعد إيقاف تغميق المتصفح التلقائي)؛ الوكيل لم يفحص الهاتف، والدمج وحده لا يثبت النشر. سُجّل القرار في [DECISIONS](../../../DECISIONS.md#rad057-closed-assess-prep-owner-2027-01-01) مع إرجاع المرجع إلى [تقرير التلميع](../2026-12/RAD-057_VISUAL_POLISH_2026-12-31.md).

### جرد الانحرافات والجاهزية الفعلية لـ`Assess` على `main` (`f3b4811`)
| المحور | الحالة الفعلية على `main` | الانحراف / الفجوة المكتشفة | الأثر |
|---|---|---|---|
| `#241` و`#242` و`#260` و`#261` | مدمجة جميعًا؛ `44` ترحيلًا في [frontend-schema](../../../../scripts/pages/frontend-schema.json) (`20261015000100`–`20261212000300`)؛ `OwnerDraftInstall` و`RAD-107`/`RAD-108` منجزتان؛ `#262`–`#270` عدّلت `browserBoundaries` فقط (0 SQL) | لا حاجة لإعادة ترحيلات P1–S4 أو v2 على الإنتاج | يمنع إعادة تطبيق SQL سبق الالتزام به |
| [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md) (الأسطر 3، 6، 14، 38، 44، 50، 65، 88) | يصف `#242` كمسودة غير مدمجة؛ يطلب `selfservice-s4-rest-rad085-review-ready.sql` (`837b36db42d4154cd8a5e1bcf7930dc4`) وبصمة `pilot-v1:550d9399...`؛ خطوة 7.3 تحيل لخطة `2026-11-02` (فتحة `a`/Supavisor) | **انحراف عالٍ:** الفحص المرقّى بعد `#261` هو [selfservice-v2-install-rad085-review-ready.sql](../../../../supabase/checks/selfservice-v2-install-rad085-review-ready.sql) (`functions=8c59b49c1d03f6bd61ae929ad5fd6d6e`، `relations=5c45889099a878446fd3a16a9569940f` ثابتة، `selfservice_rest_ready_v1` `21` مسارًا ثابتة) والبصمة الحية **`pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5`**؛ و7.3 يجب أن تطابق `assess_job_b` المباشر (`--no-expiry`)؛ كما يغيب فحصا `RAD-060`/`RAD-062` عن 13–14 | **يحجب P7 الحي** (فشل drift فوري إن استُعمل الفحص القديم) |
| `assess.launch_gate` الحية | لم يُتحقق من إغلاقها بعد فتحها لتجربة `Test 3` ([تقرير RAD-108 §7](../2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md)) | **حرج:** `selfservice-worker-v2-switch.sql` و`rotate-grading-credential.py` يرفضان العمل إن كانت البوابة مفتوحة | يجب فحص/إغلاق `launch_gate` في `P7 1` قبل أي تبديل |
| [MANIFEST.json](../../../../supabase/staged/self-service/MANIFEST.json) و`supabase/staged/` | تطابق SHA-256 **`8/8`** حرفيًا؛ `p1`/`p5` SQL مطابقتان بايتًا لـ`20261105000100`/`000200`؛ `p2-adapter.ts.txt` مستبدلة بـ`adapter.ts`؛ `p5-entry-r1/r2/r3.mjs` مستعملة فعليًا في [build-grading-worker](../../../../scripts/assess/build-grading-worker.mjs) (يحسب بصمات الـ44 ترحيلًا، أخضر في CI `db-rehearsals-workers`)؛ `p4-scheduler.sh`/`p6-inventory.sql` فعالتان | `supabase/staged/{single-student-v2,install-candidate-v2}.sql` مرقّيتان (`20261212000100`/`000200` مع `create or replace`)؛ لا تُعادا | لا تعديل مطلوب لـ`MANIFEST.json` أو ملفاته |
| `RAD-097` (`W4` الخيار C) و`#241` | `#241` و`#242` مدمجتان و`scheduled-worker-image.test.mjs` أخضر في CI؛ الخيار C معتمد سلفًا (`OD3`/`DS-4`) | وصف `RAD-097` في `project-status.md` قديم ("Draft #241 / promotion PR") | المتبقي فقط `R1→R2 (CAS)→R3` حيًا في `P7` |
| `RAD-062` (إفصاح موافقة `P2`) | النص معتمد حرفيًا (`1ebe90a`، [القرار](../../../DECISIONS.md#rad085-owner-approvals-2026-11-02)) ومفعّل (`RAD085_REVIEW_AVAILABLE=true`، `assess-written-2026-11-02-v3`، `messages/{en,ar}.json:2518`) وأُزيل التكرار في `#261` وأُقر في `DS-10` | **لا فجوة كود أو نص**؛ بقي تأكيد القبول الحي لـ`v3` واستيفاء شروط الإطلاق (`D9`) | صفر كود؛ يُستوفى داخل `P7` |
| `RAD-059` و`RAD-060` | `RAD-059`: نافذة 11-05 منجزة جزئيًا؛ `RAD-060`: المرحلة 1 مقبولة (`D8`) | `RAD-059`: 3 بنود حية ناقصة (إيصال تنبيه `P7` الأصلي `≤1/س` + `70%`، رفض الاعتماد القديم `≥120ث`، تمرين البديل البشري `OD7`). `RAD-060`: الإغلاق الحي/التنافس/فقد ACK على إسناد اصطناعي | تُدمج وتُغلق ضمن نافذة `P7` (أو قبول خطر مسجّل لـ`RAD-059`) |

### خريطة الإغلاق المرتّبة بالاعتماديات للمهام السبع
1. **(أ) دفعة التجهيز المحلية قبل نافذة اللابتوب (1 Draft PR توثيق فقط — صفر كود أو SQL):**
   - تحديث [دليل P7](../../../ASSESS_P7_LAPTOP_RUNBOOK.md): حالة ما بعد `#261`، فحص `selfservice-v2-install-rad085-review-ready.sql`، بصمة `29cc2708...`، فحص/إغلاق `launch_gate` بعد `Test 3`، مواءمة خطوة `7.3` لـ`assess_job_b` المباشر (`--no-expiry`)، وضمّ فحصي `RAD-060`/`RAD-062` في الخطوتين `13–14`.
   - تحديث صياغة "Draft #242" في [التصميم](../../../ASSESS_SELF_SERVICE_DESIGN.md) و[عمليات S4](../../../ASSESS_S4_OPERATIONS.md)، وتحديث وصفَي `RAD-097`/`RAD-105` في `project-status.md` (دون تغيير حالتهما أو لمس `MANIFEST.json`).
2. **(ب) نافذة اللابتوب الحية `P7` بقيادة المالك (`≤ 5` ساعات — تستوفي أدلة `RAD-097` و`RAD-059` و`RAD-060` و`RAD-062` و`RAD-105`):**
   - **الخطوات `0–2`:** إذن مكتوب جديد + نسخة [RAD-086](../../../RAD-086_LAPTOP_BACKUP_RUNBOOK.md) حديثة واستعادة معزولة (`baselineAt` جديد) + تشغيل `selfservice-v2-install-rad085-review-ready.sql` وتأكيد إغلاق `launch_gate` + قراءة تسعير GCP وSupabase Usage (`ASSESS_PLAN_LIMIT_BYTES`) وجرد `p6-inventory.sql` و`rad105-simulator-catalogue-count.sql`.
   - **الخطوات `5–7`:** بناء ودفع صور `r1/r2/r3` (Docker لابتوب، [خيار A](../../../DECISIONS.md#assess-push-owner-2026-11-04)) + تبديل ذري بـ`selfservice-worker-v2-switch.sql` وفحص `selfservice-s4-worker-ready.sql` + bucket الشاهد و`p4-scheduler.sh` ثم `pause` فوري + `rotate-grading-credential.py --no-expiry` + إزالة الحجمين غير المركّبين في `assess-worker` وربط `r1` + `ASSESS_PLAN_LIMIT_BYTES` + اختبار رفض الاعتماد القديم (`RAD-059`).
   - **الخطوات `8–10 + 12`:** تفعيل تنبيهَي الفشل المشترك (`≤1/س`) و`70%` وإيصالها الأصلي (`RAD-059`) + فتح البوابة و`LOGIN` واستئناف Scheduler + `R1` و`databaseSize=MEASURED` ← `R2` وإثبات رفض الشاهد بـCAS ← `R3` وتقاعد تصديق `B` (**يستوفي `RAD-097`**).
   - **الخطوات `11، 13، 14`:** تمرين البديل البشري (`OD7`، `RAD-059`) + قبول `v3` الحي (`RAD-062`) + المسارات الثلاثة (`questions`/`mixed`/`full-practical`) عبر Scheduler + `selfservice-notify-install.sql` + إغلاق/تنافس/فقد ACK على إسناد اصطناعي (`RAD-060`) + إيقاف طارئ و`RESUME ASSESS` (**يستوفي `RAD-059`/`060`/`062`/`105`**؛ تليها خطوة `15` امتحان الـ20 بندًا من XLSX المالك بقراره؛ تُغلق المهام في أول commit تالٍ وفق `D2`).
3. **(ج) البوابات الخارجية المستقلة (`RAD-063` و`RAD-056` — لا تُغلق بالبرمجة أو `P7` وحدها):**
   - **`RAD-063`:** شق النسخة الاحتياطية والاستعادة يُستوفى بنسخة `RAD-086` الطازجة في `P7 0.2` ([D3](../../../DECISIONS.md#launch-records-owner-2026-11-03) وتعديل [2026-11-06](../../../DECISIONS.md#assess-self-service-backup-deferred-owner-2026-11-06))؛ أما المراجعات المستقلة (`O108`: المصادر/التراخيص/الطبي/Marker) فتبقى مفتوحة لمراجعين مستقلين قبل الإطلاق العام (`D2`) مع بقاء توقيع المالك لامتحان الـ20 الأول خطرًا معلنًا (`DS-6`/`DS-10`).
   - **`RAD-056` (`review / reviewer`):** تبقى معلّقة حتى شهادة المراجعات المستقلة (`O108`) عبر `RAD-063`.

## 4. التغييرات المشتركة والتوسّع (S-STD-3)
- صفر وحدات مشتركة أو كود منتج/SQL/سكربت عُدّلت في هذه الدفعة.
- الأسقف القائمة لـ`Assess` ومحفزات رفعها: دفعة العامل `20/240s` (العمر المعلق `>15د`)، نافذة `7` أيام (قرار مالك)، ترقيم خادمي `100/200` (بحث خادمي)، فجوة استعادة أقل من نبضة واحدة (`5د`)، نسخ لابتوب موقع واحد (`RAD-086`، عند أول امتحان حقيقي أو عطل)، تسعير GCP غير المتحقق وملاحظة تنبيهات Monitoring (`2027-09-01`)، وحظر الميزات المدفوعة لتقييد المصدر (`COST STOP`).

## 5. الطب والتصحيح وسؤالا AGENTS
- صفر تغيير في الحقائق الطبية أو الدرجات أو صور الأشعة أو الذهبيات أو البصمات.
- **هل تغيّر الحكم؟** لا؛ لم يتغيّر أي حكم تصميمي معتمد أو بوابة إطلاق أو تجميد (`S-SHOULDER-Y-6`). اقتصر القرار على إغلاق `RAD-057` بدليله وفك تأجيل `Assess` للتجهيز والتخطيط فقط.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ جميع روابط الأدلة والقرارات الأصلية في [DECISIONS](../../../DECISIONS.md) و[project-status](../../../project-status.md) وتقارير المراحل السابقة بقيت دون حذف أو إعادة كتابة.

## 6. التحقق والجودة (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | `npm run docs:context` و`--pr` (`280`/`281`/`241`/`242`/`260`/`261`) + `gh` | جميعها `MERGED`؛ `main` `f3b4811` أخضر (`CI 53068103465`، `Deploy 53068103522`) |
| Verified | `pilot-schema-gate.mjs --print-marker` | `pilot-v1:29cc2708ef5cc61b3079f5bcebd13e61193b5ed67d33affe8181a8cd6b6749d5` |
| Verified | `sha256sum` لـ`MANIFEST.json` والترحيلات | تطابق `8/8` في `MANIFEST.json`؛ تطابق بايتي لـ`p1`/`p5` مع `20261105000100`/`000200` |
| Verified | Commit 1: `docs:sync` مرتان + `docs:check` + `status:check` | التحديث الأول: `1 file(s)` (`project-status.md`)؛ الثاني: `0 file(s)`؛ `0 errors, 17 review warnings`؛ `status:check OK` |
| Verified | Commit 2: `docs:sync` مرتان + `docs:check` + `status:check` + `git diff --check` + `status:summary -- --pending` | يُثبَت نهائيًا قبل الدفع: `README.md` فقط، `0` أخطاء/`0` تحذيرات جديدة، وإزالة `RAD-057` (`3/115` معلقة) |
| Inferred | تشغيل `selfservice-s4-rest-rad085-review-ready.sql` بعد `#261` | سيفشل باختلاف البصمة (`837b36db...` ≠ `8c59b49c...`)؛ ويبقى تسعير GCP المجاني غير مؤكد حتى فحص الكونسول في `P7` |
| Not run (reason) | بناء التطبيق و`npm run check` وVitest ومتصفح Playwright/axe | دفعة توثيق فقط وفق `AGENTS.md` |
| Not run (reason) | أي SQL حي أو فحص `launch_gate` أو GCP/Secret Manager/Scheduler/XLSX | خارج نطاق هذه الدفعة المخططة |
| Not run (reason) | فحص الهاتف من الوكيل | أجراه المالك على `main` المنشور (`2027-01-01`) |

## 7. البنود المفتوحة
- حالة `assess.launch_gate` الحية بعد `Test 3` غير متحققة (`RAD-108 §7`).
- مهام `Assess` السبع العالقة: `RAD-105`، `RAD-059`، `RAD-060`، `RAD-062`، `RAD-097`، `RAD-063`، `RAD-056`.
- بنود قائمة دون مساس: `RAD-023`، `RAD-073`، `S-SHOULDER-Y-6`، ملاحظة `RAD-064` (`Manage targets`)، وطلبات Dependabot غير ذات الصلة (`#275`/`#276`).

<a id="owner-decisions"></a>
## 8. قائمة قرارات المالك الموحّدة وبرومبت الجلسة القادمة
1. **`RAD-097` (`W4`):** الاستمرار على **الخيار C** المعتمد (`R1→R2→R3` عبر GCS، مدمج وجاهز) أم التراجع إلى **الخيار B** (تصديق يدوي كل 48 ساعة)؟ *(التوصية: C)*.
2. **`RAD-059` (البنود الـ3 المتبقية):** تنفيذها حيًا في `P7` أم قبول بعضها خطرًا مسجّلًا: (أ) إيصال تنبيه Monitoring الأصلي (`≤1/س` + `70%`)، (ب) رفض الاعتماد القديم `≥120ث`، (ج) تمرين البديل البشري (`OD7`)؟ *(التوصية: تنفيذ الثلاثة في `P7`)*.
3. **`RAD-062` (إفصاح `P2`):** هل يكفي نص `assess-written-2026-11-02-v3` المعتمد والمفعّل حاليًا مع تأكيد قبول حساب اصطناعي له في `P7` (صفر كود) أم يلزم تعديل نصي؟ *(التوصية: كافٍ، صفر كود)*.
4. **تقييد المصدر (`P7 12.4`) وبدء دفعة التحديث:** (أ) إبقاء TLS المباشر ودور الـ5 وظائف خطرًا مقبولًا مجانًا أم جرد نطاق IPv6 لـ`radlab-egress` قراءة فقط داخل `P7` (مع بقاء NAT/IPv4 `COST STOP`)؟ (ب) الإذن بدفعة توثيق قصيرة لتحديث دليل `P7` وملاحقه قبل فتح النافذة؟ *(التوصية: إبقاء المجاني/جرد IPv6 قراءة فقط + البدء فورًا بدفعة التحديث)*.

**برومبت الجلسة القادمة:**
> اقرأ `AGENTS.md` ثم `npm run docs:context` و`npm run status:summary` وتقرير `docs/archive/reports/2027-01/ASSESS_READINESS_AUDIT_2027-01-01.md`. سجّل إجابات المالك على القرارات الأربعة في `docs/DECISIONS.md`، ثم نفّذ دفعة توثيق فقط (Draft PR، صفر كود/SQL/عمليات حية) لتحديث `docs/ASSESS_P7_LAPTOP_RUNBOOK.md` ومواءمة `docs/ASSESS_SELF_SERVICE_DESIGN.md` و`docs/ASSESS_S4_OPERATIONS.md` وتصحيح وصفَي `RAD-097`/`RAD-105` في `docs/project-status.md` (دون إغلاق مبكر) وتحديث `docs/HANDOFF.md`؛ اجعل الفحص `selfservice-v2-install-rad085-review-ready.sql` والبصمة `pilot-v1:29cc2708...` وفحص/إغلاق `launch_gate` قبل الخطوة 5 ومواءمة 7.3 وفحصي `RAD-060`/`RAD-062` في 13–14. لا تعدّل `MANIFEST.json` أو الكود أو SQL أو تفتح نافذة `P7` الحية.

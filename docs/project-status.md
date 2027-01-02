# حالة مشروع RAD-LAB

> **هذا الملف هو المصدر الموحّد للحالة الحالية** (يحدّثه Claude Code وCodex ضمن جلسات العمل، ويُعرض لاحقاً في Obsidian).
> التنسيق وقواعد التحديث: [`status-format.md`](status-format.md). الفحص: `npm run status:check`.
> الحقول الثابتة (أسماء المفاتيح وقيم `status` و`priority`) بالإنجليزية لسهولة القراءة الآلية؛ العناوين والأوصاف بالعربية.

ملخص الحالة ذو البنود الخمسة في [HANDOFF](HANDOFF.md#ملخص-الحالة).

## البيانات الحالية (قابلة للقراءة الآلية)

<!-- STATUS-DATA:BEGIN -->
```json
{
  "project": "RAD-LAB",
  "format_version": "1.2",
  "revision": 495,
  "updated_at": "2027-01-02T03:58:00.000Z",
  "timezone": "Asia/Amman",
  "next_id": "RAD-119",
  "tasks": [
    {
      "id": "RAD-001",
      "title": "محاكي Chest PA الأساسي ومعاينة النشر (الجلسات 1–6)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: محاكي Chest PA الأساسي ومعاينة النشر؛ [الدليل](archive/status-archive.md#rad-001).",
      "source_ref": "docs/ENGINE_GUIDE.md (Medical evidence, scoring and rendering؛ Pilot, hosting and runtime)؛ docs/archive/sessions/session-2-positioning.md، docs/archive/sessions/session-3-technique.md، docs/archive/sessions/session-4-radiograph-renderer.md، docs/archive/sessions/session-5-qa.md؛ docs/DEPLOYMENT.md",
      "completion_evidence": "الكود والاختبارات والبيانات في main؛ توثيق الجلسات؛ مصفوفة QA الموثّقة في docs/archive/sessions/session-5-qa-matrix.md؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS. (لا يثبت هذا نشر المعاينة فعلياً: انظر RAD-024.)"
    },
    {
      "id": "RAD-002",
      "title": "فصل ExamDefinition عن CaseDefinition (الجلسة 7)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: فصل ExamDefinition عن CaseDefinition؛ [الدليل](archive/status-archive.md#rad-002).",
      "source_ref": "docs/ROADMAP_SESSIONS.md (Session 7 'DONE in part')؛ docs/archive/sessions/session-7-engine-generalisation.md؛ DECISIONS.md S7-1…S7-4",
      "completion_evidence": "اختبار التوصيف المقارِن بايتاً ببايت src/features/qa/characterisation.test.ts مع scripts/qa/characterisation/*؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-003",
      "title": "محاذاة بيانات المريض لصورة الأساس (D7، الجلسة 8)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: محاذاة بيانات المريض لصورة الأساس؛ [الدليل](archive/status-archive.md#rad-003).",
      "source_ref": "docs/archive/sessions/session-8-demographics-alignment.md؛ DECISIONS.md D7 (و O1 المحسومة)",
      "completion_evidence": "اختبار src/features/qa/demographics-independence.test.ts واختبار التوصيف؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-004",
      "title": "هيكل المنصة: الكتالوج وصفحة الفحص ومسار Practice (الجلسة 9)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: هيكل المنصة؛ [الدليل](archive/status-archive.md#rad-004).",
      "source_ref": "docs/ROADMAP_SESSIONS.md (Session 9)؛ DECISIONS.md D1, D2؛ docs/adr/ (ADR-0011)؛ docs/PLATFORM_ARCHITECTURE.md",
      "completion_evidence": "اختبار تزامن روابط legacy مع public/_redirects ضمن مجموعة الاختبارات؛ فحص axe/QA حسب مصفوفة الجلسة؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-005",
      "title": "مراجع Chest Lateral وChest AP ومكتبة المصادر (الجلستان 10 و10b)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مراجع Chest Lateral وChest AP ومكتبة المصادر؛ [الدليل](archive/status-archive.md#rad-005).",
      "source_ref": "docs/ROADMAP_SESSIONS.md (Sessions 10, 10b)؛ docs/sources/REGISTER.md؛ docs/archive/analysis/SESSION_11_NEEDS_SUMMARY.md؛ DECISIONS.md S10-1…S10-5، S10b-1…S10b-26",
      "completion_evidence": "الملفات موجودة ومدموجة في main (docs/RAD-LAB_Medical_Reference_*.md، docs/sources/*.md). إنجاز توثيقي: لا يثبت صحة القيم الطبية (انظر RAD-019)."
    },
    {
      "id": "RAD-006",
      "title": "تعميم المحرك (الجلسة 11): آليات اختيارية دون تغيير Chest PA",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: تعميم المحرك؛ [الدليل](archive/status-archive.md#rad-006).",
      "source_ref": "docs/archive/sessions/session-11-generalisation.md؛ DECISIONS.md S11-1…S11-4؛ docs/ENGINE_GUIDE.md (Architecture and optional mechanisms)",
      "completion_evidence": "اختبار التوصيف وscripts/qa/golden دون تغيير؛ اختبارات generalisation.test.ts؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-007",
      "title": "تحديث تسجيل Chest PA (S11b وS11c): kV وSID والعلامة واتجاه التدوير",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تحديث تسجيل Chest PA؛ [الدليل](archive/status-archive.md#rad-007).",
      "source_ref": "DECISIONS.md S11b-1، S11c-1، S11c-2 (و O12 المغلقة)؛ docs/ROADMAP_SESSIONS.md (Session 11b — سطر 'PARTLY DONE' قديم، انظر RAD-025)",
      "completion_evidence": "اختبارات التسجيل والتدوير في المستودع؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-008",
      "title": "فحص Chest Lateral (الجلسة 12)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: فحص Chest Lateral؛ [الدليل](archive/status-archive.md#rad-008).",
      "source_ref": "docs/archive/sessions/session-12-chest-lateral.md؛ DECISIONS.md S12-1…S12-11؛ docs/ROADMAP_SESSIONS.md (Session 12 status)",
      "completion_evidence": "اختبارات الفحص والحالة ومصفوفة lateral-audit؛ بقاء الحارس scripts/qa/characterisation لـ Chest PA دون تغيير؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-009",
      "title": "فحص Chest AP supine (الجلسة 13)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: فحص Chest AP supine؛ [الدليل](archive/status-archive.md#rad-009).",
      "source_ref": "docs/archive/sessions/session-13-chest-ap.md؛ DECISIONS.md S13-1…S13-7؛ docs/ENGINE_GUIDE.md (Existing exam limits)",
      "completion_evidence": "اختبارات الفحص وscripts/qa/ap-audit.mjs؛ PA وLateral دون تغيير بايتياً حسب docs/archive/sessions/session-13-chest-ap.md؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-010",
      "title": "إعادة تصميم مشاهد الصدر (S13b) ووصفة الفحص (S13c)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: إعادة تصميم مشاهد الصدر ووصفة الفحص؛ [الدليل](archive/status-archive.md#rad-010).",
      "source_ref": "docs/archive/sessions/session-13b-scene-design.md؛ docs/exam-recipe.md؛ DECISIONS.md S13b-1, S13c-1",
      "completion_evidence": "اختبار scene-style.test.ts (تباين ≥ 3:1) وحارس scene-dom؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-011",
      "title": "تعميم للأطراف بلا تغيير سلوكي (S14-0) ومعيار صياغة الجلسات (S-STD)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تعميم للأطراف بلا تغيير سلوكي ومعيار صياغة الجلسات؛ [الدليل](archive/status-archive.md#rad-011).",
      "source_ref": "docs/archive/sessions/session-14-limbs-generalisation.md؛ DECISIONS.md S-STD-1، S-STD-2",
      "completion_evidence": "اختبار src/features/qa/scene-dom.test.ts مع scripts/qa/scene-dom/hashes.json؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-012",
      "title": "فحوص wrist-pa وwrist-lateral (S14.1)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: فحوص wrist-pa وwrist-lateral؛ [الدليل](archive/status-archive.md#rad-012).",
      "source_ref": "docs/RAD-LAB_Medical_Reference_Wrist.md؛ DECISIONS.md S14.1-3، S14.1b-1، S14.1c-1…S14.1c-8؛ docs/ROADMAP_SESSIONS.md (S14.1c PR #23)",
      "completion_evidence": "اختبارات الفحصين وscene-dom-wrist.test.ts مع wrist-hashes.json؛ scripts/qa/wrist-audit.mjs؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-013",
      "title": "فحوص hand-pa وhand-lateral (S14.2b)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: فحوص hand-pa وhand-lateral؛ [الدليل](archive/status-archive.md#rad-013).",
      "source_ref": "docs/archive/sessions/session-14.2b-hand.md؛ docs/RAD-LAB_Medical_Reference_Hand.md؛ DECISIONS.md S14.2-6…S14.2-11",
      "completion_evidence": "scene-dom-hand.test.ts مع hand-hashes.json؛ scripts/qa/hand-audit.mjs؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-014",
      "title": "فحوص elbow-ap وelbow-lateral (S14.3)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: فحوص elbow-ap وelbow-lateral؛ [الدليل](archive/status-archive.md#rad-014).",
      "source_ref": "docs/archive/sessions/session-14.3-elbow.md؛ docs/RAD-LAB_Medical_Reference_Elbow.md؛ DECISIONS.md S14.3-5…S14.3-12",
      "completion_evidence": "scene-dom-elbow.test.ts مع elbow-hashes.json؛ scripts/qa/elbow-audit.mjs؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-015",
      "title": "فحوص knee-ap وknee-lateral وfoot-ap وfoot-oblique وankle-ap وankle-lateral (S14.4 وS14.5)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: فحوص knee-ap وknee-lateral وfoot-ap وfoot-oblique وankle-ap وankle-lateral؛ [الدليل](archive/status-archive.md#rad-015).",
      "source_ref": "docs/archive/sessions/session-14.4-knee-foot.md؛ docs/archive/sessions/session-14.5-ankle.md؛ DECISIONS.md S14.4-1…S14.4-18، S14.5-1…S14.5-13",
      "completion_evidence": "scene-dom-lower-limb.test.ts وscene-dom-ankle.test.ts مع ملفات التجزئة الخاصة بكل فحص؛ scripts/qa/lower-limb-audit.mjs وankle-audit.mjs؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-016",
      "title": "جولتا الوضوح البصري للأطراف (S-VIS-1a وS-VIS-1b)",
      "status": "done",
      "priority": "low",
      "description": "أُنجز: جولتا الوضوح البصري للأطراف؛ [الدليل](archive/status-archive.md#rad-016).",
      "source_ref": "DECISIONS.md S-VIS-1-1…S-VIS-1-5، S-VIS-1b-1…S-VIS-1b-9؛ docs/ROADMAP_SESSIONS.md؛ سجل git (دمج PR #28 وPR #30)",
      "completion_evidence": "دمج PR #28 وPR #30 في main؛ تحديث حراس scene-dom بموافقة المالك (S-VIS-1-5، S-VIS-1b-9)؛ تحقق آلي: npm run check (typecheck وlint وvitest: 59 ملفاً، 1583 اختباراً ناجحاً) على المراجعة 4118326 في جلسة RAD-STATUS."
    },
    {
      "id": "RAD-017",
      "title": "قرارات بيانات مفتوحة عند المالك: موضع علامة hand-PA (O55/O74)، اتجاه لوحة elbow-lateral (O52)، ملف foot (O59)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: قرارات بيانات مفتوحة عند المالك؛ [الدليل](archive/status-archive.md#rad-017).",
      "source_ref": "DECISIONS.md O55، O74، O52، O59 وS-VIS-1b-7/9؛ docs/DECISIONS.md#owner-data-decisions-2026-10-24",
      "completion_evidence": "docs/DECISIONS.md#owner-data-decisions-2026-10-24 (قرار المالك 2026-10-24، يحيل إلى سجلات O55/O74/O52/O59 الأصلية). توثيق فقط؛ لا تغيير كود أو بيانات أو بصمات أو درجات."
    },
    {
      "id": "RAD-018",
      "title": "متابعة رخص الصور وحدود الدليل قبل الإصدار",
      "status": "done",
      "priority": "high",
      "description": "أُغلقت متابعة رخص الصور بعد توثيق شروط NIH الأولية (RAD-038)؛ [القرار](DECISIONS.md#debt-closures-2026-12-26).",
      "source_ref": "DECISIONS.md O100/O101/O16/O65/O77؛ docs/ASSET_LICENCE_AUDIT_2026-10-15.md؛ docs/ASSET_PROVENANCE_AND_LICENSES.md؛ docs/DECISIONS.md#debt-closures-2026-12-26",
      "completion_evidence": "أدلة Commons مقبولة في O100 (2026-10-15)، وأُغلقت A-038 في RAD-032، وتوثّقت شروط NIH الأولية لـ A-008 في 2026-12-26 عبر FAQ_CHESTXRAY.pdf Q04 (RAD-038 وdocs/DECISIONS.md#debt-closures-2026-12-26). تبقى المراجعة التجارية النهائية في RAD-023."
    },
    {
      "id": "RAD-019",
      "title": "مراجعة القيم المؤقتة والنص العربي (O5)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مراجعة القيم المؤقتة والنص العربي؛ [الدليل](archive/status-archive.md#rad-019).",
      "source_ref": "docs/DECISIONS.md#rad019-owner-review-2026-10-25؛ docs/DECISIONS.md#review-closure-owner-2026-10-22؛ docs/RAD-019_AI_ASSISTED_REVIEW_2026-10-22.md",
      "completion_evidence": "قرار المالك2026-10-25: docs/DECISIONS.md#rad019-owner-review-2026-10-25؛ دليل الإغلاق السابق ومراجعة2026-10-22 محفوظان. لا مصادقة سريرية أو اعتماد جديد للصور/التراخيص، ولا إزالةprovisional/educational."
    },
    {
      "id": "RAD-020",
      "title": "متغيرات Chest AP المؤجلة: erect/semi-erect، تسمية SID، كاسيت أفقي والتعريض اليدوي",
      "status": "deferred",
      "priority": "low",
      "description": "بقية O18/O19: وضعيات AP erect/semi-erect، تسمية SID والوضعية على الصورة، الكاسيت الأفقي وبناء المريض، فرض manual وعرض الإسقاط الخاطئ. صفحة الاعتمادات منفذة في RAD-045؛ لا تعاد هنا. قيمة manual الافتراضية لا تعني منع AEC؛ التنفيذ مؤجل.",
      "source_ref": "DECISIONS.md O9، O18، O19، S10b-12؛ docs/archive/sessions/session-13-chest-ap.md (البنود غير المنفّذة)",
      "defer_reason": "لم يطلب المالك جدولتها؛ تجميد الفحوص/الصور وتأجيل البرمجة باقيان. الاعتمادات مكتملة في RAD-045، لا ضمن المتبقي."
    },
    {
      "id": "RAD-021",
      "title": "نقل الكود إلى modalities/xray/* وإخراج المستهلكين من RadCase (مؤجَّل منذ S7/S11)",
      "status": "deferred",
      "priority": "low",
      "description": "ما زال RadCase عرض توافق، ولا يوجد src/modalities. يبقى مؤجلاً حتى يحتاجه فحص أو نمط جديد فعلاً، وإن احتيج يأتي بعد جلسة تعميم الأطراف العليا (CLN-016/017/025/028) لا قبلها، كي لا تُعاد هيكلة الملفات نفسها مرتين (البند 7).",
      "source_ref": "DECISIONS.md S7-2، S7-4؛ docs/archive/analysis/SESSION_11_NEEDS_SUMMARY.md (صفوف deferred)؛ docs/archive/sessions/session-11-generalisation.md؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22",
      "defer_reason": "قاعدة الثلاثة (rule of three): لا حاجة ملموسة؛ التغيير كبير ويصعب إثبات عدم تغيّر السلوك فيه."
    },
    {
      "id": "RAD-022",
      "title": "فحوص X-ray v1 المتبقية: abdomen ثم head ثم spine (مرجع أولًا)",
      "status": "deferred",
      "priority": "medium",
      "description": "الحوض مكتمل في RAD-028/030. الباقي abdomen ثم head ثم spine، بمرجع وNeeds مدموجين قبل الكود؛ لا يبدأ مع تجميد الصور والفحوص الجديدة. CT/MRI/US في v2؛ الترتيب التاريخي ليس إذن تنفيذ.",
      "source_ref": "DECISIONS.md S12-12، S10-2، S-SHOULDER-Y-6؛ docs/exam-recipe.md؛ docs/ROADMAP_SESSIONS.md",
      "defer_reason": "قرار المالك S-SHOULDER-Y-6 يجمّد الفحوص والصور الجديدة؛ لا استئناف دون رفع التجميد صراحةً."
    },
    {
      "id": "RAD-023",
      "title": "تحضير الإصدار: لافتة المعاينة، تدقيق الرخص التجاري، صفحة الاعتمادات، قراءة المصادر المتبقية",
      "status": "done",
      "priority": "low",
      "description": "أُغلقت بقرار المالك 2027-01-02 مع إبقاء حدود noindex/Access/A-008/O100/O4/O26 معلنة؛ الدليل في completion_evidence.",
      "source_ref": "DECISIONS.md S12-12، O4، O10، O26، S10b-20؛ docs/ENGINE_GUIDE.md (Pilot, hosting and runtime — لا تُزل اللافتة دون قرار المالك)؛ DECISIONS.md#rad072-3-owner-2026-10-24؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/DECISIONS.md#credits-nih-rad023-2026-12-30؛ docs/archive/reports/2027-01/ACTIVE_TASKS_READINESS_2027-01-01.md؛ docs/DECISIONS.md#rad023-close-rad073-defer-owner-2027-01-02؛ docs/archive/reports/2027-01/RAD-023_RAD-073_OWNER_DECISIONS_2027-01-02.md",
      "done_when": "صفوف الفئة (ب) في تدقيق2026-11-02 (D7): اللافتة بقرار، NIH، O4، O26، Cloudflare Access، الرخص التجارية، Code Health.",
      "completion_evidence": "أُنجزت RAD-045 وRAD-038 (#274/#277) وCode Health (RAD-094/096/113)؛ وفي 2027-01-02 اعتمد المالك إزالة اللافتة (D1/D2) وتنظيف بقايا نصها، وإبقاء noindex وCloudflare Access معطّلًا مع إعلان O104 وA-008 (NIH Q04) وO100 وO4/O26 حتى الإطلاق العام (docs/DECISIONS.md#rad023-close-rad073-defer-owner-2027-01-02)."
    },
    {
      "id": "RAD-024",
      "title": "حالة نشر المعاينة الخاصة (Cloudflare Pages وZero Trust Access)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: حالة نشر المعاينة الخاصة؛ [الدليل](archive/status-archive.md#rad-024).",
      "source_ref": "docs/DEPLOYMENT.md؛ .github/workflows/deploy-pages.yml؛ docs/archive/planning/ROADMAP-until-2026-10-16.md (Gate G0)؛ https://github.com/omarhleeq-dotcom/RAD-LAB/actions/runs/39074999369؛ DECISIONS.md#rad072-3-owner-2026-10-24",
      "completion_evidence": "قرار المالك 2026-10-24 (DECISIONS.md#rad072-3-owner-2026-10-24) ونجاح Deploy Pages (run39074999369)؛ عزل RLS مراجَع في RAD-041/RAD-056. إعادة النظر في Access قبل الإصدار التجاري مسجلة في RAD-023."
    },
    {
      "id": "RAD-025",
      "title": "مواءمة صياغة ROADMAP_SESSIONS.md وDECISIONS.md مع الحالة المدموجة",
      "status": "done",
      "priority": "low",
      "description": "أُنجز: مواءمة صياغة ROADMAP_SESSIONS.md وDECISIONS.md مع الحالة المدموجة؛ [الدليل](archive/status-archive.md#rad-025).",
      "source_ref": "PR #82؛ docs/archive/reports/2026-10/DOCS_WORKFLOW_REPORT.md؛ docs/archive/reports/2026-10/DOCS_ARCHIVE_2_REPORT.md؛ AGENTS.md؛ docs/DECISIONS.md S-DOCS-WORKFLOW-1",
      "completion_evidence": "دُمج PR #82 في main عند 015ac5999b9aa1223e43cec7fcac5c6b542cf5de بتاريخ 2026-10-17؛ أكدت GitHub API الدمج ومطابقة شجرة main لرأس12041dc. نجح CI246 وDeploy238 على الرأس نفسه؛ التقارير توثق حفظ القواعد والمعرّفات."
    },
    {
      "id": "RAD-026",
      "title": "فحص تحذير lint غير المتحقَّق منه في scripts/qa/wrist-audit.mjs (O38)",
      "status": "done",
      "priority": "low",
      "description": "أُنجز: فحص تحذير lint غير المتحقَّق منه في scripts/qa/wrist-audit.mjs؛ [الدليل](archive/status-archive.md#rad-026).",
      "completion_evidence": "npm run lint نظيف (0 تحذير) بعد حذف السطر؛ npm run check: 67 ملفًا/1646 اختبارًا ناجحًا؛ لا يثبت أي شيء عن صحة تدقيق wrist-audit في المتصفح (لم يُعد تشغيله).",
      "source_ref": "DECISIONS.md O38؛ ناتج npm run lint في جلسة RAD-STATUS"
    },
    {
      "id": "RAD-027",
      "title": "مرجع Forearm AP + Lateral وقسم Needs فقط",
      "status": "deferred",
      "priority": "high",
      "description": "مرجع الساعد AP/Lateral لم يُكتب؛ O37 لغياب الصور المناسبة باقٍ. تأجيل الساعد وتجميد الصور والفحوص الجديدة حاكمان الآن؛ توفر Bontrager لا يرفع التجميد. عند رفعه الترتيب: هذا المرجع مدموجًا (S10-2) ← جلسة تعميم الأطراف العليا (CLN-016/017/025/028) ← فحص forearm (البند 7).",
      "source_ref": "DECISIONS.md O37، S10-2، S-SHOULDER-Y-6؛ docs/archive/sessions/session-continuity-2026-10-15.md؛ S-PELVIS-REF-1؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22",
      "defer_reason": "تأجيل الساعد مسجل في O37، وقرار المالك S-SHOULDER-Y-6 يجمّد الصور والفحوص الجديدة."
    },
    {
      "id": "RAD-028",
      "title": "مرجع Pelvis AP وقسم Needs",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مرجع Pelvis AP وقسم Needs؛ [الدليل](archive/status-archive.md#rad-028).",
      "source_ref": "docs/RAD-LAB_Medical_Reference_Pelvis_AP.md؛ docs/archive/sessions/session-pelvis-ap-reference-2026-10-15.md؛ DECISIONS.md S-PELVIS-REF-1/2؛ PR #33",
      "completion_evidence": "PR #33 مدموج في main عند f531a660c3a184677bb82807e6e06158a3a48857؛ المرجع وNeeds وقرارات S-PELVIS-REF-1/2؛ تحقق Git/API 2026-10-15."
    },
    {
      "id": "RAD-029",
      "title": "صورة Pelvis AP المنظفة من marker — مادة مراجعة",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: صورة Pelvis AP المنظفة من marker — مادة مراجعة؛ [الدليل](archive/status-archive.md#rad-029).",
      "source_ref": "docs/ASSET_PROVENANCE_AND_LICENSES.md A-034/A-035؛ scripts/derive-pelvis-baseline.py؛ DECISIONS.md O84؛ PR #33؛ DECISIONS.md#rad072-3-owner-2026-10-24",
      "completion_evidence": "قرار المالك 2026-10-24 (DECISIONS.md#rad072-3-owner-2026-10-24) بعد فحصه الصورة على الهاتف؛ التنظيف: scripts/derive-pelvis-baseline.py وPR #33."
    },
    {
      "id": "RAD-030",
      "title": "تنفيذ Pelvis AP مستلقٍ بنهج الفحوص السابقة",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: تنفيذ Pelvis AP مستلقٍ بنهج الفحوص السابقة؛ [الدليل](archive/status-archive.md#rad-030).",
      "source_ref": "DECISIONS.md S-PELVIS-1-1…5؛ docs/archive/sessions/session-pelvis-ap-implementation.md؛ PR #34",
      "completion_evidence": "راجع المالك الفرع وأعلن دمجه؛ GitHub يؤكد دمج PR #34 في 2026-10-15T07:43:19Z بالـcommit 8ba28769a9b870cef9f7cab835af8cafd1b4083a على main. QA التنفيذ الموثقة: typecheck/lint (O38 فقط)، 63 ملفًا/1629 اختبارًا، build، حارس scene-dom للحوض، 84 فحص متصفح/axe EN/AR و648 حالة تسميات ناجحة. الفحوص الـ15 السابقة دون تغيير. لم تُعد اختبارات التطبيق في تحديث التوثيق."
    },
    {
      "id": "RAD-031",
      "title": "مرجع الكتف Grashey وNeeds قبل الكود",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مرجع الكتف Grashey وNeeds قبل الكود؛ [الدليل](archive/status-archive.md#rad-031).",
      "source_ref": "توجيه المالك 2026-10-15؛ DECISIONS.md S-SHOULDER-REF-1؛ docs/RAD-LAB_Medical_Reference_Shoulder_Grashey.md؛ docs/archive/sessions/session-shoulder-grashey-reference-2026-10-15.md؛ PR #36",
      "completion_evidence": "PR #36 مدموج في main بيد المالك (merged_by omarhleeq-dotcom) في 2026-10-15T08:18:35Z عند الـcommit 91f0bc43247a2c955f1ff2c0c43e61b9707270ff؛ تحقق GitHub API وgit (HEAD = origin/main) في 2026-10-15. المرجع وNeeds وقرار S-SHOULDER-REF-1؛ توثيق فقط."
    },
    {
      "id": "RAD-032",
      "title": "مطابقة صورة الكتف وترخيصها وملاءمتها",
      "status": "done",
      "priority": "high",
      "description": "حُسمت رخصة وهوية A-038 وأُغلقت للاستخدام التعليمي بقرار المالك؛ [القرار](DECISIONS.md#owner-closures-2026-12-25).",
      "source_ref": "DECISIONS.md S-SHOULDER-2-1/2-2، S-SHOULDER-3-4؛ O87/O91؛ ASSET_PROVENANCE A-037/A-038؛ مرجع Shoulder Grashey §8.8 و§12.1–12.2؛ docs/archive/sessions/session-shoulder-grashey-settlement-2026-10-15.md؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "completion_evidence": "رخصة CC0 1.0 وهوية A-037/A-038 موثّقتان بـSHA-1 في 2026-10-15 (S-SHOULDER-2-1). أغلق المالك المهمة في 2026-12-25 (docs/DECISIONS.md#owner-closures-2026-12-25) للاستخدام التعليمي الحالي دون مراجعة أشعة خارجية أو مصادقة سريرية؛ تبقى حدود O91 وeducational-simplification معلنة."
    },
    {
      "id": "RAD-033",
      "title": "تنفيذ Shoulder Grashey (قائم)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تنفيذ Shoulder Grashey؛ [الدليل](archive/status-archive.md#rad-033).",
      "completion_evidence": "دمج PR #40 في main (commit e7cbc85)؛ QA التنفيذ في docs/archive/sessions/session-shoulder-grashey-implementation-2026-10-15.md (استُعيد نصه بعد أن أُفرغ في دمج f7b36fd؛ جلسة استعادة السجل). لا يثبت الصحة الطبية.",
      "source_ref": "DECISIONS.md S-SHOULDER-3-1…5/O88/O95/O96؛ docs/archive/sessions/session-shoulder-grashey-implementation-2026-10-15.md؛ docs/RAD-LAB_Medical_Reference_Shoulder_Grashey.md §12"
    },
    {
      "id": "RAD-034",
      "title": "مرجع Shoulder Y وNeeds من Bontrager دون كود",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مرجع Shoulder Y وNeeds من Bontrager دون كود؛ [الدليل](archive/status-archive.md#rad-034).",
      "source_ref": "توجيه المالك 2026-10-15؛ DECISIONS.md S-SHOULDER-Y-REF-1؛ docs/RAD-LAB_Medical_Reference_Shoulder_Y.md؛ docs/archive/sessions/session-shoulder-y-reference-2026-10-15.md؛ PR #38",
      "completion_evidence": "أعلن المالك دمج الدوكس؛ GitHub وGit يؤكدان دمج PR #38 في 2026-10-15T08:53:49Z بالـcommit 5821c4ec31a231529eb230d26f9f7e7b219fb0db. مرجع Shoulder_Y وأقسام Needs الثمانية وسجل الجلسة مدموجة؛ نجحت فحوص Markdown/89 رابطًا محليًا/الأسوار وفحص الحالة والانتقال وgit diff. لا يثبت ذلك الصحة الطبية أو ملاءمة الصورة أو تنفيذ الفحص."
    },
    {
      "id": "RAD-035",
      "title": "ملاءمة صورة Shoulder Y ومطابقة الأصل قبل اعتماده",
      "status": "deferred",
      "priority": "high",
      "description": "أصل Y فُحص ولم يُعتمد ولم يُستورد؛ لا عمل حتى يقدّم المالك صورة نظيفة مرخّصة.",
      "defer_reason": "قرار المالك 2026-10-15: تأجيل Shoulder Y لأن الصورة غير معتمدة؛ إيقاف رفع الصور والفحوص الجديدة والتركيز على بقية جوانب المشروع.",
      "source_ref": "DECISIONS.md S-SHOULDER-Y-2/Y-3/O92؛ S-SHOULDER-Y-REF-2؛ مرجع Shoulder Y §8.8؛ رابط Commons المرسل من المالك"
    },
    {
      "id": "RAD-036",
      "title": "Shoulder Y — بوابتا الصورة والنموذج (توقف قبل الكود)",
      "status": "deferred",
      "priority": "medium",
      "description": "Shoulder Y مؤجل؛ لم يُبنَ شيء. تُعاد البوابتان فقط إذا توفرت صورة نظيفة مرخّصة وطلب المالك استئنافه.",
      "defer_reason": "قرار المالك 2026-10-15: تأجيل Shoulder Y لأن الصورة غير معتمدة؛ إيقاف رفع الصور والفحوص الجديدة والتركيز على بقية جوانب المشروع.",
      "source_ref": "docs/RAD-LAB_Medical_Reference_Shoulder_Y.md §12؛ DECISIONS.md S-SHOULDER-Y-1…5، O92/O94/O97؛ docs/archive/sessions/session-shoulder-y-gates-2026-10-15.md"
    },
    {
      "id": "RAD-037",
      "title": "مراجعة جودة تنفيذ فحص الحوض (pelvis-ap-supine)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مراجعة جودة تنفيذ فحص الحوض؛ [الدليل](archive/status-archive.md#rad-037).",
      "source_ref": "DECISIONS.md O98؛ docs/archive/sessions/session-pelvis-ap-implementation.md؛ قول المالك في المحادثة 2026-10-15؛ DECISIONS.md#rad072-3-owner-2026-10-24؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #118/#119؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-038",
      "title": "شروط NIH لصورة Chest AP (A-008) قبل الإصدار",
      "status": "done",
      "priority": "high",
      "description": "قُرئت شروط NIH الأولية لـ A-008 (FAQ Q04) ووثّقت مع حدودها؛ [القرار](DECISIONS.md#debt-closures-2026-12-26).",
      "source_ref": "DECISIONS.md O101، O16؛ docs/ASSET_LICENCE_AUDIT_2026-10-15.md §6؛ docs/ASSET_PROVENANCE_AND_LICENSES.md A-008؛ docs/DECISIONS.md#debt-closures-2026-12-26",
      "completion_evidence": "قراءة مباشرة في 2026-12-26 لـ FAQ_CHESTXRAY.pdf (file/249502714403، SHA-256 d23f3aa7…10c81d) وREADME/LOG من nihcc.app.box.com/v/ChestXray-NIHCC: Q04 استخدام غير مقيد مع الإسناد الثلاثي القائم في credits.ts وعدم إعادة التعريف. ليست رخصة SPDX/CC رسمية، وبقيت المراجعة التجارية ووسم credits.ts في RAD-023 (docs/DECISIONS.md#debt-closures-2026-12-26)."
    },
    {
      "id": "RAD-039",
      "title": "خطة المنصة التجريبية ووثيقة القرار (حسابات، محاولات، ملاحظات)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: خطة المنصة التجريبية ووثيقة القرار؛ [الدليل](archive/status-archive.md#rad-039).",
      "source_ref": "docs/PILOT_PLATFORM_PLAN.md؛ DECISIONS S-PILOT-1/2",
      "completion_evidence": "الخطة مدموجة (PR #49) وقبلها المالك في الجوهر (DECISIONS S-PILOT-4) ونُفِّذت في RAD-041…044 المدموجة. توثيق فقط؛ لا يثبت صحة افتراضاتها الخارجية."
    },
    {
      "id": "RAD-040",
      "title": "جلسة التحقق من مزوّد الهوية وقاعدة البيانات للإطلاق التجريبي",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: جلسة التحقق من مزوّد الهوية وقاعدة البيانات للإطلاق التجريبي؛ [الدليل](archive/status-archive.md#rad-040).",
      "completion_evidence": "PR #49 مدموج في main بيد المالك (commit a66bf5a)؛ docs/PILOT_PROVIDER_COMPARISON_2026-10-15.md من الوثائق الرسمية؛ قرارات S-PILOT-3 وS-PILOT-4. لا يثبت صحة التوصية عمليًا: لا حساب ولا مشروع عند المزوّد أُنشئ؛ المتبقي (SMTP، وثائق Cloudflare، Q5–Q7) في O103 وRAD-041.",
      "source_ref": "docs/PILOT_PROVIDER_COMPARISON_2026-10-15.md؛ DECISIONS S-PILOT-3؛ docs/PILOT_PLATFORM_PLAN.md §4, §9"
    },
    {
      "id": "RAD-041",
      "title": "الحسابات والدعوات والدخول مع RLS واختبارات العزل",
      "status": "done",
      "priority": "high",
      "description": "اكتمل عزل الإنتاج 9/9 PASS وقَبِل المالك الإغلاق؛ [الشواهد](LAUNCH_RECORDS_REPORT_2026-11-03.md).",
      "source_ref": "docs/archive/sessions/session-rad-041b-account-ui-2026-10-15.md؛ docs/PILOT_SUPABASE_SETUP.md §8/§9؛ DECISIONS.md S-PILOT-6/38؛ PR #85؛ docs/archive/reports/2026-10/RAD-085_SECURITY_REVIEW_2026-10-27.md؛ docs/archive/reports/2026-10/RAD-085_SEC_FIXES_REPORT_2026-10-27.md؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/LAUNCH_RECORDS_REPORT_2026-11-03.md؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "done_when": "إتمام جدول عزل الإنتاج في setup§9 أو توثيق استثناءاته؛ تحقق الاستعادة لا يعادله.",
      "completion_evidence": "دُمج #85 (003b3b9) ونُفذ جدول عزل الإنتاج setup§9 في 2026-11-03 بحسابين اصطناعيين (D5): pending 2/2 وapproved 4/4 وsuspended 3/3 (9/9 PASS، الحساب A موقوف) في docs/LAUNCH_RECORDS_REPORT_2026-11-03.md. قَبِل المالك الإغلاق في 2026-12-25 (docs/DECISIONS.md#owner-closures-2026-12-25)."
    },
    {
      "id": "RAD-042",
      "title": "حفظ المحاولات والأحداث (Practice محفوظ)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: حفظ المحاولات والأحداث؛ [الدليل](archive/status-archive.md#rad-042).",
      "source_ref": "PR #55/#72؛ DECISIONS.md S-PILOT-28، S-PILOT-39.4؛ docs/DECISIONS.md#owner-data-decisions-2026-10-24؛ docs/PILOT_PLATFORM_PLAN.md §5/§8",
      "completion_evidence": "قبول المالك 2026-10-24 في docs/DECISIONS.md#owner-data-decisions-2026-10-24 على دليل #55/#72 وS-PILOT-39.4 (ظهور محاولات جديدة للمالك). انقطاع الشبكة وفشل حفظ المحاولة غير مُتحقق منهما حيًا."
    },
    {
      "id": "RAD-043",
      "title": "الموافقة وزر الملاحظات ورابط الاستبيان",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: الموافقة وزر الملاحظات ورابط الاستبيان؛ [الدليل](archive/status-archive.md#rad-043).",
      "source_ref": "PR #56/#57/#71/#72؛ DECISIONS.md S-PILOT-37، S-PILOT-39.1…39.3؛ docs/DECISIONS.md#owner-data-decisions-2026-10-24؛ docs/PILOT_PLATFORM_PLAN.md §6/§8",
      "completion_evidence": "فحص المالك الحي 2026-10-24: أُرسلت رسالة ملاحظات من الموقع وظهرت في لوحة المالك (docs/DECISIONS.md#owner-data-decisions-2026-10-24)، مع أدلة S-PILOT-39.1…39.3 للشروط والموافقة."
    },
    {
      "id": "RAD-044",
      "title": "لوحة المالك وتصدير CSV",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: لوحة المالك وتصدير CSV؛ [الدليل](archive/status-archive.md#rad-044).",
      "source_ref": "PR #54/#58/#63/#64؛ DECISIONS.md S-PILOT-25/28، S-PILOT-32.3؛ docs/PILOT_PLATFORM_PLAN.md §8؛ docs/RAD-069C1_REPORT_2026-10-24.md §3؛ docs/DECISIONS.md#rad069c-owner-2026-10-24؛ docs/DECISIONS.md#rad069-deferred-db-day-2026-10-24؛ docs/DECISIONS.md#rad044-phone-verification-2026-10-24",
      "completion_evidence": "إفادة المالك 2026-10-24 في المحادثة بعد فحص PR #126 بالهاتف؛ docs/DECISIONS.md#rad044-phone-verification-2026-10-24؛ docs/RAD-069C1_REPORT_2026-10-24.md#export-flow. أدلة التنفيذ السابقة PR #54/#58/#63/#64 محفوظة؛ لا ادعاء دمج C1 أو فحص حي من الوكيل."
    },
    {
      "id": "RAD-045",
      "title": "صفحة المصادر والاعتمادات ثنائية اللغة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: صفحة المصادر والاعتمادات ثنائية اللغة؛ [الدليل](archive/status-archive.md#rad-045).",
      "source_ref": "PR #73؛ DECISIONS S-CREDITS-1…4؛ docs/archive/sessions/session-rad-045-credits-2026-10-16.md",
      "completion_evidence": "#73 مدموج في main عندd2b4701 (Git/API، 2026-10-16)؛ شجرة الدمج مطابقة للنسخة المفحوصة9f78ab2. QA التنفيذ: check (1891 اختبارًا/90 ملفًا)، build/build:pages، EN/AR×390/1440:878 تحققًا و76axe بلا مخالفات/overflow/طلبات خارجية. اعتمادات النتائج باقية باختيار المالك (S-CREDITS-3)."
    },
    {
      "id": "RAD-046",
      "title": "صفحة «نسيت كلمة المرور» لحسابات التجربة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: صفحة «نسيت كلمة المرور» لحسابات التجربة؛ [الدليل](archive/status-archive.md#rad-046).",
      "source_ref": "DECISIONS S-PILOT-11، S-STD-3",
      "completion_evidence": "PR #67 مدموج؛ QA محلي ومحاكى (check، build، smoke، audit متصفح EN/AR). تحقق حي 2026-10-16 بيد المالك بحساب ثانٍ: وصل البريد، تغيّرت الكلمة، نجح الدخول بها ثم الخروج (تقرير نصي بلا لقطات؛ DECISIONS S-PILOT-30)."
    },
    {
      "id": "RAD-047",
      "title": "قابلية التوسع: تدقيق (047a) ثم تنفيذ (047b)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت 047a و047b.1/.2/.3 وحُسمت سياسات S-PILOT-14..22 مع تأجيل 047b.4؛ [القرار](DECISIONS.md#debt-closures-2026-12-26).",
      "source_ref": "PR #61/#62/#63/#64؛ DECISIONS S-PILOT-38؛ docs/PILOT_SUPABASE_SETUP.md §8؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/DECISIONS.md#debt-closures-2026-12-26",
      "done_when": "حسم بقية O105 وحدود المزوّد وسياسات الاحتفاظ/الحذف و.4 غير المعتمدة.",
      "completion_evidence": "دُمجت 047a و047b.1/.2/.3 (#61–#64)، وأُغلقت النسخ المحلية في RAD-086 وحدود S1 ودليل FREE في 2026-11-02/03 (D6). في 2026-12-26 اعتمد المالك نقاط S-PILOT-14/15/17/18/21/22 وأجّل 047b.4 بمحفزات رفع صريحة (docs/DECISIONS.md#debt-closures-2026-12-26)."
    },
    {
      "id": "RAD-048",
      "title": "تنظيم ملف الحالة وHANDOFF (صيغة 1.1)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تنظيم ملف الحالة وHANDOFF؛ [الدليل](archive/status-archive.md#rad-048).",
      "source_ref": "PR #60/#86؛ DECISIONS.md S-STD-4؛ docs/status-format.md",
      "completion_evidence": "PR #60 مدموج عند1b0405f؛ GitHub API وGit يطابقان S-STD-4 والملفات. استمرار العقد مثبت بفحوص الحالة الحالية و40 اختبارًا قائمًا؛ تحسينات #82/#86 مدموجة. توثيق/فحص تنظيمي، لا اعتماد طبي."
    },
    {
      "id": "RAD-049",
      "title": "RAD-047b — أساس التوسع والصفحات وعقود السجلات (.1/.2/.3)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: RAD-047b — أساس التوسع والصفحات وعقود السجلات؛ [الدليل](archive/status-archive.md#rad-049).",
      "source_ref": "PR #62/#63/#64؛ DECISIONS.md S-PILOT-25/27/28/38؛ docs/PILOT_SUPABASE_SETUP.md §11؛ docs/archive/planning/ROADMAP-until-2026-10-16.md",
      "completion_evidence": "PR #62/#63/#64 مدموجة، #64 عندe5f4078 مؤكد بـAPI/Git. تقرير .3 المؤرشف: check1863/88 والبناءان وQA محاكى ناجحة؛ S-PILOT-27/28 يوثقان تطبيق6–8 ومحاولة/CSV، وS-PILOT-38 نسخة/استعادة لاحقة. نطاق .4 غير مشمول."
    },
    {
      "id": "RAD-050",
      "title": "مراجعة اتساق الشروط والخصوصية EN/AR",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: مراجعة اتساق الشروط والخصوصية EN/AR؛ [الدليل](archive/status-archive.md#rad-050).",
      "source_ref": "PR #71؛ DECISIONS S-PILOT-37/38/39.1…39.4؛ docs/archive/sessions/session-rad-050-terms-implementation-2026-10-16.md",
      "completion_evidence": "#71 مدموج عند6021321؛ check (1872) وbuild/build:pages ناجحة؛ محاكاة EN/AR×390/1440:158 تحققًا و44 حالةaxe. أدلة المالك: نص EN/AR كامل، طلب موافقة قُبل وبقي مختفيًا بعدrefresh، ولقطة المحاولات الحديثة بلوحة الموقع الرئيسي (S-PILOT-39.1…39.4)."
    },
    {
      "id": "RAD-051",
      "title": "جرد الواجهة (قراءة فقط) قبل الدخول والكتالوج والمظهر",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: جرد الواجهة قبل الدخول والكتالوج والمظهر؛ [الدليل](archive/status-archive.md#rad-051).",
      "source_ref": "PR #75/#85؛ docs/archive/sessions/session-ui-audit-2026-10-16.md؛ docs/archive/sessions/session-rad-054-phone-fixes-2026-10-16.md",
      "completion_evidence": "PR #75 مدموج عند1f55d25 مؤكد بـAPI/Git، وتقرير session-ui-audit-2026-10-16 محفوظ. تنفيذ المتابعات #76–#80 وإفادة الهاتف #85 مسجلان في مهامها؛ إنجاز الجرد لا يعني قياسًا جديدًا للتباين أو اعتمادًا طبيًا."
    },
    {
      "id": "RAD-052",
      "title": "حارس الدخول: لا وصول لأي صفحة قبل تسجيل الدخول",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: حارس الدخول؛ [الدليل](archive/status-archive.md#rad-052).",
      "source_ref": "PR #76؛ docs/archive/sessions/session-rad-052-session-gate-2026-10-16.md؛ تحقق الدمج في تقرير RAD-053",
      "completion_evidence": "إفادة المالك 2026-10-17 بعد فحص الهاتف على الموقع: الدخول والعودة لنفس الرابط والخروج وحالتا pending وsuspended تعمل «100%»؛ الكود في #76. إفادة المالك، لا إثبات مستقل ولا دليل نشر."
    },
    {
      "id": "RAD-053",
      "title": "الكتالوج حسب المنطقة التشريحية وقسم CT/MRI/US منفصل",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: الكتالوج حسب المنطقة التشريحية وقسم CT/MRI/US منفصل؛ [الدليل](archive/status-archive.md#rad-053).",
      "source_ref": "PR #77؛ docs/archive/sessions/session-rad-053-catalogue-2026-10-16.md؛ docs/archive/sessions/session-ui-audit-2026-10-16.md §4؛ S-ASSESS-1",
      "completion_evidence": "إفادة المالك 2026-10-17 بعد فحص الهاتف: الكتالوج والتصنيفات حسب المنطقة وقسم «قريبًا» تعمل بالعربية والإنجليزية؛ الكود في #77. إفادة المالك، لا إثبات مستقل ولا دليل نشر."
    },
    {
      "id": "RAD-054",
      "title": "مراجعة المظهر: الخطوط والألوان والتحذيرات الزائدة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: مراجعة المظهر؛ [الدليل](archive/status-archive.md#rad-054).",
      "source_ref": "PR #80 (merged f90b3c9)؛ DECISIONS S-UI-054-1…13؛ docs/archive/sessions/session-rad-054-phone-fixes-2026-10-16.md",
      "completion_evidence": "إفادة المالك 2026-10-17 بعد فحص الهاتف: الواجهة والفحوصات تعمل بالعربية والإنجليزية؛ الكود في #79/#80. تحسين الرسوم والألوان خارج هذا الإغلاق ومسجَّل في RAD-057. إفادة المالك، لا نشر مثبت."
    },
    {
      "id": "RAD-055",
      "title": "قرارات Assess (توثيق فقط)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: قرارات Assess؛ [الدليل](archive/status-archive.md#rad-055).",
      "source_ref": "docs/DECISIONS.md#assess-owner-2026-10-19؛ docs/ASSESS_IMPLEMENTATION_PLAN.md؛ docs/archive/reports/2026-10/ASSESS_DOCS_REPORT_2026-10-19.md؛ محادثة المالك 2026-10-19",
      "completion_evidence": "PR #90 مدموج بتأكيد GitHub عند8cd416c؛ أقرّ المالك ظهور قسم B وعمله على الهاتف ثم دمج الدفعة وأذن بـC. مراجع القرارات والخطة وتقارير A/B محفوظة؛ لا اعتماد شامل للـBlueprint أو إغلاق O106/O108."
    },
    {
      "id": "RAD-056",
      "title": "نموذج بيانات الاختبارات وعزل مفاتيح الإجابة",
      "status": "review",
      "priority": "high",
      "description": "التجربة الهندسية الحية الاصطناعية موثقة والبوابة والعامل مغلقان. عائق الإغلاق المراجعات المستقلة (O108) عبر RAD-063؛ المراقبة والإلغاء RAD-059 والنسخ RAD-086 شروط تشغيل منفصلة، لا قبول طبي أو إعادة تجربة ضمن هذا الإغلاق.",
      "source_ref": "docs/DECISIONS.md#assess-owner-2026-10-19؛ docs/ASSESS_FOUNDATION.md؛ docs/archive/reports/2026-10/ASSESS_A_REPORT_2026-10-19.md؛ docs/archive/reports/2026-10/ASSESS_B_REPORT_2026-10-19.md؛ إذن الاستئناف بعد تسليم A بتاريخ2026-10-19؛ docs/PILOT_SUPABASE_SETUP.md#assess-b-setup؛ مخرجات المالك 2026-10-20؛ إذن C بعد دمج #90؛ docs/archive/reports/2026-10/ASSESS_C_REPORT_2026-10-20.md؛ إذن إصلاح حارس النشر 2026-10-20؛ docs/DEPLOYMENT.md؛ إذن D الصريح بعد #91؛ docs/archive/reports/2026-10/ASSESS_D_REPORT_2026-10-20.md؛ تحقق GitHub لنتائج #92 بتاريخ2026-10-20 في تقرير D؛ إذن التحضير المحلي 2026-10-20؛ docs/ASSESS_STAGING_PLAN.md؛ رابط staging من المالك 2026-10-20 موثق في خطة التجهيز؛ اختيار الأصلية من المالك 2026-10-20 ومسار C/D في خطة التجهيز؛ نتيجة فحص البداية وإفادة غياب نسخة حديثة من المالك 2026-10-20 موثقتان في خطة التجهيز؛ توجيه المالك للمتابعة المباشرة دون نسخة حديثة 2026-10-20 وحزمة التطبيق في خطة التجهيز؛ إفادة المالك Success. No rows returned لحزمة C/D بتاريخ2026-10-20 في خطة التجهيز؛ نتيجتا catalogue وD من المالك 2026-10-20 وأداة خدمة D المغلقة في دليل الإعداد وخطة التجهيز؛ زوج PASS لخدمة D المغلقة وإثبات المخطط المحسوب 2026-10-20 في خطة التجهيز؛ تحقق GitHub لنجاح Deploy وفشل مهلة CI وتشخيص الأداء 2026-10-20 في خطة التجهيز؛ إذن E المحلي الصريح 2026-10-20؛ docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md؛ تحقق GitHub لدمج #92 ونجاح CI وDeploy على main المدموج في تقرير E؛ إذن SQL E ثم اختيار المالك الصريح المتابعة على الأصلية دون نسخة حديثة 2026-10-20، وتحقق CI/حارس النشر، وحزمة E في docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md#متابعة-تطبيق-sql-e-على-الأصلية؛ نتيجة المالك assess-e-preinstall/1 مع cd_source_bodies_match=false بتاريخ2026-10-20 وتشخيص القراءة فقط في docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md#توقف-عند-اختلاف-بصمات-cd؛ جدول المالك assess-e-source-diff/1 بتاريخ2026-10-20 والمقارنة المستقلة للبصمات والأطوال ومراجعة LF/CRLF في docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md#reviewed-line-endings؛ نتائج المالك preinstall المراجع وجرد B/C/D/E وفحص E والبوابة المغلقة بتاريخ2026-10-20، وأداة خدمة E الجديدة في docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md#e-sql-owner-results؛ زوج خدمة E المغلقة PASS للمالك والمشارك 2026-10-20 وإثبات المخطط المحسوب في docs/archive/reports/2026-10/ASSESS_E_REPORT_2026-10-20.md#e-closed-pair-attestation؛ إذن F المحلي الصريح 2026-10-20؛ docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md؛ توجيه المتابعة على الأصلية الآن 2026-10-20 بعد سؤال النسخة، وحزمة SQL F في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-original-sql؛ نتيجة المالك assess-f-preinstall/1 بتاريخ2026-10-20 في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-preinstall-owner-result؛ صف المالك assess-f-install/1 النهائي بعد COMMIT بتاريخ2026-10-20 في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-install-owner-result؛ جرد وفحص SQL F المغلق من المالك 2026-10-20 وأداة خدمة F الجديدة في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-sql-owner-results؛ زوج PASS لخدمة F المغلقة وإثبات المخطط المحسوب 2026-10-20 في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-closed-pair-attestation؛ إذن حزمة التشغيل المحلية المستقلة 2026-10-20؛ docs/archive/reports/2026-10/ASSESS_LOCAL_OPERATIONS_REPORT_2026-10-20.md؛ docs/ASSESS_LOCAL_OPERATIONS.md؛ إفادة الهاتف في رأس مسودة #95 غير المدموجة b48854d كما يوثق تقرير الحزمة؛ متابعة الإيقاف الفعلي ونجاح نشر رأس #96 البرمجي في docs/archive/reports/2026-10/ASSESS_LOCAL_OPERATIONS_REPORT_2026-10-20.md#process-stop-followup؛ اعتماد المالك الخيارات الخمسة 2026-10-20 في docs/DECISIONS.md#assess-retention-owner-2026-10-20؛ docs/ASSESS_RETENTION_POLICY.md؛ docs/archive/reports/2026-10/ASSESS_LOCAL_OPERATIONS_REPORT_2026-10-20.md#o106-owner-policy؛ إذن إنفاذ S-ASSESS-15 المحلي 2026-10-20؛ docs/archive/reports/2026-10/ASSESS_RETENTION_REPORT_2026-10-20.md؛ دمج #94 ونجاح CI وDeploy Pages على main المدموج8366cac بتاريخ2026-10-20 في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-merged-main-verified؛ إفادة المالك بنجاح الهاتف 2026-10-20 في docs/archive/reports/2026-10/ASSESS_F_REPORT_2026-10-20.md#f-phone-owner-confirmation؛ متابعة المالك والتوقف عند SQL اليدوي 2026-10-20؛ docs/archive/reports/2026-10/ASSESS_RETENTION_PREFLIGHT_REPORT_2026-10-20.md؛ صف المالك assess-retention-preinstall/1 وإفادة عدم تحقق نسخة حديثة 2026-10-20 في docs/archive/reports/2026-10/ASSESS_RETENTION_PREFLIGHT_REPORT_2026-10-20.md#retention-preinstall-owner-result؛ توجيه المالك الأصلية دون نسخة الآن ونسخة شاملة بعد العمل 2026-10-20 في docs/DECISIONS.md#assess-retention-original-no-backup-2026-10-20؛ docs/archive/reports/2026-10/ASSESS_RETENTION_INSTALL_REPORT_2026-10-20.md؛ صف المالك assess-retention-install/1 النهائي بعد COMMIT وتجهيز أداة الخدمة المغلقة الجديدة 2026-10-20 في docs/archive/reports/2026-10/ASSESS_RETENTION_INSTALL_REPORT_2026-10-20.md#retention-install-owner-result؛ زوج المالك والمشارك assess-retention-closed-service/1 المتطابق بتاريخ2026-10-21 عمّان في docs/archive/reports/2026-10/ASSESS_RETENTION_INSTALL_REPORT_2026-10-20.md#retention-closed-pair-owner-result؛ مراجعة الحزمة وقائمة البوابات وتحقق GitHub للرؤوس المقصودة في docs/archive/reports/2026-10/ASSESS_RETENTION_REVIEW_REPORT_2026-10-20.md؛ معالجة حظر النشر وتجهيز إثبات retention بتاريخ2026-10-21 عمّان في docs/archive/reports/2026-10/ASSESS_RETENTION_REVIEW_REPORT_2026-10-20.md#retention-deploy-block-followup؛ إذن ربط runtime محلي دون تشغيل حي 2026-10-20؛ docs/ASSESS_RUNTIME_LOCAL.md؛ docs/archive/reports/2026-10/ASSESS_RUNTIME_LOCAL_REPORT_2026-10-20.md؛ اختيار المالك Google Cloud Run بتاريخ2026-10-21 عمّان في docs/DECISIONS.md#assess-cloud-run-owner-2026-10-21؛ docs/archive/reports/2026-10/ASSESS_CLOUD_RUN_PLAN_2026-10-21.md؛ إذن بدء حزمة الحاوية المحلية 2026-10-21 عمّان؛ docs/archive/reports/2026-10/ASSESS_CLOUD_RUN_LOCAL_REPORT_2026-10-21.md؛ docs/archive/reports/2026-10/ASSESS_EXTERNAL_BINDING_READINESS_2026-10-21.md؛ docs/archive/reports/2026-10/ASSESS_EXTERNAL_BINDING_REPORT_2026-10-21.md؛ إذن المالك إصلاح عائق session pooler المحلي وتأكيد المتابعة 2026-10-21؛ docs/archive/reports/2026-10/ASSESS_SESSION_POOLER_REPORT_2026-10-21.md؛ إفادة المالك PASS TLS1.2 مع hostname/root CA المطابقة من Windows بلا login/SQL وإذن تجهيز حزمة login المحلية 2026-10-21؛ docs/ASSESS_WORKER_LOGIN.md؛ docs/archive/reports/2026-10/ASSESS_WORKER_LOGIN_REPORT_2026-10-21.md؛ صف المالك PostgreSQL17.11 وPUBLIC TEMP=true وCREATE0 وإذن تمام طبق لمرحلة NOLOGIN فقط 2026-10-21؛ docs/archive/reports/2026-10/ASSESS_WORKER_LOGIN_STAGE_REPORT_2026-10-21.md؛ صف المالك النهائي للتجهيز المغلق 2026-10-21 في docs/archive/reports/2026-10/ASSESS_WORKER_LOGIN_STAGE_REPORT_2026-10-21.md#worker-login-stage-owner-result؛ طلب المالك تمام ابدا بعد صف التجهيز المغلق 2026-10-21؛ docs/archive/reports/2026-10/ASSESS_WORKER_ACTIVATION_DECISION_2026-10-21.md؛ docs/archive/reports/2026-10/ASSESS_WORKER_ACTIVATION_REPORT_2026-10-21.md؛ إفادات Windows psql18.6 وCA المطابقة وفشل المصادقة/timeout وTCP المتاح وعدم تذكر كلمة الإدارة وطلب فحص الأثر 2026-10-21؛ docs/archive/reports/2026-10/ASSESS_POSTGRES_PASSWORD_IMPACT_REPORT_2026-10-21.md؛ إفادات GitHub/Cloudflare/Docker وreset الإدارة وفشل SCRAM وطلب الربط من Google وشواهد Cloud Shell لإنشاء الهوية والسر/IAM وregistry بتاريخ2026-10-21؛ docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md؛ إفادة المالك PASS865ملفًا وبناء Cloud Shell Node24.21 وDocker push ببصمة index ونجاح Job create بحارس=0 بلا mount/execute بتاريخ2026-10-21 في docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md؛ metadata المهمة/versions=[] وجرد TEMP/template1/statistics grants وإفادة إدارة Cloud Shell وصف postcondition العامل بعد password وأداة إدخال أول إصدار 2026-10-21 في docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md؛ شواهد النسخة1/mount وجرد الدورين وإذن ساعة TEMP ونجاح اتصال العامل من Cloud Shell وإغلاقه، وأداة Cloud Run مستقلة 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md#connection-owner-followup؛ docs/ASSESS_CONNECTION_PROBE.md؛ Cloud Build وIAM المحدد وJob التشخيص وتنفيذ assess-connection-check-mstxd وlog PASS وإغلاق login/expiry ضمن النافذة الأصلية 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md#cloud-run-probe-owner-pass؛ صف المالك النهائي login_disabled/expired=true وbackend_sessions0 وgate_closed=true بعد فحص Cloud Run 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_GOOGLE_PROVISIONING_REPORT_2026-10-21.md#cloud-run-probe-closed-final؛ طلب المالك مراجعة الدورة كاملة وتحديد تجربة مضبوطة بعد نجاح الربط، ومراجعة source وفحوص48حالة محلية وعوائق التوصيل/العزل وخطة الاختبار 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_CONTROLLED_TRIAL_READINESS_2026-10-22.md؛ طلب المالك تحضير جرد القراءة والأدوات دون تشغيل حي واختبار الحزمة محليًا 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_TRIAL_PREPARATION_2026-10-22.md؛ صف counts من المالك 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_TRIAL_PREPARATION_2026-10-22.md#trial-inventory-owner-result؛ إذن بدء تحضير حماية التجربة محليًا وشاهد التنافس والحدود 2026-10-22 عمّان في docs/archive/reports/2026-10/ASSESS_TRIAL_ISOLATION_2026-10-22.md؛ docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_ONE_2026-10-22.md؛ docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md؛ docs/archive/reports/2026-10/ASSESS_CONTINUOUS_OPERATIONS_2026-10-22.md؛ فشل preinstall المرسل من المالك وتشخيصه في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-preinstall-catalog-mismatch؛ نتيجة catalogue من المالك والتحقق المحلي في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-catalog-owner-result؛ نتيجة الدالة الواحدة والاشتقاق الكامل وحزمة التوافق في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-catalog-reviewed-profile؛ صف PASS للـpreinstall المراجعة من المالك ومراجعة خطوة التركيب الخامل في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-reviewed-preinstall-owner-pass؛ إذن المالك الصريح لتطبيق install وصف PASS بعده في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-reviewed-install-owner-pass؛ إفادة المالك بتوفر مالك وطالبين في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-three-accounts-owner-report؛ صورة واجهة المالك ومطابقتها للمصدر القديم ونجاح نشر الفرع في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-main-ui-owner-screenshot؛ سطر v2 من المالك وتجهيز artifact محلية ذات نطاق مقترح ثابت في docs/archive/reports/2026-10/ASSESS_TRIAL_BATCH_TWO_2026-10-22.md#trial-v2-visible-bound-local-artifact؛ RAD-063؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md",
      "waiting_on": "reviewer"
    },
    {
      "id": "RAD-057",
      "title": "تحسين الواجهة بصريًا: الرسوم والألوان والخطوط",
      "status": "done",
      "priority": "low",
      "description": "أُنجز التلميع البصري لـPractice والصور الـ3 (#280/#281) بقبول فحص الهاتف؛ الدليل في completion_evidence.",
      "source_ref": "محادثة المالك 2026-10-17؛ DECISIONS S-UI-054-1…13؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22؛ docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog؛ docs/DECISIONS.md#rad057-qa-inventory-owner-2026-12-30؛ docs/archive/reports/2026-12/RAD-057_QA_INVENTORY_2026-12-30.md؛ docs/DECISIONS.md#rad057-qa-repair-2b-owner-2026-12-30؛ docs/archive/reports/2026-12/RAD-057_QA_REPAIR_2B_2026-12-30.md؛ docs/DECISIONS.md#rad057-step3-owner-2026-12-31؛ docs/archive/reports/2026-12/RAD-057_VISUAL_POLISH_2026-12-31.md؛ docs/DECISIONS.md#rad057-closed-assess-prep-owner-2027-01-01",
      "done_when": "إتمام إصلاحات QA المعتمدة والتلميع البصري لـPractice بتحقق EN/AR 390/1440 وقبول المالك، دون كسر البصمات أو التجميد.",
      "completion_evidence": "دُمج #280 (22c1b4b) و#281 (f3b4811) على main؛ نجح CI (53068103465) وDeploy Pages (53068103522). إفادة المالك الصريحة: owner phone check on deployed main, 2027-01-01 (EN/AR × داكن/فاتح، بعد إيقاف تغميق المتصفح التلقائي)؛ الوكيل لم يفحص الهاتف. التقرير docs/archive/reports/2026-12/RAD-057_VISUAL_POLISH_2026-12-31.md وقرار الإغلاق docs/DECISIONS.md#rad057-closed-assess-prep-owner-2027-01-01."
    },
    {
      "id": "RAD-058",
      "title": "التدريب: ملخص شخصي ومتابعة المتدربين والاسم في الحساب",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: التدريب؛ [الدليل](archive/status-archive.md#rad-058).",
      "source_ref": "DECISIONS.md S-MY-ATTEMPTS-1؛ PR #88؛ src/features/pilot/profile-read.test.ts؛ src/features/pilot/schema-gate.test.ts؛ scripts/qa/pilot-schema-audit.mjs؛ supabase/checks/training-ready.sql؛ بلاغ المالك في المحادثة:42703 أُعيد إنتاجه محليًا دون تأكيد الرمز الحي. QA:check1947/99، docs:test23، credits19، build وبناء static؛ متصفح PostgreSQL83/24axe والتدقيق الحالي780/56axe وتعطيل8/4axe؛ المجموع871 تحقق و84axe دون مخالفات أو تمرير أفقي، ومراجعة لقطات. فحوص الوثائق والحالة وdiff ناجحة؛ لا تغيير لتوقعات قديمة في هذا الإصلاح. إثبات النشر يدوي مرتبط بالمشروع وSQL وليس اتصالًا حيًا من CI. المحادثة2026-10-18: طُوبق مشروع rad-lab-pilot/main مع أصل Supabase في سجل النشر؛ فحص المالك الحي رفض غياب display_name بـ55000. بعد إذن إنتاج صريح نفّذ المالك الترحيل داخل معاملة مع حارس وفحص ما قبل الحفظ وأرسل TRAINING_UPDATE_APPLIED. هذا إفادة SQL حيّة من المالك، لا تحقق Auth/PostgREST أو عزل حي من الوكيل؛ متغير الإثبات لم يتغير. MY-ATTEMPTS-2: بلاغ المالك بأن الكل يعمل عدا الرسم إفادة استخدام فقط. إصلاح هوية نتيجة evaluate دون تغيير درجات أو JSON أو بصمة التعريف؛ src/features/evaluation/version.ts؛ src/features/pilot/saved-training.test.ts يمر عبر الكاتب الحقيقي وSupabase JS إلى PostgreSQL/RLS ثم RPC والقارئ والرسم. اختلاف التقييم والحالة والتعريف والكاتب والمجهول محفوظ بلا إعادة تقييم؛ رفض اختيار مستخدم آخر محلي فقط. قبل الاستثناء فشل اختبار واحد بسبب توقع engine_version=unknown القديم في src/features/pilot/record-contracts.test.ts؛ أكدته تعليقات فشل GitHub أيضًا. بعد عرض التغيير وافق المالك «تمام عدل» (2026-10-18) على استيراد PRACTICE_EVALUATION_VERSION وتوقعه وحدهما؛ نُفّذ الاستثناء دون تغيير درجات أو CSV أو تاريخ مجهول أو بصمة تعريف. npm run check كامل ناجح: typecheck وlint و1949 اختبارًا في100 ملف؛ credits19 بعد توثيق القرار ناجحة. لم تُكرر فحوص البناء أو المتصفح الناجحة لأن الدفعة اختبار وتوثيق فقط. CI الجديد غير متابع؛ Deploy السابق توقف عند Require verified pilot schema قبل البناء والرفع وفق خطوات GitHub؛ قراءة متغير الإثبات رفضت403، والسجل الكامل محجوب، دون تغيير إعداد. حد بصمة النصوص والحذف غير معتمدين بهذه الموافقة. build:pages بإعداد اصطناعي ناجح؛ scripts/qa/my-attempts-audit.mjs:1000 تحقق/68axe EN/AR390/1440 بلا مخالفات أو تمرير أفقي، لوحة مفاتيح ولقطات الرسائل والرسم روجعت؛ docs:test23 وcredits19 ناجحة. docs/PILOT_SUPABASE_SETUP.md#practice-evaluation-version يوضح الصيانة اليدوية وحد بصمة النصوص؛ لا ترحيل أو حذف أو تغيير إثبات نشر. فحص كود العلاقات: feedback.attempt_id يحذف cascade؛ events.payload لا يملك FK للمحاولة، والعميل بلا DELETE؛ لا عدد أو نسخة احتياطية حية ولا اعتماد نطاق حذف. docs:check بلا أخطاء أو تنبيهات مراجعة؛ status:check وdiff ناجحة، وتعارض RAD-024 السابق محفوظ. متابعة التحقق2026-10-18 بإذن «تمام ابدا بالعمل»: GitHub أكد نجاح check للدفعة5c6556a وفشل deploy؛ صورة المالك تظهر PILOT_SCHEMA_VERIFIED فارغًا قبل البناء والرفع. فحص الجاهزية observations_current=true والشبكة enforced لا تسمح بمضيف المشروع، ولا أسرار/متغيرات اتصال/هويات خارجية أو جلسات مهيأة؛ لم يجر طلب Supabase حي أو إعادة SQL أو تغيير إثبات. scripts/pilot/live-service-check.js إجراء قراءة للمالك في Console، مشروع محدد وجلسة موجودة ومفتاح publishable عام وUUID الآخر محليًا فقط؛ Auth والملف وown ثم owner all/selected، وparticipant deny403/42501 وإخفاء ملف ومحاولات الآخر، وpair منقح يربط الحسابين دون معرفاتهما. src/features/pilot/live-service-check.test.ts:13 اختبارًا اصطناعيًا ناجحًا مع typecheck وlint؛ وجهة واحدة وقراءات بحد1 وPOST لدالة القراءة فقط، وفشل آمن للجلسة المنتهية والتسريب والرفض غير الصحيح والمدخلات غير الآمنة، دون طباعة بيانات خاصة. docs/PILOT_SUPABASE_SETUP.md#training-owner-service-check للإجراء وحدوده؛ الهاتف وحده لا يكفي لطريقة Console، وأفاد المالك أنه على الهاتف حاليًا. لا نتائج PASS حية مستلمة ولا إثبات نشر مسجل؛ لا إعادة بناء أو تدقيق متصفح التطبيق لأن الإضافة إجراء تشغيل واختباره وتوثيق فقط. متابعة تشغيل المالك على اللابتوب: أرسل STOP/setup/DISTINCT_EXISTING_ACCOUNT_REQUIRED/status0 عند09:14:54Z و09:20:45Z، وأكد اختلاف المعرفين وصحة الإدخال ظاهريًا؛ لا يُسجل هذا كتجربة Auth/PostgREST أو فشل عزل، فالتحقق توقف قبل الطلبات. فُصلت رسالة الإعداد إلى OTHER_ACCOUNT_UUID_INVALID وOTHER_ACCOUNT_MATCHES_CURRENT_SESSION وOTHER_ACCOUNT_INPUT_CANCELLED، دون طباعة المعرف أو تغيير معناه أو إعادة طلب تلقائية. اختبارات الإجراء16 ناجحة مع typecheck/lint؛ تمييز الأسباب بلا طلب خدمة أو تسريب بيانات. السجل الصحيح للإكمال ما زال PASS من الحسابين مع pair متطابق؛ لم يصل أي PASS حي ولم يتغير متغير الإثبات. دليل الخدمة الحي المستلم2026-10-18 من تشغيل المالك نفسه للملف428ef2c، لا من اتصال الوكيل: owner={\"version\":1,\"project\":\"vlacestfruxooznrcjqc.supabase.co\",\"role\":\"owner\",\"pair\":\"6d954fdcf76b93a794d3db5eff4a864ba71cd6b4988261d789a852823791464d\",\"outcome\":\"PASS\",\"checks\":[\"auth_user\",\"own_profile\",\"own_training\",\"existing_approved_participant\",\"owner_all_training\",\"owner_selected_training\"],\"at\":\"2026-10-18T09:29:25.336Z\"}؛ participant={\"version\":1,\"project\":\"vlacestfruxooznrcjqc.supabase.co\",\"role\":\"participant\",\"pair\":\"6d954fdcf76b93a794d3db5eff4a864ba71cd6b4988261d789a852823791464d\",\"outcome\":\"PASS\",\"checks\":[\"auth_user\",\"own_profile\",\"own_training\",\"participant_other_training_denied\",\"participant_all_training_denied\",\"other_profile_hidden\",\"other_attempts_hidden\"],\"at\":\"2026-10-18T09:31:24.126Z\"}؛ pair متطابق، و403 مرتان متوقعتان ومتحقق مع code42501 داخل الأداة. يثبت Auth وقراءة الملف وown وowner all/selected ووجود المشارك المعتمد ورفض نطاق الآخر/all للمشارك وإخفاء الملف والمحاولات، ضمن الزوج والطلبات المذكورة فقط؛ ليس تحقق جميع السياسات أو الأداء أو كتابة محاولتين بالإصدار الجديد على النسخة المنشورة. لا كلمات مرور أو رموز جلسة أو معرفات مستخدمين مستلمة. جرت مطابقة ملفات SQL/check بالبايت بين998671e وHEAD دون فرق؛ لا إعادة SQL. شغّل الوكيل --print-marker للمشروع المطابق وأنتج pilot-v1:21a9f4e2b5604d83f899bf7fcc45c96d5f22d2d026176489c3ff218ff3bf5e55 بعد قبول دليل SQL السابق ودليل الخدمة الجديد. هذه قيمة مولدة لم تُسجل بعد؛ صلاحية متغيرات GitHub رُفضت سابقًا403، فيسجلها المالك. GitHub API أكد نجاح CI run39115166655 للدفعة428ef2c؛ Deploy run39115166641 فاشل قبل الإثبات. لم يُعد تشغيل النشر بعد، ولم تُفتح معاينة مستضافة من الوكيل. متابعة التسجيل والنشر: بعد عرض القيمة المولدة الصحيحة أفاد المالك «تم الحفظ» في Repository Actions Variable PILOT_SCHEMA_VERIFIED. هذه إفادة تنفيذ من المالك؛ لم يقرأ الوكيل المتغير مباشرة بسبب صلاحية Variables. قُبل POST rerun-failed-jobs للتشغيل39115855993 على22bd6b7 برد201 في2026-10-18T09:37:57Z؛ هذا إثبات بدء الإعادة فقط، لا نجاح الحارس أو البناء أو الرفع. لم يُفتح أو يُشارك رابط معاينة، ولا polling؛ نتيجة التشغيل ومراجعة محاولتين جديدتين والرسم والهاتف ما زالت معلقة. تأكيد النشر: أفاد المالك «نجح»؛ تحقق الوكيل مرة واحدة عبر GitHub API من completed/success للتشغيل39115855993 attempt2 على22bd6b7، job117642075395: Require verified pilot schema وBuild static export وDeploy to Cloudflare Pages كلها success. هذا يثبت قبول المتغير للحارس ونجاح البناء والرفع لهذا التحديث، لا اختبار المحاولات أو الرسم أو الهاتف. لم يُفتح أو يُشارك رابط معاينة من الوكيل؛ ينتقل المالك للنسخة الجديدة من تعليق النشر لاستخدامها في الاختبار. تحقق النسخة المنشورة بإفادة المالك: بعد فتح النسخة الجديدة بحساب المشارك أفاد بتنفيذ محاولتين جديدتين، ثم أرسل لقطة تدريب بالعربية على الحاسوب تظهر8 محاولات محفوظة ورسمًا بنقطتين ونص2 محاولة قابلة للمقارنة. عند فتح قراءة قيم الرسم أكد «نعم تطابقتا» مع نتيجتي المحاولتين؛ لم يرسل رقمي الدرجتين فلا يُنسب له رقم أو تحسن مقداري. بعد طلب تجربة الهاتف لنفس المحاولتين وقراءة القيم وتفاصيل المحاولة والتبديل EN/AR، أفاد «نعم كل اشي تمام». هذا دليل تشغيل وصورة من المالك، لا تشغيل متصفح مستضاف من الوكيل ولا audit/axe حي. لا حذف أو إعادة ختم للماضي؛ تبقى القديمة محفوظة والمقارنة متوافقة. التوثيق النهائي فقط في docs/HANDOFF.md وdocs/project-status.md؛ ثبت أن بقية شجرة العمل مطابقة للتحديث المنشور22bd6b7، فلا إعادة فحوص التطبيق أو الهاتف لمجرد توثيق النتائج. RAD-058 review/owner حتى المراجعة وحسم حد بصمة النصوص؛ لا ready/merge/auto-merge، ولا ترحيل أو حذف جديد. أُكد أيضًا completed/success لـCI run39115855958 على22bd6b7 عند إغلاق دفعة التوثيق؛ لا متابعة دورية لتشغيل ما بعد دفع التوثيق النهائي. MY-ATTEMPTS-3: طلب المالك هوية مقارنة مستقلة تحفظ الأصل وتجهيز تصفير اختياري. بعد شرح القديم والجديد اعتمد الاستثناءين المحددين ثم قال «تمام عدل الحارسين ضمن النطاق فقط»: saved-training.test.ts ينقل فصل البصمة إلى التاريخ بلا هوية ويثبت توافق الجديد مع تغيير النص؛ migration-chain.test.ts يسمح بعمود comparison_version وقيد صيغته المسمى فقط. لا تغيير درجات أو hashes أو CSV. طلب استثناء ثالث محدد في pilot-db/record-contracts.test.ts بعد فشل قائمة الأعمدة/nullable وعدد الدوال؛ لم يعتمد أو ينفذ بعد. docs/PILOT_SUPABASE_SETUP.md#practice-comparison-version و#practice-optional-reset للعقد وإجراء المالك؛ لا تقرير منفصل. اختار المالك جميع محاولات Practice للمعاينة فقط دون إذن حذف. البيئة الجديدة observations_current=true، لا secrets/runtime_variables/outbound_identities مهيأة، ومضيف Supabase غير مدرج؛ network_policy.state=unknown لا يثبت enforcement. لم ينفذ اتصال إداري أو catalogue أو عد حي أو نسخة حية؛ إجراء قراءة repeatable read محدود المخرجات ومهلة10ثوان في supabase/checks/practice-reset-inspect.sql جُرب محليًا دون تغيير بيانات، ولا حذف SQL قبل مراجعة catalogue الحي. النسخة والاستعادة الخاصة ومنع سباق الكتابة/النسخ القديمة تجهيز للمالك فقط. GitHub تحقق مرة في البداية: PR88 open/draft وغير مدموج، CI39117243804 وDeploy39117243835 ناجحان للتحديث السابق؛ لا إعادة للفحوص الحية المستوفاة ولا تشغيل ترحيل التدريب القديم. تنفيذ الدفعة19 ملفًا حتى استثناء الحارس الثالث: definitionVersion الأصلية مطابقة، comparison_version مستقلة nullable دون backfill، رقم محرك التقييم ثابت لعدم تغير معناه. الإسقاط /1 يحتفظ بقواعد snapshot ويستبعد فروع النص والعرض المحددة، ويلتقطه evaluate قبل الانتظار دون تغيير JSON النتيجة. الكاتب ينتظر الهوية ويقرأها من WeakMap النتيجة؛ clone بلا دليل يبقى null/unknown. RPC إضافية training_page_v1_with_comparison تستدعي v1 المحفوظة بصلاحياتها وتثري20 صفًا كحد أقصى. التاريخ بلا هوية يقارن بالبصمة الأصلية ولا يوصل بالجديد؛ الإصدار المستقبلي الصحيح يبقى في السجل ويُستبعد من الرسم حتى يدعمه القارئ. ترحيل20261020000500_practice_comparison.sql لم يُطبق على الإنتاج. فحص comparison-ready.sql منفصل يحفظ عقد training-ready.sql القديم، والحارس يربط الفحصين وسلسلة SQL؛ الإثبات السابق سيحجب النشر الجديد عمدًا حتى إذن تطبيق جديد والتحقق المطلوب. لم يُولد أو يُسجل إثبات جديد، ولم تُفتح معاينة. اختبار الكاتب الحقيقي عُدل بالاستثناء المعتمد، وبقيت توقعات الدرجات/CSV/hashes القديمة دون تغيير؛ موائم SQL يحفظ null كنول SQL بدل نص JSON. مقارنة اصطناعية تحفظ درجتي النتائج نفسها رغم تغيير النص، وتفصل القواعد/الأوزان/العتبات/البوابات/الهندسة/النموذج/المحرك؛ اختبار PostgreSQL إضافي يثبت RLS ورفض تحديث/حذف العميل ورفض النطاق الآخر والهوية غير الصحيحة والقراءة المستقبلية دون تخمين. QA محلي نهائي: build:pages بإعداد اصطناعي ناجح؛ docs:test23؛ التدقيق scripts/qa/my-attempts-audit.mjs نجح1148 تحققًا/76axe EN/AR390/1440 دون مخالفات A/AA أو تمرير أفقي مع لوحة مفاتيح، ومراجعة لقطتي ar390 لتغيير النص وen1440 لتغيير القواعد. الأرقام74/77 داخل التدقيق اصطناعية وليست درجات المالك الحية. البنية المحلية بدأت باعتمادات ناقصة ففشل typecheck؛ استُوفيت بـnpm ci دون تغيير lockfile. تثبيت أداة المتصفح بالتزامن مع البناء سبّب فشل ملف Next؛ أُعيد npm ci وعُزلت Playwright خارج الاعتمادات المقفلة، ونجح البناء بعدها. فشل الفحص الكامل الأول1967/1969 في حارس الأعمدة الثالث وفي عقد readiness القديم؛ حُل الثاني بإضافة probe مستقلة دون تعديل اختبار profile-read. الاختبارات المركزة للحفظ والجاهزية والعزل10، ثم اختبارات الهوية والسلسلة8 ناجحة؛ ليس هذا ادعاء نجاح check الكامل قبل استثناء الحارس المتبقي. docs:check بلا أخطاء أو تنبيهات وstatus:check وdiff ناجحة مع بقاء تعارض RAD-024. لا تعديل محتوى حالة أو محاكي أو احتساب درجات أو ماركر أو مشاهد أو goldens/hashes أو صور. حدود الصيانة الدلالية يدوية، والمقارنة على الصفحة، والعد الشامل له مهلة/لا ادعاء سعة10×. التصفير ليس علاج الرسم؛ إجراء النسخ/الاستعادة جُهز فقط ولم ينفذ حيًا. نتيجة الفحص الكامل النهائي بعد فصل probe الجاهزية: typecheck وlint ناجحان، و1968 من1969 اختبارًا في103 ملفات ناجحة؛ الفشل الوحيد القائمة المغلقة للأعمدة في src/features/pilot-db/record-contracts.test.ts:68 بسبب attempts.comparison_version. الملف الثالث بقي مطابقًا لرأس المسودة دون تعديل؛ يُنتظر الاعتماد المحدد للأعمدة/nullable وعدد الدوال2→3. build:pages النهائي ناجح بالاعتمادات المقفلة. لا ادعاء CI جديد ناجح أو نشر الدفعة؛ الدليل الجديد محلي، وDeploy سيحجب المخطط الجديد بالإثبات السابق حتى إجراء التحقق. متابعة اعتماد الحارس الثالث2026-10-18: بعد شرح النطاق والفشل طلب المالك «تمام ابدا العمل» مع صور CI/Deploy. GitHub API أكد فشل CI run39119194305/job117651112812 في npm test والتوقع src/features/pilot-db/record-contracts.test.ts:68 بسبب العمود الجديد؛ docs وtypecheck وlint السابقة ناجحة والبناء لم يبدأ في CI. Deploy run39119194306/job117651112987 فشل في Require verified pilot schema قبل البناء والرفع؛ التحذيرات العامة عن Node/Ubuntu ليست سبب الفشل المثبت. لا دليل من الصورة على قيمة Variables الحالية، ولا افتراض أنها فارغة. نُفذ الاستثناء الثالث المحصور: العمود ضمن القائمة، nullable له مع الاسم، وعدد الدوال2→3 واسم RPC الجديدة؛ كل توقعات البيانات/الدرجات والدوال القديمة والمنح والسياسات بقيت كما هي. الميزانية4 ملفات (الاختبار والقرارات والحالة وHANDOFF) ووصف PR؛ لا تغيير للتطبيق أو SQL أو حارس النشر. الجاهزية الحالية observations_current=true وnetwork_policy.state=enforced بلا secrets/runtime_variables/outbound_identities؛ لا اتصال إداري أو بيانات جلسة أو جمع أسرار. لا تطبيق إنتاج أو تغيير إثبات أو حذف أو ready/merge/auto-merge. أصل الأحكام وروابط أدلتها محفوظة؛ الاستثناء المحدد توسع بالاعتماد فقط. التحقق بعد الاستثناء الثالث: الاختبار المعني7/7 ناجح، ثم npm run check كامل ناجح: typecheck وlint و1969 اختبارًا في103 ملفات، بما فيها credits19. docs:check بلا أخطاء أو تنبيهات وstatus:check --base origin/main --require-previous وdiff ناجحة؛ تعارض RAD-024 السابق محفوظ. لم يُعد البناء أو تدقيق المتصفح الناجحان لأن التطبيق وSQL لم يتغيرا؛ دليل build:pages والتدقيق1148/76axe محفوظ في الدفعة السابقة. لا ادعاء نجاح CI الجديد قبل نتيجته؛ فشل GitHub السابق مؤكد بحدوده ويعالج هذا الاستثناء توقعه المحدد. بقي النشر محجوبًا دون تغيير Variables أو إثبات أو إعادة تشغيل؛ يلزم إذن الترحيل الجديد والتحقق من catalogue والخدمة الجديدة، ولا إعادة لترحيل التدريب والاسم السابق. RAD-058 review/owner وnext_id=RAD-059؛ لا مهمة جديدة أو دمج أو حذف. متابعة تأجيل الاتصال2026-10-18: قال المالك «نكمل التعديلات و نعمل الاتصال الاداري اخر اشي لانو اللابتوب مش معي». استُكمل التجهيز دون طلب أسرار أو اتصال/تطبيق إنتاج. الميزانية5 ملفات: scripts/pilot/comparison-service-check.js واختباره الجديد ودليل الإعداد والحالة وHANDOFF؛ لا تغيير التطبيق أو SQL أو الاختبارات القديمة. الإجراء القديم الناجح باقٍ؛ الإجراء الإضافي يختبر RPC المقارنة الجديدة مباشرة عبر الجلسة العادية الموجودة من متصفح الحاسوب بعد إذن الترحيل وفحصي catalogue. Auth وapproved وملخص own أولًا؛ owner all/selected وتاريخ المشارك المحدد، وparticipant رفض403/42501 لنطاق الآخر/all في الملخص والتاريخ. قراءات بحد1 بلا متابعة صفحات أو كتابة، ومضيف ثابت، وإخراج RADLAB_COMPARISON_SERVICE_CHECK منقح بعقد مستقل وpair مطابق للحسابين دون UUID/جلسة/درجات/بصمة المحاولة. witness historical-null يثبت وجود الحقل فارغًا فقط؛ identity-v1 صيغة هوية لا إثبات كتابة أو تطابقها؛ المستقبل لا يدعي توافق الرسم. الإجراء لا يولد أو يسجل إثبات النشر؛ لا PASS حي جديد أو count/backup حي. docs/PILOT_SUPABASE_SETUP.md#comparison-owner-service-check للتشغيل المؤجل وحدوده. لا فحص هاتف أو console الآن. عند بداية المتابعة: CI السابق321d363 كان جاريا، وDeploy39156606988 فشل؛ لا إعادة نشر أو تعطيل الحارس. لا إعادة بناء أو تدقيق متصفح التطبيق الناجحين لأن كوده وSQL لم يتغيرا. تحقق التسليم لهذه المتابعة: comparison-service-check.test.ts اجتاز25 اختبارًا محليًا، وtypecheck وlint للملفين ناجحان؛ docs:check بلا أخطاء/تنبيهات وstatus:check وdiff ناجحة مع حفظ تعارض RAD-024. لم يُعد الفحص الكامل أو البناء أو audit التطبيق الناجحة لأن الإضافة إجراء تشغيل واختباره فقط؛ دليل1969/103 للدفعة السابقة محفوظ، ولا يُسمى هذا PASS حيًا. عند التسليم أكد GitHub completed/success لـCI run39156606980/job117761025486 على321d363، وcompleted/failure لـDeploy39156606988/job117761026117؛ قراءة حالة واحدة في التسليم لا متابعة دورية. الفحص الجديد لم يُشغل حيًا، والاتصال والترحيل مؤجلان حتى اللابتوب ولا يُطلب اعتمادهما الآن. لا تغيير old live-service-check أو أي توقع محمي أو SQL أو Variables أو main أو نشر أو حذف. متابعة استئناف SQL2026-10-19: طلب المالك «تمام خلينا نبدا»، ثم صورة SQL Editor طابقت rad-lab-pilot/main/PRODUCTION وref vlacestfruxooznrcjqc. أُعطي استعلام catalogue للقراءة فقط، اختُبر محليًا في حالات غياب الأساس/قبل الإضافة/جزئي/موجود، ثم أرسل المالك base_rpc_present=true وcomparison_column_present=false وcomparison_constraint_present=false وcomparison_rpc_present=false وinspection_result=COMPARISON_NOT_PRESENT. هذا دليل قراءة من تشغيل المالك، لا تنفيذ ترحيل أو اتصال إداري من الوكيل، ولا يثبت جاهزية جميع ACL/RLS. GitHub API أكد completed/success لـCI39157102754 على3eda6c8 وcompleted/failure لـDeploy39157102747؛ PR88 مفتوح Draft وغير مدموج. البيئة الجديدة observations_current=true بلا secrets/runtime_variables/outbound_identities، وnetwork state unknown لا يثبت enforcement؛ لا اتصال إداري مهيأ. جُهز ملف SQL للتطبيق اليدوي المحدد، من بايتات الترحيل الجديد20261020000500_practice_comparison.sql وكتل DO من training-ready.sql وcomparison-ready.sql دون تعديل مصادرها. يبدأ بمعاملة ومهلة قفل3ثوان واستعلام15ثانية وقفل attempts، يفحص التدريب، ويرفض وجود أي عمود/قيد أو overload باسم RPC الجديدة، ثم يطبق الترحيل الجديد ويفحصه قبل COMMIT ويطبع COMPARISON_UPDATE_APPLIED بعد الحفظ. بصمة ملف التنفيذ المحروس1554e60fa594a457769a2ff70784169f881097efc7044aed886fe5d6e5e81d08. اختبار اصطناعي محلي أثبت التطبيق والحفاظ على قيم attempts/feedback/events/profiles وكل تعريفات الدوال القديمة وACL، وNULL للهوية التاريخية، والتراجع الكامل عند فشل متأخر، ورفض الجزئي/overload/إعادة التنفيذ؛ لا DB حي أو أسرار مستخدمة. ملف التنفيذ معروض للمراجعة في وصف PR؛ لا يثبت ذلك اعتمادًا عامًا أو تطبيقًا إنتاجيًا. ميزانية تحديث المستودع ملفا الحالة وHANDOFF فقط مع وصف PR؛ لا تغيير التطبيق أو SQL الأصلي أو حارس النشر أو الاختبارات المحمية. ينتظر نتيجة تنفيذ المالك المحدد قبل الخدمة والإثبات؛ لا حذف أو إعادة ترحيل التدريب السابق أو backfill أو ready/merge/auto-merge. دليل تنفيذ ترحيل المقارنة2026-10-19: بعد تقديم الملف المحروس الكامل المحدد للمشروع المطابق مع توضيح أنه إضافة فعلية للإنتاج بعمود nullable وRPC قراءة فقط، أعاد المالك جدول result=COMPARISON_UPDATE_APPLIED. هذا إفادة تطبيق من SQL Editor الخاص بالمالك، لا اتصال إداري من الوكيل. وفق الملف المقدم، النتيجة بعد COMMIT، وفحص training-ready قبل الإضافة وفحص comparison-ready قبل الحفظ ضمن المعاملة، مع حارس رفض الجزئي/إعادة التنفيذ ومهل محدودة. تقبل الإفادة بحدودها ولا تُنسب إلى Auth/PostgREST أو عزل الخدمة الجديدة أو كتابة محاولتين أو نجاح الرسم؛ يلزم سطرا RADLAB_COMPARISON_SERVICE_CHECK من المالك والمشارك بعقد practice-comparison/1 وpair متطابق. لم تُطلب إعادة SQL الناجحة، ولم يُولد/يسجل إثبات أو يُعد نشر أو يفتح رابط مستضاف أو يُحذف شيء. لا تمنح العملية إذن حذف أو تغييرات إنتاج أخرى. الترحيل الأصلي وكتل الفحص مطابقة دون تعديل، وملف التنفيذ ببصمته المسجلة في الدليل السابق. الميزانية3 ملفات توثيق فقط (دليل الإعداد والحالة وHANDOFF) ووصف PR؛ لا تغيير التطبيق أو SQL أو اختبارات أو حارس نشر. اسم وأدوار وموافقات الحسابات والنتائج التاريخية محفوظة ضمن نطاق الإجراء، ولا backfill. RAD-058 review/owner وnext_id=RAD-059؛ المقارنة/السجل لا يتطلبان تنظيفًا. فحص خدمة المقارنة الحي2026-10-19 من تشغيل المالك، لا اتصال الوكيل: owner PASS عند07:23:56Z وparticipant PASS عند07:25:07Z بالعقد practice-comparison/1 والزوج المتطابق6d954fdcf76b93a794d3db5eff4a864ba71cd6b4988261d789a852823791464d؛ شمل المالك own/all/selected والتاريخ، وشمل المشارك own مع رفض other/all في الملخص والتاريخ. الشاهد historical-null يثبت إتاحة الحقل التاريخي الفارغ فقط، لا كتابة هوية جديدة أو نجاح الرسم. وُلد محليًا من الملفات الحالية والمشروع الثابت pilot-v1:43453d125fc260b20062d1d95a21eeead6c8bc720da7f60dafb89189ae26f3f0؛ لم يسجل أو يعد النشر. متابعة النشر والتجربة2026-10-19: أفاد المالك بحفظ قيمة الإثبات الجديدة في Repository Actions Variable؛ لم يقرأها الوكيل مباشرة. أعاد الوكيل failed jobs للتشغيل39216271584 فقبل GitHub الطلب201؛ ثم أكد API completed/success للمحاولة2 على82dfdb0، job117942244903، مع نجاح Require verified pilot schema وBuild static export وDeploy to Cloudflare Pages وتعليق الرابط. لا فتح أو مشاركة معاينة من الوكيل. على رابط المعاينة فتح المالك حساب المشارك ونفذ محاولتين جديدتين للحالة نفسها؛ لقطة Training تعرض2 compatible attempts والقيم الفعلية66.3 عند10:39 و55.4 عند10:40، وأكد تطابق الرسم. ثم اختبر الهاتف وأفاد100%: القيم والتفاصيل والتبديل EN/AR بلا تمرير أفقي أو قطع. هذه إفادة وصورة من المالك، لا تشغيل متصفح الوكيل؛ لا حذف أو backfill. مسار المقارنة مكتمل وينتظر مراجعة Draft فقط.",
      "completion_evidence": "دُمج PR #88 في main عند 42782d7 بتاريخ2026-10-19. GitHub: Deploy39218700486 وCI39218700459 ناجحان، بما فيه الحارس والاختبارات والبناء والرفع. سبق ذلك تطبيق SQL المحروس وفحص خدمة متبادل بعقد practice-comparison/1 وpair متطابق، ثم محاولتان فعليتان66.3 و55.4 ورسم صحيح وهاتف/تفاصيل/EN/AR ناجحة. بعد نشر main راجع المالك الإنتاج وأكد أن كل شيء يعمل. لا حذف أو backfill؛ التصفير مؤجل ومستقل."
    },
    {
      "id": "RAD-059",
      "title": "شرط ما قبل تفعيل Assess لناس حقيقيين: المراقبة والإلغاء والتكلفة",
      "status": "done",
      "priority": "high",
      "description": "أُغلقت بقرار المالك 2027-01-01 باعتماد البنود الـ3 مخاطرَ مسجّلة؛ [القرار](DECISIONS.md#assess-owner-closures-2027-01-01).",
      "source_ref": "docs/DECISIONS.md#assess-trial-closeout-owner-2026-10-22؛ docs/archive/reports/2026-10/ASSESS_TRIAL_FINAL_REPORT_2026-10-22.md؛ docs/archive/reports/2026-10/ASSESS_CONTINUOUS_OPERATIONS_2026-10-22.md؛ docs/DECISIONS.md#rad059-stop-owner-2026-10-29؛ docs/RAD-059_OPERATIONS_DESIGN.md؛ docs/archive/reports/2026-10/RAD-059_REPORT_2026-10-29.md؛ docs/RAD-059_PHONE_RUNBOOK.md؛ docs/RAD-059_PHONE_PACKET.md؛ docs/archive/reports/2026-10/RAD-059_OWNER_DRY_RUN_2026-10-29.md؛ docs/archive/reports/2026-10/RAD-060_PHASE1_REPORT_2026-10-29.md#rad059-budget-owner-2026-10-29؛ docs/DECISIONS.md#rad086-supavisor-finding-owner-2026-11-01؛ docs/RAD-086_REPORT_2026-10-31.md#supavisor-finding-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md#db-day-2026-11-01؛ docs/TEST_CLEANUP_REPORT_2026-11-02.md#owner-closures؛ docs/DECISIONS.md#rad059-alternate-owner-2026-11-02؛ docs/RAD-059_ALTERNATE_REPORT_2026-11-02.md؛ docs/DECISIONS.md#rad059-protocol-review-owner-2026-11-02؛ docs/DECISIONS.md#rad059-implementation-owner-2026-11-02؛ docs/RAD-085_FIXES_REPORT_2026-11-02.md#closure؛ docs/RAD-085_WINDOW_REPORT_2026-11-02.md؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/LAUNCH_RECORDS_REPORT_2026-11-03.md؛ docs/DECISIONS.md#assess-window-owner-2026-11-03؛ docs/DECISIONS.md#assess-window-review-owner-2026-11-03؛ docs/ASSESS_ENABLEMENT_WINDOW_RUNBOOK.md؛ docs/archive/reports/2026-11/ASSESS_WINDOW_2026-11-04.md؛ docs/DECISIONS.md#assess-push-owner-2026-11-04؛ docs/archive/reports/2026-11/ASSESS_WINDOW_2026-11-05.md؛ docs/DECISIONS.md#assess-window-2026-11-05-owner؛ docs/DECISIONS.md#assess-self-service-owner-2026-11-05؛ docs/DECISIONS.md#assess-p7-readiness-owner-2027-01-01؛ docs/DECISIONS.md#assess-p7-live-partial-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md؛ docs/DECISIONS.md#assess-owner-closures-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md",
      "done_when": "إيصال P7 الأصلي ورفض الاعتماد القديم وتمرين البديل البشري (OD7) مُنجزة في نافذة التشغيل الأخيرة ضمن RAD-105، أو يقبلها المالك مخاطر مسجّلة.",
      "completion_evidence": "قرار المالك 2027-01-01 (docs/DECISIONS.md#assess-owner-closures-2027-01-01) باعتماد البنود الـ3 (إيصال P7، رفض الاعتماد القديم، وتمرين OD7) مخاطرَ مسجّلة وفق done_when بعد التفعيل الحي لـr3؛ التقرير docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md."
    },
    {
      "id": "RAD-060",
      "title": "زر إغلاق إسناد Assess ضمن جلسة إصلاحات الواجهة",
      "status": "done",
      "priority": "medium",
      "description": "أُغلقت بقرار المالك 2027-01-01 بعد #157/#158 وفحص D8 والإغلاق الحي لـTest 3؛ الدليل في completion_evidence.",
      "source_ref": "docs/RAD-061_BATCH4_REPORT_2026-10-22.md#rad-060-decision؛ docs/DECISIONS.md#assess-trial-closeout-owner-2026-10-22؛ scripts/pilot/assess-close-assignment.js؛ docs/archive/reports/2026-10/RAD-085_SQL_REPORT_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-085_SQL_CONTRACTS_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-060_RAD-062_RECONCILIATION_2026-10-29.md؛ أمر المالك استئناف التخطيط فقط2026-10-29؛ docs/DECISIONS.md#assess-phase1-owner-2026-10-29؛ docs/archive/reports/2026-10/RAD-060_PHASE1_REPORT_2026-10-29.md؛ docs/archive/reports/2026-10/RAD-060_PHASE1_FOLLOWUP_2026-10-29.md#owner-phone-check؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/DECISIONS.md#assess-p7-live-partial-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md؛ docs/DECISIONS.md#assess-owner-closures-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md",
      "done_when": "نتيجة الإغلاق الحي والتنافس وفقد ACK ضمن النطاق المأذون؛ المرحلة1 مقبولة (D8).",
      "completion_evidence": "دُمج #157/#158 مع CI/Deploy خضراء وفحص D8، وأُثبت حيًا 2027-01-01 05:21 UTC إغلاق Test 3 وتكراره idempotent دون خطأ؛ أمر المالك بالإغلاق مع تسجيل عدم تنفيذ اختبارَي revision وفقد ACK (docs/DECISIONS.md#assess-owner-closures-2027-01-01، docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md)."
    },
    {
      "id": "RAD-061",
      "title": "تدقيق وتنظيف الكود قبل ميزات Assess الكبيرة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تدقيق وتنظيف الكود قبل ميزات Assess الكبيرة؛ [الدليل](archive/status-archive.md#rad-061).",
      "source_ref": "docs/RAD-061_CODE_AUDIT_REPORT_2026-10-22.md؛ docs/RAD-061_BATCHES_2_3_5_6_REPORT_2026-10-22.md؛ docs/RAD-061_BATCH4_REPORT_2026-10-22.md؛ docs/DECISIONS.md#assess-authoring-owner-2026-10-22؛ AGENTS.md قواعد refactor؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22؛ .github/workflows/deploy-pages.yml؛ .github/workflows/ci.yml",
      "completion_evidence": "PRs مدموجة #100 و#101 و#102 و#103 (CLN-042)؛ docs/RAD-061_CODE_AUDIT_REPORT_2026-10-22.md وdocs/RAD-061_BATCH1_REPORT_2026-10-22.md وdocs/RAD-061_BATCHES_2_3_5_6_REPORT_2026-10-22.md وdocs/RAD-061_BATCH4_REPORT_2026-10-22.md؛ الخيار (ب) لحد الوقت موثق بمحفّزاته في تقرير الدفعات. الدمج لا يثبت نتيجة deploy."
    },
    {
      "id": "RAD-062",
      "title": "متطلبات رفع أسئلة Assess: كتابي بتصحيح الأستاذ، دور مشرف، أداة جدول",
      "status": "done",
      "priority": "high",
      "description": "أُغلقت بقرار المالك 2027-01-01 بعد 5ب (#206) وإثبات موافقة v3 حيًا؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#assess-authoring-owner-2026-10-22؛ docs/DECISIONS.md S-ASSESS-7 وS-ASSESS-11؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22؛ docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/archive/reports/2026-10/RAD-060_RAD-062_RECONCILIATION_2026-10-29.md؛ أمر المالك استئناف التخطيط فقط2026-10-29؛ docs/DECISIONS.md#assess-phase1-owner-2026-10-29؛ docs/archive/reports/2026-10/RAD-062_PHASE2_DESIGN_2026-10-29.md؛ docs/archive/reports/2026-10/RAD-060_PHASE1_FOLLOWUP_2026-10-29.md#rad064-closed-targets؛ أمر المالك تصميم المرحلة2 فقط2026-10-29؛ docs/DECISIONS.md#rad062-phase2-owner-2026-10-29؛ docs/archive/reports/2026-10/RAD-062_PHASE2_OWNER_DECISIONS_REPORT_2026-10-29.md؛ اختيارات المالك على #159 بتاريخ2026-10-29؛ أمر المالك تنفيذ4أ فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_PHASE4A_REPORT_2026-10-30.md؛ docs/DECISIONS.md#random-question-pool-owner-2026-10-30؛ أمر المالك خطة3+5أ المعتمدة وتعديل الجزء2 وتنفيذ P0 فقط2026-10-30؛ docs/DECISIONS.md#rad062-plan-3-5a-owner-2026-10-30؛ docs/archive/reports/2026-10/RAD-062_3-5A_PLAN_2026-10-30.md؛ docs/archive/reports/2026-10/RAD-062_P1_NAME_REPORT_2026-10-30.md؛ أمر المالك استثناء20ملفًا لمرة واحدة لإصلاح CI في #166؛ أمر المالك تنفيذ P2 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P02_PROVENANCE_REPORT_2026-10-30.md؛ أمر المالك دمج P3+P4 في مسودة واحدة لهذه الليلة2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P03_P04_REPORT_2026-10-30.md؛ أمر المالك تنفيذ P5 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P05_REPORT_2026-10-30.md؛ أمر المالك تنفيذ P6 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P06_REPORT_2026-10-30.md؛ أمر المالك تنفيذ P7 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P07_REPORT_2026-10-30.md؛ أمر المالك تنفيذ P8 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P08_REPORT_2026-10-30.md؛ أمر المالك تنفيذ P9 فقط2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P09_REPORT_2026-10-30.md؛ docs/RAD-062_P09_LAPTOP_RUNBOOK.md؛ أمر المالك P9b2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P09B_REPORT_2026-10-30.md؛ أمر المالك P10 واستثناء الميزانية وتصحيح مستهلكي المؤجل2026-10-30؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ أمر متابعة P10 على #175 بسقف34 وترتيب marker قبل merge2026-10-30؛ تشخيص M02/55000 واختلاف collation في متابعة #175؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ متابعة2026-10-31: تنفيذ initializer المراجع قبل M01 لم يرفع M02/55000؛ D3 contract rows=1/exact=true قبل وبعد، sharing initialized=true؛ دليل التقرير P10، بلا تغيير كود أو SQL؛ أمر المالك2026-10-31 إصلاح collation في M01–M08 غير المطبقة والفحصين وسابقة restore بنفس collation؛ أمر المالك2026-10-31 إصلاح توافق v1 في M06 وتدقيق دوال v1 في M06/M08؛ موافقة المالك2026-10-31 على ميزانية35 وإفادته بـcheck خضراء على 46961c5؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md.؛ أمر المالك RAD-062 Part2 ICU en-US2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ docs/DECISIONS.md#rad086-icu-owner-2026-10-31؛ قرارا المالك D1/D2 بعد STOP2026-11-01؛ docs/DECISIONS.md#rad062-p10-icu-d3-owner-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ قرار المالك D3 وإضافته3b2026-11-01؛ docs/DECISIONS.md#rad062-p10-not-null-owner-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ قرار المالك D3-c2026-11-01؛ docs/DECISIONS.md#rad062-p10-not-null-owner-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ أمر المالك بروفة RAD-086 الموحدة2026-11-01؛ docs/DECISIONS.md#rad062-owner-rehearsal-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ أمر المالك تشخيص STOP وإثبات السبب من CI قبل إصلاح auth2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ CI إصلاح auth علىa7f1275: نجاح الاتصال ثم STOP pre_frozen_b قبل M01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ تصحيح المالك لحكم B المستعادة وإعادة P9b2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P09B_REPORT_2026-10-30.md؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ قياس CI17.11 علىb72788f قبل ترميز relations ثم CI3781d89: B مقبولة وSTOP M01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md؛ docs/DECISIONS.md#rad062-final-campaign-2026-11-01؛ docs/DECISIONS.md#rad062-config-acl-approved-2026-11-01؛ docs/DECISIONS.md#rad062-d-names-2026-11-01؛ docs/archive/reports/2026-10/RAD-062_P10_REPORT_2026-10-30.md#db-day-2026-11-01؛ docs/DECISIONS.md#db-followups-owner-2026-11-01؛ #175 merged e17ee49؛ أمر المالك تنفيذ4ب2026-11-01؛ docs/RAD-062_PHASE4B_REPORT_2026-11-01.md؛ docs/DECISIONS.md#rad062-4b-scope-owner-2026-11-01؛ #190؛ فحص هاتف المالك الجزئي2026-11-01؛ docs/RAD-062_PHASE4C_REPORT_2026-11-01.md#phone-check؛ أمر المالك تنفيذ4ج2026-11-01؛ docs/DECISIONS.md#rad062-4c-owner-2026-11-01؛ #191 merged؛ إفادة المالك الهاتفية PARTIAL بعد #191 بتاريخ2026-11-01؛ docs/RAD-062_PHASE4D_REPORT_2026-11-01.md#phone-check؛ أمر المالك تنفيذ4د وإضافة E؛ docs/DECISIONS.md#rad062-4d-owner-2026-11-01؛ أمر المالك تنفيذ5ب2026-11-02؛ docs/RAD-062_PHASE5B_REPORT_2026-11-02.md؛ أمر المالك تصميم تفويض المشرف فقط2026-11-02؛ docs/DECISIONS.md#rad062-supervisor-grading-owner-2026-11-02؛ docs/RAD-062_SUPERVISOR_GRADING_DESIGN_2026-11-02.md؛ أمر المالك تنفيذ دفعة الخادم الخاملة2026-11-02؛ docs/RAD-062_SUPERVISOR_GRADING_SERVER_REPORT_2026-11-02.md؛ #199 merged 3c887cb؛ إفادة المالك تدقيق المراجع2026-11-02؛ docs/RAD-062_M09_PROMOTION_REPORT_2026-11-02.md؛ قرارات استئناف PR #200 بسقف15 واستثناء الهوية التاريخية2026-11-02؛ استثناء SHA المراجع في inspectM09 ورفض git archive2026-11-02؛ قرار successor check وثابت M08_CHECKS ورفع السقف17 بتاريخ2026-11-02؛ تدقيق المراجع المنقول بواسطة المالك علىa31e46b؛ قرار M08_CHECKS الموحد وسقف19 وتصحيح تصنيف readiness-diagnostic2026-11-02؛ docs/TEST_CLEANUP_REPORT_2026-11-02.md#owner-closures؛ أمر المالك تنفيذ شاشة5ب بعدM09 مع إرجاء إغلاق نافذتها للدفعة المتوازية؛ docs/RAD-062_PHASE5B_SCREEN_REPORT_2026-11-02.md؛ مراجعة المالك وإذن إصلاح الرفض القطعي على#206؛ docs/RAD-062_PHASE5B_REJECTION_FIX_REPORT_2026-11-02.md؛ docs/DECISIONS.md#rad059-implementation-owner-2026-11-02؛ docs/DECISIONS.md#assess-p7-readiness-owner-2027-01-01؛ docs/DECISIONS.md#assess-p7-live-partial-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md؛ docs/DECISIONS.md#assess-owner-closures-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md",
      "done_when": "إقرار إفصاح موافقةP2 قبل فتح البوابة واستيفاء شروط الإطلاق المتبقية؛5ب مغلقة بإفادة المالك2026-11-02.",
      "completion_evidence": "أُغلقت 5ب (#206، فحص الهاتف 2026-11-02)، وأُثبت حيًا 2027-01-01 05:02 UTC بقاء وقابلية عرض نص assess-written-2026-11-02-v3 بعد التحديث؛ أمر المالك بالإغلاق مع بقاء RAD-105/063/056 مفتوحة (docs/DECISIONS.md#assess-owner-closures-2027-01-01، docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md)."
    },
    {
      "id": "RAD-063",
      "title": "النسخ الاحتياطي والمراجعات المستقلة لـAssess: آخر خطوة",
      "status": "planned",
      "priority": "high",
      "description": "آخر خطوة بعد دمج #96 واكتمال المراحل: نسخة احتياطية شاملة واستعادة مجربة، ومراجعات O108 والمصادر والتراخيص والطبي وMarker. بقرار المالك 2026-10-22.",
      "source_ref": "docs/DECISIONS.md#assess-authoring-owner-2026-10-22؛ docs/DECISIONS.md#assess-retention-original-no-backup-2026-10-20؛ docs/O108_REVIEW_PACKET.md؛ docs/archive/reports/2027-01/ACTIVE_TASKS_READINESS_2027-01-01.md",
      "waiting_on": "owner",
      "done_when": "نسخة احتياطية شاملة واستعادة مجربة، ومراجعات O108 والمصادر والتراخيص والطبي وMarker بعد اكتمال المراحل."
    },
    {
      "id": "RAD-064",
      "title": "جرد قراءة فقط للواجهة والمحاكي قبل RAD-062",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: جرد قراءة فقط للواجهة والمحاكي قبل RAD-062؛ [الدليل](archive/status-archive.md#rad-064).",
      "source_ref": "docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md؛ docs/DECISIONS.md#ui-inventory-owner-2026-10-22",
      "completion_evidence": "تقرير الجرد docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md (بلا روابط لقطات ولا بيانات مشاركين)؛ قرار المالك docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ توثيق فقط، لا يثبت صحة أي محتوى طبي."
    },
    {
      "id": "RAD-065",
      "title": "فرز تقرير المختص لمراجعة RAD-019 (وثائق فقط)",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: فرز تقرير المختص لمراجعة RAD-019؛ [الدليل](archive/status-archive.md#rad-065).",
      "source_ref": "docs/DECISIONS.md#review-closure-owner-2026-10-22؛ docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md",
      "completion_evidence": "تقرير الفرز docs/RAD-065_REVIEW_TRIAGE_2026-10-22.md؛ المراجعة المحفوظة docs/RAD-019_AI_ASSISTED_REVIEW_2026-10-22.md؛ قرار المالك docs/DECISIONS.md#review-closure-owner-2026-10-22؛ توثيق فقط، لا يثبت صحة أي محتوى طبي."
    },
    {
      "id": "RAD-066",
      "title": "UI-1: تنظيف تجربة الواجهة",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: UI-1؛ [الدليل](archive/status-archive.md#rad-066).",
      "source_ref": "docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md؛ docs/RAD-066_UI1_REPORT_2026-10-22.md",
      "completion_evidence": "PR #106 مدموج؛ تقرير docs/RAD-066_UI1_REPORT_2026-10-22.md؛ تحقق المالك من الهاتف 2026-10-22 (docs/RAD-068_PART1_REPORT_2026-10-22.md §3): الدخول المستقل، وقاعدة الاسم من ثلاث كلمات، والخروج في القائمة الجانبية، وجملة الحجب في الشروط، والملاحظة القانونية في المصادر."
    },
    {
      "id": "RAD-067",
      "title": "UI-3: تخطيط المحاكي على الهاتف",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: UI-3؛ [الدليل](archive/status-archive.md#rad-067).",
      "source_ref": "docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md؛ docs/RAD-067_UI3_REPORT_2026-10-22.md؛ scripts/qa/simulator-layout-audit.mjs",
      "completion_evidence": "PR #108 مدموج؛ فحوص المالك من الهاتف 1–3 مسجلة في docs/RAD-067_UI3_REPORT_2026-10-22.md (§9–§11)؛ التحقق المُشغَّل وغير المُشغَّل في التقرير نفسه."
    },
    {
      "id": "RAD-068",
      "title": "تصحيحات المحاكي الطبية بعد الفرز",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: تصحيحات المحاكي الطبية بعد الفرز؛ [الدليل](archive/status-archive.md#rad-068).",
      "source_ref": "تقارير الأجزاء: docs/RAD-068_PART1_REPORT_2026-10-22.md؛ docs/RAD-068_PART2_REPORT_2026-10-22.md؛ docs/RAD-068_PART3_REPORT_2026-10-22.md؛ docs/RAD-068_FINAL_REPORT_2026-10-22.md؛ docs/DECISIONS.md#provisional-evidence-owner-2026-10-22؛ docs/RAD-068_PART3_REPORT_2026-10-22.md؛ docs/RAD-068_PART2_REPORT_2026-10-22.md؛ docs/DECISIONS.md#part2-acceptance-owner-2026-10-22؛ docs/DECISIONS.md#text-batch-owner-2026-10-22؛ docs/RAD-068_PART1_REPORT_2026-10-22.md؛ docs/RAD-065_REVIEW_TRIAGE_2026-10-22.md؛ docs/DECISIONS.md#s-items-owner-2026-10-22؛ docs/DECISIONS.md#review-closure-owner-2026-10-22؛ docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md؛ docs/RAD-066_UI1_REPORT_2026-10-22.md (قبول المالك 2026-10-22: البصمات واللقطات للنصوص الخمسة مدرجة في تقرير RAD-068؛ تبقى بدائل «not a diagnostic image»؛ يُحذف «not a diagnostic or clinically validated» من radiograph.educationalNote ويبقى أنها ليست صورة مريض الحالة)",
      "completion_evidence": "PR #109–#112 مدموجة؛ docs/RAD-068_PART1_REPORT_2026-10-22.md؛ docs/RAD-068_PART2_REPORT_2026-10-22.md؛ docs/RAD-068_PART3_REPORT_2026-10-22.md؛ docs/RAD-068_FINAL_REPORT_2026-10-22.md؛ docs/DECISIONS.md#rad072-chest-owner-2026-10-23 (قبول الهاتف 2026-10-23) و#provisional-evidence-owner-2026-10-22."
    },
    {
      "id": "RAD-069",
      "title": "UI-4: A النتيجة؛ B1 الصفحات؛ B2a الثيم؛ B2b الرسومات؛ C لوحة المالك",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: UI-4؛ [الدليل](archive/status-archive.md#rad-069).",
      "source_ref": "docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md؛ docs/DECISIONS.md#rad069a-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-069A_REPORT_2026-10-24.md؛ docs/archive/reports/2026-10/RAD-069A_HASHES_2026-10-24.md؛ docs/DECISIONS.md#rad069b1-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-069B1_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069b2a-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-069B2A_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069b2b-owner-2026-10-24؛ docs/RAD-069B2B_PHASE_A_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069c-owner-2026-10-24؛ docs/RAD-069C1_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069-deferred-db-day-2026-10-24؛ docs/DECISIONS.md#rad069-export-flow-owner-2026-10-24؛ docs/RAD-069C1_REPORT_2026-10-24.md#export-flow؛ docs/DECISIONS.md#rad069c2-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-069C2_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069c2-phase2-deferred-ui-2026-10-24؛ docs/archive/reports/2026-10/RAD-069C2_PHASE2_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad069-db-day-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-069_DB_DAY_REPORT_2026-10-24.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #121/#122/#123/#125/#126/#127/#128/#131؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-070",
      "title": "محرك تغيّر صورة الأشعة اللحظي مع kVp وmAs",
      "status": "deferred",
      "priority": "low",
      "description": "مهمة مستقبلية (F10): تغيّر الصورة لحظيًا مع kVp وmAs. تحتاج مرجعًا ومراجعة الفيزيائي؛ لا أثر بصري مخترع.",
      "source_ref": "docs/DECISIONS.md#ui-inventory-owner-2026-10-22؛ docs/RAD-064_UI_INVENTORY_REPORT_2026-10-22.md",
      "defer_reason": "قرار المالك F10: بعد UI-3 والتصحيحات الطبية؛ يحتاج مرجعًا ومراجعة الفيزيائي."
    },
    {
      "id": "RAD-071",
      "title": "اليد: تقييم وضع الأصابع وبسطها (S10)",
      "status": "deferred",
      "priority": "low",
      "description": "مهمة مستقبلية (S10، S14.2b-R11): تقييم وضع الأصابع وبسطها في فحوص اليد. تحتاج تحكمًا جديدًا في المحاكي ونطاقًا مرجعيًا مستقلًا.",
      "source_ref": "docs/DECISIONS.md#s-items-owner-2026-10-22؛ docs/RAD-065_REVIEW_TRIAGE_2026-10-22.md",
      "defer_reason": "قرار المالك S10: يحتاج تحكمًا جديدًا في المحاكي؛ ليس الآن."
    },
    {
      "id": "RAD-073",
      "title": "منع العلامة من مخططات العظام المتتبَّعة",
      "status": "deferred",
      "priority": "low",
      "description": "فكرة لاحقة (الجزء 3 §7e): مخططات العظام المتتبَّعة مناطقَ منع للعلامة بدل مستطيل التشريح، كالحوض اليدوي. لم تبدأ. مخاطر: إسقاط المخططات على الكاشف مع الدوران وحدّ هامشي؛ تغيير تقييم العلامة فيرفع إصدار التقييم؛ علامة فوق عظم غير متتبَّع (سمسماني)؛ اختبار لكل فحص.",
      "source_ref": "docs/archive/reports/2026-10/RAD-072_PART3_PHASE_A_REPORT_2026-10-24.md#7-بنود-مفتوحة-وقرارات-المالك؛ docs/DECISIONS.md#rad072-3b-owner-2026-10-24؛ docs/DECISIONS.md#rad023-close-rad073-defer-owner-2027-01-02؛ docs/archive/reports/2027-01/RAD-023_RAD-073_OWNER_DECISIONS_2027-01-02.md",
      "defer_reason": "قرار المالك 2027-01-02: أولوية منخفضة وتكلفة ومخاطر عالية لرفع PRACTICE_EVALUATION_VERSION وخطر العظام غير المتتبَّعة؛ لا تبدأ دون أمر مالك مستقل."
    },
    {
      "id": "RAD-072",
      "title": "تصحيحات رسم المشاهد وسلوكها بعد فحص المالك للصور",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: تصحيحات رسم المشاهد وسلوكها بعد فحص المالك للصور؛ [الدليل](archive/status-archive.md#rad-072).",
      "source_ref": "docs/RAD-065_REVIEW_TRIAGE_2026-10-22.md#image-checklist؛ docs/DECISIONS.md#provisional-evidence-owner-2026-10-22؛ docs/RAD-068_PART1_REPORT_2026-10-22.md؛ docs/DECISIONS.md#cleanup-sequencing-owner-2026-10-22؛ docs/DECISIONS.md#rad072-chest-owner-2026-10-23؛ docs/archive/reports/2026-10/RAD-072_PART1_REPORT_2026-10-23.md؛ docs/DECISIONS.md#rad072-1b-owner-2026-10-23؛ docs/archive/reports/2026-10/RAD-072_PART1B_REPORT_2026-10-23.md؛ docs/DECISIONS.md#rad072-2a-hand-owner-2026-10-23؛ docs/archive/reports/2026-10/RAD-072_PART2A_PHASE_A_REPORT_2026-10-23.md؛ docs/archive/reports/2026-10/RAD-072_PART2A_PHASE_B_REPORT_2026-10-23.md؛ docs/DECISIONS.md#rad072-2b-owner-2026-10-23؛ docs/archive/reports/2026-10/RAD-072_PART2B_PHASE_A_REPORT_2026-10-23.md؛ docs/archive/reports/2026-10/RAD-072_PART2B_PHASE_B_REPORT_2026-10-23.md؛ docs/archive/reports/2026-10/RAD-072_PART2C_PHASE_A_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad072-2c-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-072_PART2C_PHASE_B_REPORT_2026-10-24.md؛ DECISIONS.md#rad072-3-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-072_PART3_PHASE_A_REPORT_2026-10-24.md؛ docs/DECISIONS.md#rad072-3b-owner-2026-10-24؛ docs/archive/reports/2026-10/RAD-072_PART3_PHASE_B_REPORT_2026-10-24.md؛ docs/archive/reports/2026-10/RAD-072_PART3B_HASHES_2026-10-24.md؛ docs/DECISIONS.md#rad072-phone-closure-2026-10-24",
      "completion_evidence": "دُمجت #113–#119. فحص المالك الهاتف: 1/1b (#113)، 2a (#114)، 2b (#115) و2c (#116) قبل الدمج (أكد في طلب RAD-069 A، 2026-10-24)، و3 A (#118) وB (#119) أكدهما في RAD-074؛ #117 متابعة وثائق. الأدلة الأصلية في source_ref؛ docs/DECISIONS.md#rad072-phone-closure-2026-10-24."
    },
    {
      "id": "RAD-074",
      "title": "إصلاح أدوات فحص المتصفح على واجهة المحاكي الحالية",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: إصلاح أدوات فحص المتصفح على واجهة المحاكي الحالية؛ [الدليل](archive/status-archive.md#rad-074).",
      "source_ref": "docs/archive/reports/2026-10/RAD-074_QA_TOOLING_REPORT_2026-10-24.md؛ docs/DOCS_CHECKS.md#browser-audits؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #120؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-075",
      "title": "تنظيف وإصلاحات صغيرة: سياسة اللقطات، مهلات حراس scene-dom، وميض الدخول، تشخيص phone-navigation",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تنظيف وإصلاحات صغيرة؛ [الدليل](archive/status-archive.md#rad-075).",
      "source_ref": "docs/archive/reports/2026-10/RAD-075_HOUSEKEEPING_REPORT_2026-10-24.md؛ docs/DECISIONS.md#housekeeping-owner-2026-10-24",
      "completion_evidence": "المحتوى في main (#123 و#124): اختبارات واجتياز phone-navigation 274 فحصًا (تقرير RAD-075 متابعة 2)؛ حذف الفروع الستة بإفادة المالك 2026-10-24 (متابعة 3)."
    },
    {
      "id": "RAD-076",
      "title": "Housekeeping A: ثبات الاختبار وحارس هندسة الحوض وصقل C2",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: Housekeeping A؛ [الدليل](archive/status-archive.md#rad-076).",
      "source_ref": "docs/archive/reports/2026-10/RAD-076_REPORT_2026-10-24.md؛ طلب المالك وقراراته 2026-10-24؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #129؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md؛ RAD-076 قبول داخلي بلا فحص مستخدم ظاهر."
    },
    {
      "id": "RAD-077",
      "title": "Housekeeping B: تسميات الهاتف وتعبئة المكتبة وصياغة مؤجلة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: Housekeeping B؛ [الدليل](archive/status-archive.md#rad-077).",
      "source_ref": "docs/archive/reports/2026-10/RAD-077_REPORT_2026-10-24.md؛ docs/archive/reports/2026-10/RAD-077_PROPOSAL_2026-10-24.md؛ docs/DECISIONS.md#rad077-owner-2026-10-24؛ docs/DECISIONS.md#rad079-owner-2026-10-25؛ docs/archive/reports/2026-10/RAD-081_OWNER_ITEMS_2026-10-25.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #130/#135؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-078",
      "title": "بوابة الموافقة بعد الدخول وتنبيه عدم الحفظ وحالتا feedback",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: بوابة الموافقة بعد الدخول وتنبيه عدم الحفظ وحالتا feedback؛ [الدليل](archive/status-archive.md#rad-078).",
      "source_ref": "docs/DECISIONS.md#rad078-owner-2026-10-25 docs/archive/reports/2026-10/RAD-078_REPORT_2026-10-25.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #132؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-079",
      "title": "توضيح الرسوب بسبب خطأ حرج رغم بلوغ درجة النجاح",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: توضيح الرسوب بسبب خطأ حرج رغم بلوغ درجة النجاح؛ [الدليل](archive/status-archive.md#rad-079).",
      "source_ref": "docs/DECISIONS.md#rad079-owner-2026-10-25؛ docs/archive/reports/2026-10/RAD-079_REPORT_2026-10-25.md؛ docs/archive/reports/2026-10/RAD-079_HASHES_2026-10-25.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #133؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-080",
      "title": "الرسغ: توضيح حواف التحديد وحفظ دقة عناصر السم",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: الرسغ؛ [الدليل](archive/status-archive.md#rad-080).",
      "source_ref": "docs/archive/reports/2026-10/RAD-080_REPORT_2026-10-25.md; docs/DECISIONS.md#rad080-owner-2026-10-25؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #134/#135؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-084",
      "title": "الوصول إلى100 وحفظ اللغة وSID وقرارات الواجهة",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: الوصول إلى100 وحفظ اللغة وSID وقرارات الواجهة؛ [الدليل](archive/status-archive.md#rad-084).",
      "source_ref": "docs/archive/reports/2026-10/RAD-081_OWNER_ITEMS_2026-10-25.md; docs/archive/reports/2026-10/RAD-081_REPORT_2026-10-25.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #135؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-083",
      "title": "عرض الاستبيانات بالعربية مع بقاء التخزين بالإنجليزية",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: عرض الاستبيانات بالعربية مع بقاء التخزين بالإنجليزية؛ [الدليل](archive/status-archive.md#rad-083).",
      "source_ref": "docs/DECISIONS.md#rad083-owner-2026-10-25؛ docs/archive/reports/2026-10/RAD-083_REPORT_2026-10-25.md؛ docs/DECISIONS.md#owner-signoff-2026-10-30",
      "completion_evidence": "owner phone check on deployed main, 2026-10-30؛ merged PRs #136؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md"
    },
    {
      "id": "RAD-085",
      "title": "P1 حي: اكتمل mini DB day B وقبول الهاتف؛ متابعة الحقوق والخصوصية",
      "status": "done",
      "priority": "high",
      "description": "قُبلت شواهد نافذة 2026-11-03 ومراجعة O4/D3 للحقوق والخصوصية؛ [القرار](DECISIONS.md#debt-closures-2026-12-26).",
      "source_ref": "docs/archive/reports/2026-10/RAD-085_PLAN_2026-10-25.md؛ docs/archive/reports/2026-10/RAD-085_P1_UI_REPORT_2026-10-25.md؛ docs/archive/reports/2026-10/RAD-085_P2_UI_REPORT_2026-10-25.md؛ أمر المالك P2-UI وتأجيل القاعدة2026-10-25؛ docs/archive/reports/2026-10/RAD-085_FULL_PRACTICAL_UI_REPORT_2026-10-25.md؛ أمر المالك full-practical وتأجيل تقييم P1/P2 بتاريخ2026-10-25؛ docs/archive/reports/2026-10/RAD-085_SCENE_PREVIEW_REPORT_2026-10-25.md؛ أمر المالك استكمال المشهد وتوقيت مراجعة الواجهات2026-10-25؛ docs/archive/reports/2026-10/RAD-085_UI_READINESS_REPORT_2026-10-25.md؛ أمر المالك الجرد النهائي وتجهيز مراجعة الواجهات2026-10-25؛ docs/archive/reports/2026-10/RAD-085_SQL_BLOCKER_REPORT_2026-10-26.md؛ قرار المالك SQL المحلي وتأجيل مراجعة الواجهات2026-10-26؛ docs/archive/reports/2026-10/RAD-085_SQL_REPORT_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-085_SQL_CONTRACTS_2026-10-26.md؛ إذن المالك استثناء توقع F المسمى2026-10-26؛ docs/archive/reports/2026-10/RAD-085_SQL_COMPLETION_REPORT_2026-10-26.md؛ إذن المالك استكمال SQL وCI والاستثناءات المسماة2026-10-26؛ docs/archive/reports/2026-10/RAD-085_P1_SQL_REPORT_2026-10-26.md؛ إذن المالك ربط P1 المحلي فقط2026-10-26؛ docs/archive/reports/2026-10/RAD-085_P2_SQL_REPORT_2026-10-26.md؛ إذن المالك ربط P2 المحلي فقط2026-10-26؛ docs/archive/reports/2026-10/RAD-085_ASSIGNMENT_BRIDGE_REPORT_2026-10-26.md؛ أمر المالك استكمال محلي للجسر والإسناد والإغلاق2026-10-26؛ إذن المالك المحدد لبصمة SQL الجسر المحلي غير المطبق2026-10-26؛ docs/archive/reports/2026-10/RAD-085_SECURITY_AUDIT_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-085_APPLICATION_PACKET_2026-10-26.md؛ إذن المالك RAD085-SQL-AUDIT-EXPIRY-DELETE-20261026؛ docs/archive/reports/2026-10/RAD-085_CONNECTION_IDENTITY_2026-10-26.md؛ أمر المالك هوية الاتصال والإبطال المحلي والشواهد الآلية2026-10-26؛ docs/archive/reports/2026-10/RAD-085_ERASURE_REPORT_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-085_ERASURE_MATRIX_2026-10-26.md؛ docs/archive/reports/2026-10/RAD-085_ERASURE_RECOVERY_2026-10-26.md؛ قرار المالك المحو والمصالحة والاستثناء RAD085-SQL-ERASURE-LOCAL-20261026؛ docs/archive/reports/2026-10/RAD-085_WORKER_LOCAL_REPORT_2026-10-26.md؛ أمر المالك تجهيز العامل واختباره محليًا للمسارين دون نشر أو Supabase حي2026-10-26؛ docs/archive/reports/2026-10/RAD-085_SHARING_OWNER_REPORT_2026-10-26.md؛ قرارات المالك لاستكمال المشاركة والكاتب2026-10-26؛ docs/archive/reports/2026-10/RAD-085_REMAINING_OPERATIONS_2026-10-26.md؛ اعتماد المالك RAD085-SQL-SHARING-POLICY-LOCAL-20261026 لمقترح e356318 ذي18سطرًا وإضافته واختباره محليًا فقط؛ docs/DECISIONS.md#rad085-owner-tidy-2026-10-27؛ docs/archive/reports/2026-10/RAD-085_REPORT_2026-10-27.md؛ أمر المالك P1 supervisor wiring2026-10-27 والتحقق المباشر من دمج #137؛ docs/archive/reports/2026-10/RAD-085_P1_WIRING_REPORT_2026-10-27.md؛ docs/RAD-085_DB_DAY_P1.md؛ docs/RAD-085_TERMS_P1_PROPOSAL.md؛ docs/RAD-085_D3_SQL_GAP.md؛ docs/DECISIONS.md#rad085-db-day-owner-2026-10-27؛ docs/archive/reports/2026-10/RAD-085_D3_REPORT_2026-10-27.md؛ أمر المالك O1–O5 وW1–W3 بتاريخ2026-10-27؛ Draft PR #140؛ docs/archive/reports/2026-10/RAD-085_SECURITY_REVIEW_2026-10-27.md؛ docs/DECISIONS.md#rad085-sec-fixes-owner-2026-10-27؛ docs/archive/reports/2026-10/RAD-085_SEC_FIXES_REPORT_2026-10-27.md؛ docs/DECISIONS.md#rad085-db-day-nolaptop-owner-2026-10-27؛ docs/archive/reports/2026-10/RAD-085_DB_DAY_NOLAPTOP_REPORT_2026-10-27.md؛ أمر المالك B1–B5 وW1–W2 بتاريخ2026-10-27؛ docs/DECISIONS.md#rad085-crlf-readiness-owner-2026-10-28؛ docs/archive/reports/2026-10/RAD-085_CRLF_READINESS_REPORT_2026-10-28.md؛ docs/DECISIONS.md#rad085-trial-removal-owner-2026-10-28؛ docs/archive/reports/2026-10/RAD-085_TRIAL_REMOVAL_REPORT_2026-10-28.md؛ أمر المالك B8 وR1–R6 بتاريخ2026-10-28؛ docs/DECISIONS.md#rad085-auth-fk-owner-2026-10-28؛ docs/archive/reports/2026-10/RAD-085_AUTH_FK_REPORT_2026-10-28.md؛ حقائق المالك الحية وقرار A بتاريخ2026-10-28؛ docs/archive/reports/2026-10/RAD-085_DB_DAY_COMPLETED_2026-10-28.md؛ docs/DECISIONS.md#rad085-mobile-sql-owner-2026-10-28؛ إفادة المالك بإتمام DB day وأمر تحديث #144 بتاريخ 2026-10-28؛ أمر المالك P1 owner UX بتاريخ2026-10-28؛ docs/archive/reports/2026-10/RAD-085_OWNER_PICKER_REPORT_2026-10-28.md؛ docs/DECISIONS.md#rad085-p1-usability-owner-2026-10-28؛ docs/archive/reports/2026-10/RAD-085_P1_USABILITY_A_2026-10-28.md؛ إفادة المالك اختبار الهاتف2026-10-28؛ docs/archive/reports/2026-10/RAD-085_P1_USABILITY_B_2026-10-28.md؛ docs/RAD-085_P1_B_DB_DAY.md؛ Draft PR #151؛ docs/archive/reports/2026-10/RAD-085_P1_B_COMPLETED_2026-10-29.md؛ إفادة المالك بإتمام B وقبول الهاتف2026-10-29؛ docs/DECISIONS.md#rad059-alternate-owner-2026-11-02؛ docs/RAD-059_ALTERNATE_REPORT_2026-11-02.md؛ docs/RAD-085_P4_D1_REPORT_2026-11-02.md؛ docs/RAD-085_FIXES_REPORT_2026-11-02.md؛ docs/DECISIONS.md#rad085-owner-approvals-2026-11-02؛ docs/RAD-085_WINDOW_REPORT_2026-11-02.md؛ docs/RAD-085_PREFLIGHT_CALIBRATION_REPORT_2026-11-03.md؛ docs/DECISIONS.md#launch-records-owner-2026-11-03؛ docs/LAUNCH_RECORDS_REPORT_2026-11-03.md؛ docs/ASSESS_GATE_W_PACKAGES.md؛ docs/RAD-085_GATE_W_REPORT_2026-11-03.md؛ docs/DECISIONS.md#launch-practice-only-owner-2026-11-03؛ docs/DECISIONS.md#rad085-w4-verifier-owner-2026-11-03؛ docs/RAD-085_W4_ENTRYPOINT_REPORT_2026-11-03.md؛ docs/RAD-085_OPEN_REVIEWS_2026-11-02.md؛ docs/DECISIONS.md#debt-closures-2026-12-26",
      "done_when": "مراجعة O4 للحقوق/D3 وبقية الأمن والخصوصية؛ P1/P5 مغلقتان بدليل المالك2026-11-02. RAD-086 قبل أول امتحان؛ إلغاء اعتماد العامل ضمن RAD-059.",
      "completion_evidence": "اكتملت نافذة 2026-11-03 والترقية (#213/#215/#217) وP1/P4/P5/S1 وRAD-086 وRAD-041، وقَبِل المالك في 2026-12-26 شواهد النافذة وتقرير O4/D3 (RAD-085_OPEN_REVIEWS_2026-11-02.md) مع التزام روتين المحو اليومي عند المشرفين وإبقاء بوابة Assess وإلغاء العامل في RAD-105/059/062/097 (docs/DECISIONS.md#debt-closures-2026-12-26)."
    },
    {
      "id": "RAD-086",
      "title": "RAD-082 المرجعي: النسخ اليومية المحلية والاستعادة ورفض اعتماد Supavisor القديم",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: RAD-082 المرجعي؛ [الدليل](archive/status-archive.md#rad-086).",
      "source_ref": "docs/DECISIONS.md#rad086-laptop-owner-2026-10-31؛ docs/DECISIONS.md#rad086-followup-owner-2026-10-31؛ docs/RAD-086_PROBE_SQL_PACKET.md؛ docs/RAD-086_LAPTOP_BACKUP_RUNBOOK.md؛ docs/RAD-086_REPORT_2026-10-31.md؛ docs/DECISIONS.md#random-question-pool-owner-2026-10-30؛ docs/DECISIONS.md#rad085-owner-tidy-2026-10-27؛ docs/archive/reports/2026-10/RAD-059_OWNER_DRY_RUN_2026-10-29.md؛ docs/RAD-059_PHONE_RUNBOOK.md؛ docs/status-format.md؛ docs/DECISIONS.md#rad086-icu-owner-2026-10-31؛ docs/DECISIONS.md#rad086-supabase-image-owner-2026-10-31؛ docs/DECISIONS.md#rad086-admin-rolconfig-owner-2026-10-31؛ docs/DECISIONS.md#rad086-event-trigger-owner-2026-10-31؛ docs/DECISIONS.md#rad086-laptop-only-owner-2026-10-31؛ docs/DECISIONS.md#rad086-supavisor-finding-owner-2026-11-01؛ docs/RAD-086_REPORT_2026-10-31.md#supavisor-finding-2026-11-01",
      "completion_evidence": "تحقق خارجي بإفادة المالك: النسخ/الاستعادة/السجل/الجدولة2026-10-31 في docs/RAD-086_REPORT_2026-10-31.md#owner-evidence-2026-10-31؛ Supavisor2026-11-01 في الملف نفسه #supavisor-finding-2026-11-01؛ docs/DECISIONS.md#rad086-supavisor-finding-owner-2026-11-01. الاختبار منجز بنتيجة، لا إثبات لسر العامل."
    },
    {
      "id": "RAD-087",
      "title": "قاعدة SID40in العامة للحوض والكتف والمشتركات",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز نطاق SID100–110 لفحوص40in؛ قبل المالك الحوض والكتف عند SID100 على main المنشور.",
      "source_ref": "docs/DECISIONS.md#forty-inch-sid-owner-2026-10-30؛ docs/archive/reports/2026-10/FORTY_INCH_SID_REPORT_2026-10-30.md؛ docs/archive/reports/2026-10/FORTY_INCH_SID_CHANGES_2026-10-30.md؛ docs/RAD-081_100_SETTINGS_2026-10-25.md",
      "done_when": "مراجعة المسودة وفحص المالك للحوض والكتف عند100 على main المنشور.",
      "completion_evidence": "owner phone check on deployed main, 2026-11-01: pelvis and shoulder exams acceptable at SID 100؛ إفادة المالك في أمر دفعة RAD-062 4ب؛ docs/archive/reports/2026-10/FORTY_INCH_SID_REPORT_2026-10-30.md."
    },
    {
      "id": "RAD-088",
      "title": "ترقية next إلى16.4.3 وإغلاق npm audit critical/high",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: ترقية next إلى16.4.3 وإغلاق npm audit critical/high؛ [الدليل](archive/status-archive.md#rad-088).",
      "source_ref": "docs/DEPS_SECURITY_REPORT_2026-11-01.md؛ docs/DECISIONS.md#db-followups-owner-2026-11-01",
      "completion_evidence": "#186 مدموج؛ CI check وdeploy أخضران وDeploy Pages ناجح على main. marker ثابت. فحص المالك للهاتف2026-11-01 بعد النشر4/4: فتح الموقع، فحص تدريبي كامل، EN/AR، صفحة الدخول. docs/DEPS_SECURITY_REPORT_2026-11-01.md §8؛ moderate16 وفق §7."
    },
    {
      "id": "RAD-089",
      "title": "تنظيم الوثائق ومسار عمل واحد وجرد المحتوى",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز: تنظيم الوثائق ومسار عمل واحد وجرد المحتوى؛ [الدليل](archive/status-archive.md#rad-089).",
      "source_ref": "docs/DECISIONS.md#workflow-owner-2026-11-01؛ docs/archive/reports/2026-11/DOCS_RESTRUCTURE_REPORT_2026-11-01.md",
      "completion_evidence": "#188 merged; CI check + deploy green; docs:test passed with Docker. Owner 2026-11-01: 53 link-target-only moves, 13 images R100, no deletions, protected files unchanged; inventory 1–4 approved."
    },
    {
      "id": "RAD-090",
      "title": "تقوية مسار العمل وأدوات الوثائق",
      "status": "done",
      "priority": "medium",
      "description": "أُنجزت تقوية مسار العمل وأدوات الوثائق؛ دُمجت #189 ونجح CI.",
      "source_ref": "docs/DECISIONS.md#workflow-hardening-owner-2026-11-01",
      "done_when": "PR merged + CI green; no phone check needed (docs/tooling only)",
      "completion_evidence": "#189 merged 2026-11-01؛ CI وDeploy Pages success على رأس PR؛ docs/archive/reports/2026-11/RAD-090_REPORT_2026-11-01.md؛ no phone check needed (docs/tooling only)."
    },
    {
      "id": "RAD-091",
      "title": "Dependabot and CI audit gate",
      "status": "done",
      "priority": "high",
      "description": "أُنجز Dependabot وبوابة audit وتفعيل Settings وأول تحديثات ناجحة؛ #196 مؤجلة لدفعة TS7 مستقلة.",
      "source_ref": "docs/DECISIONS.md#dependabot-owner-2026-11-01؛ docs/DEPENDABOT_REPORT_2026-11-01.md؛ docs/RAD-062_PHASE5B_REPORT_2026-11-02.md#closures",
      "done_when": "PR merged + CI green incl. audit step + owner enabled Dependabot alerts/security updates in Settings + first Dependabot PR observed",
      "completion_evidence": "#192/#194/#195 merged (GitHub read)؛ إفادة المالك2026-11-02: Settings مفعّلة، CI خضراء وأول Deploy Pages بالإجراءات المحدثة نجح على main. docs/RAD-062_PHASE5B_REPORT_2026-11-02.md#closures؛ #196 مفتوحة: a dedicated TS7 batch."
    },
    {
      "id": "RAD-092",
      "title": "تدقيق الاختبارات وCI",
      "status": "done",
      "priority": "medium",
      "description": "اكتمل التدقيق والجرد في #202؛ توصيات التنفيذ ضمن RAD-093.",
      "source_ref": "docs/TEST_AUDIT_REPORT_2026-11-02.md؛ #202",
      "completion_evidence": "#202 merged؛ docs/TEST_AUDIT_REPORT_2026-11-02.md؛ docs/TEST_AUDIT_INVENTORY_2026-11-02.json",
      "done_when": "تقرير وجرد مدمجان مع قياسات CI والتوصيات."
    },
    {
      "id": "RAD-093",
      "title": "تنظيف الاختبارات وCI وفق التدقيق RAD-092",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز تنظيف الاختبارات وCI في #205 مع حفظ جميع الحراس ونجاح CI وDeploy Pages على main؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#test-cleanup-owner-2026-11-02؛ docs/TEST_CLEANUP_REPORT_2026-11-02.md",
      "completion_evidence": "دُمج #205 (b65a48e، 2026-11-02T12:27:11Z) مع نجاح فحوص PR (6/6)؛ وعلى main نجح CI (41444814707) وDeploy Pages (41444814713)."
    },
    {
      "id": "RAD-094",
      "title": "Code Health قبل الإطلاق",
      "status": "done",
      "priority": "medium",
      "description": "أُنجزت بوابات Code Health الأربع وتنظيف QA في #216 بعد #213 مع نجاح CI وDeploy Pages؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#code-health-pins-owner-2026-11-03؛ docs/DECISIONS.md#code-health-size-owner-2026-11-03؛ docs/CODE_HEALTH_REPORT_2026-11-03.md",
      "completion_evidence": "دُمج #216 (6532d47، 2026-11-03T08:21:58Z) بعد #213 (5fc5a9d) مع نجاح فحوص PR (6/6)؛ وعلى main نجح CI (41602739407) وDeploy Pages (41602739335)."
    },
    {
      "id": "RAD-095",
      "title": "إيقاف الطوارئ للمالك داخل التطبيق",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز إيقاف الطوارئ للمالك داخل تبويب السلامة في [#233](https://github.com/omarhleeq-dotcom/RAD-LAB/pull/233).",
      "source_ref": "docs/DECISIONS.md#owner-inapp-stop-owner-2026-11-04؛ src/features/emergency/EmergencySession.tsx؛ src/features/pilot/OwnerPanel.tsx؛ docs/DECISIONS.md#launch-practice-only-owner-2026-11-03؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "done_when": "Draft مدمج بعد الإطلاق ومراجعة المالك، مع CI أخضر وفحص المالك للهاتف دون تشغيل إيقاف حقيقي.",
      "completion_evidence": "دُمج #233 (215c81b) ونجح على main CI 41832387561 وDeploy Pages 41832387560. في 2026-12-25 حسم المالك تعارض توقيت الدمج (2026-11-04 مقابل إطلاق 2026-11-05) وأكّد نجاح فحص فتح نافذة التأكيد وإلغائها على هاتفه دون تشغيل إيقاف حقيقي (docs/DECISIONS.md#owner-closures-2026-12-25)."
    },
    {
      "id": "RAD-096",
      "title": "Post-launch code-health follow-up",
      "status": "done",
      "priority": "medium",
      "description": "Closed by Batch 4 (#267): removed 6 dead knipExceptions (10 kept), retired owner-data exports with pin update, and fixed both detector-figures reasons.",
      "source_ref": "docs/CODE_HEALTH_REPORT_2026-11-03.md؛ docs/DECISIONS.md#code-health-pins-owner-2026-11-03؛ docs/DECISIONS.md#cleanup-perf-batch4-owner-2026-12-18؛ docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-113_BATCH4_TARGETED_CLEANUP_2026-12-18.md",
      "completion_evidence": "Merged #267 on main (8030b6c); CI (50414545495) and Deploy Pages (50414545502) succeeded. Removed 6 dead knipExceptions (10 justified kept), removed ATTEMPT_COLUMNS/NOTE_COLUMNS with owner-data.ts pin update (PILOT_SCHEMA_VERIFIED unchanged: marker hashes SQL/checks only), and fixed both detector-figures.tsx longClones reasons."
    },
    {
      "id": "RAD-097",
      "title": "W4 future verifier: database-held restore epoch (option C)",
      "status": "done",
      "priority": "medium",
      "description": "Closed by owner 2027-01-01: r3 witness enforcing/advance live and attestation B retired; see completion_evidence.",
      "source_ref": "docs/DECISIONS.md#rad085-w4-verifier-owner-2026-11-03؛ docs/RAD-085_W4_ENTRYPOINT_REPORT_2026-11-03.md؛ docs/DECISIONS.md#assess-self-service-owner-2026-11-05؛ docs/ASSESS_SELF_SERVICE_DESIGN.md؛ docs/ASSESS_P7_LAPTOP_RUNBOOK.md؛ docs/DECISIONS.md#assess-p7-readiness-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_RUNBOOK_SYNC_2027-01-01.md؛ docs/DECISIONS.md#assess-p7-live-partial-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md؛ docs/DECISIONS.md#assess-owner-closures-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md",
      "done_when": "Witness verifier merged with a rehearsal proving a restored database is refused by the worker, and the attestation retired; or the owner keeps decision B.",
      "completion_evidence": "Merged #241/#242 (green CI); live 2027-01-01 on r3 (enforcing/advance, seq 5→7→51, 05:20 UTC), B retired. Owner closed accepting skipped R2 CAS rehearsal (docs/DECISIONS.md#assess-owner-closures-2027-01-01, docs/archive/reports/2027-01/ASSESS_OWNER_CLOSURES_2027-01-01.md)."
    },
    {
      "id": "RAD-098",
      "title": "خطة محرك صورة الأشعة بأربع جلسات",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الجلسات الأربع وتوابعها (#220، #224–#230) ضمن نطاقها المعتمد؛ [تقرير 2b'](archive/reports/2026-11/RAD-098_RADIOGRAPH_SESSION2BP_2026-11-04.md).",
      "source_ref": "docs/archive/reports/2026-11/RAD-098_RADIOGRAPH_SESSION2BP_2026-11-04.md؛ docs/archive/reports/2026-11/RAD-098_RADIOGRAPH_SESSION3C_2026-11-04.md؛ docs/DECISIONS.md#radiograph-densezones-owner-2026-11-04",
      "done_when": "اكتمال الجلسات الأربع ضمن نطاقها المعتمد، ودمج PRs بعد QA والمراجعة، وإثبات العقد السببي مع بقاء حدود الرسم معلنة.",
      "completion_evidence": "#220 و#224 و#225 و#226 و#227 و#228 و#229 و#230 مدمجة (قراءة GitHub 2026-11-04)؛ تقارير الجلسات 1 و2 و2b و2b' و3 و3b و3c و4 في docs/archive/reports/2026-11/؛ إغلاق بأمر المالك في موجّه RAD-100."
    },
    {
      "id": "RAD-099",
      "title": "Owner surveys UX: guided launch, round cards, participant lookup (option A)",
      "status": "done",
      "priority": "medium",
      "description": "Guided survey launch, round cards, 7-day floor and code-only lookup merged (#231); [report](archive/reports/2026-11/RAD-099_OWNER_SURVEYS_UX_2026-11-04.md).",
      "source_ref": "docs/DECISIONS.md#owner-surveys-ux-owner-2026-11-04؛ docs/archive/reports/2026-11/RAD-099_OWNER_SURVEYS_UX_2026-11-04.md",
      "done_when": "Draft PR with the flow, cards and lookup, passing tests, checks, build and EN/AR 390/1440 axe audits on synthetic data; owner reviews before merge.",
      "completion_evidence": "#231 merged by the owner (GitHub read 2026-11-04); report docs/archive/reports/2026-11/RAD-099_OWNER_SURVEYS_UX_2026-11-04.md; owner statement 2026-11-04: merged #231 and #232 and checked both on the phone; they work."
    },
    {
      "id": "RAD-100",
      "title": "لوحة النتيجة: المراجع وشرح النموذج مطوية ومناسبة للطالب",
      "status": "done",
      "priority": "medium",
      "description": "طُويت كتلة المرجع وشرح النموذج في لوحة النتيجة بحارس نص معروض (#232)؛ [التقرير](archive/reports/2026-11/RAD-100_RESULT_REFERENCES_2026-11-04.md).",
      "source_ref": "docs/DECISIONS.md#result-references-owner-2026-11-04؛ docs/archive/reports/2026-11/RAD-100_RESULT_REFERENCES_2026-11-04.md",
      "done_when": "Draft مدمج بعد مراجعة المالك مع حارس النص المعروض وتغيّر مفاتيح result| فقط، وفحص المالك للهاتف.",
      "completion_evidence": "#232 مدمج بيد المالك (قراءة GitHub 2026-11-04)؛ التقرير docs/archive/reports/2026-11/RAD-100_RESULT_REFERENCES_2026-11-04.md؛ قول المالك 2026-11-04: دمج #231 و#232 وفحصهما على الهاتف وهما يعملان."
    },
    {
      "id": "RAD-102",
      "title": "رسم إعداد القدم: شق النسيج الرخو بين الإصبعين 1 و2",
      "status": "done",
      "priority": "medium",
      "description": "أُزيل شق الإصبعين 1 و2 والتقاطع الذاتي من رسم إعداد القدم في [#236](https://github.com/omarhleeq-dotcom/RAD-LAB/pull/236).",
      "source_ref": "docs/DECISIONS.md#radiograph-foot-edges-owner-2026-11-04؛ docs/archive/reports/2026-11/RAD-102_FOOT_SOFT_TISSUE_2026-11-04.md",
      "done_when": "Draft مدمج بعد مراجعة المالك لصورة المراجعة: لا شق بين الإصبعين 1 و2 ولا تقاطع ذاتي عند كل محطة، مع تغيّر مفاتيح scene| للقدم فقط، وفحص المالك للهاتف.",
      "completion_evidence": "دُمج #236 (65004f7) بعد مراجعة المالك لصورة المقارنة والأيقونة، وأكّد قبول المظهر والهاتف في 2026-12-19. نجح على main ‏CI ‏41888286805 وDeploy Pages ‏41888286693. أثبت اختبار الرسم زوال الشق في AP الأساسي وعدم التقاطع بكل محطة. تغيّرت بصمات scene| للقدم فقط (AP ‏96، المائل 100) وأيقونة foot-ap المأذونة. ثلمتا 3/4 و4/5 بلا تقاطع حدّ مستقل (§4)."
    },
    {
      "id": "RAD-103",
      "title": "تبسيط محاكي الهاتف: مرحلتان (تخطيط ثم تنفيذ واحد) (خُطِّطت باسم RAD-101)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز تبسيط محاكي الهاتف (#234/#237)؛ [القرار](DECISIONS.md#owner-closures-2026-12-25).",
      "source_ref": "docs/archive/reports/2026-11/RAD-103_STAGE_B_PHONE_SIMULATOR_2026-11-04.md؛ docs/DECISIONS.md#rad101-phone-ui-owner-2026-11-04؛ docs/archive/reports/2026-11/RAD-101_PHONE_UI_AUDIT_2026-11-04.md؛ docs/review/rad-101/؛ docs/DECISIONS.md#rad077-owner-2026-10-24؛ docs/DECISIONS.md#launch-practice-only-owner-2026-11-03؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "done_when": "يُدمج Draft المرحلة B بعد الإطلاق بأمر المالك وفق D1–D7، والتقييم والبصمات خارج مفاتيح الصدر AR في D5 ثابتة، ويؤكد المالك الهاتف.",
      "completion_evidence": "دُمج #234 (dd51e6a) و#237 (6acaa9c) ونجح CI وDeploy Pages على main (41874929808/41874929663 و41899134269/41899134250). قَبِل المالك النصوص والمظهر والهاتف؛ التقييم ثابت وتغيّرت 40 بصمة صدر AR فقط (D5)، وعولجت رقاقة «لوح الكتف» في RAD-118. حسم المالك تعارض توقيت D7 وأمر بالإغلاق في 2026-12-25 (docs/DECISIONS.md#owner-closures-2026-12-25)."
    },
    {
      "id": "RAD-104",
      "title": "إشعار Brevo للمالك عند تسجيل طالب جديد (الخيار C: ملخص مجدول)",
      "status": "done",
      "priority": "low",
      "description": "أُنجز: إشعار Brevo للتسجيل (الخيار C)؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#brevo-signup-notify-owner-2026-11-04؛ docs/BREVO_SIGNUP_NOTIFY_RUNBOOK.md؛ docs/archive/reports/2026-11/RAD-104_BREVO_DIGEST_2026-11-04.md",
      "completion_evidence": "تحقق خارجي بإفادة المالك 2026-11-04: طُبّقت الحزمة، الفحص 6/6 ok، وصل بريد send_test، ووصل ملخص 23:50 UTC (HTTP 201) لتسجيل تجريبي فعلي في البريد الوارد. لا عناوين في Git. المرجع: docs/BREVO_SIGNUP_NOTIFY_RUNBOOK.md."
    },
    {
      "id": "RAD-105",
      "title": "برنامج امتحانات Assess الذاتية: نوافذ المشرف والعامل الآلي والتحقق التلقائي",
      "status": "done",
      "priority": "high",
      "description": "أُغلقت بقرار المالك 2027-01-01 بعد تشغيل r3 والتصحيح الآلي وظهور العلامة؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#assess-self-service-backup-deferred-owner-2026-11-06؛ docs/archive/reports/2026-11/ASSESS_SELF_SERVICE_S4_AMENDMENT_2026-11-06.md؛ docs/DECISIONS.md#assess-p7-readiness-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_RUNBOOK_SYNC_2027-01-01.md؛ docs/DECISIONS.md#assess-p7-live-partial-owner-2027-01-01؛ docs/archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md؛ docs/DECISIONS.md#rad105-owner-closure-2027-01-01؛ docs/archive/reports/2027-01/RAD-105_OWNER_CLOSURE_2027-01-01.md",
      "done_when": "ترقية مراجعة ومدمجة، ثم دليل P7 للجدولة والتصحيح الآلي للمسارات الثلاثة، والإيقاف والاستئناف والتنبيهات والنسخ الاحتياطي.",
      "completion_evidence": "دُمجت #242 و#260/#261؛ شُغّل r3 حيًا 2027-01-01 (enforcing/advance، seq 5→7→51، جدولة 5د، graded=1) وأكّد المالك ظهور العلامة وأمر بالإغلاق مع تسجيل الفجوات المقبولة وبقاء النسخة/O108 في RAD-063 (docs/DECISIONS.md#rad105-owner-closure-2027-01-01، docs/archive/reports/2027-01/RAD-105_OWNER_CLOSURE_2027-01-01.md)."
    },
    {
      "id": "RAD-106",
      "title": "تحسين أداء التطبيق بقياسات محددة: الطلبات والتحميل والاستجابة",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز P1/P2 واستُعيد تحميل تبويبات المالك (رُفض P3) في #243 مع نجاح CI؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#performance-rounds-owner-2026-11-06؛ docs/archive/reports/2026-11/RAD-106_PERFORMANCE_AUDIT_2026-11-06.md؛ docs/RAD-106_PERFORMANCE_P1_PROMPT.md؛ docs/archive/reports/2026-11/RAD-106_PERFORMANCE_P1_2026-11-06.md؛ docs/DECISIONS.md#performance-p2-owner-2026-11-06؛ docs/archive/reports/2026-11/RAD-106_PERFORMANCE_P2_2026-11-06.md؛ docs/DECISIONS.md#performance-p3-owner-2026-11-06؛ docs/archive/reports/2026-11/RAD-106_PERFORMANCE_P3_2026-11-06.md؛ docs/DECISIONS.md#performance-p3-declined-owner-2026-11-25",
      "completion_evidence": "دُمج #243 (fccc1d2، 2026-12-04T10:46:39Z) مع نجاح CI في PR (5/5) وعلى main (47319096658). فشل Deploy Pages (47319096595) حينها بسبب SCHEMA_OUTCOME: failure قبل #261؛ وهو أخضر حاليًا على main (50497551278)."
    },
    {
      "id": "RAD-107",
      "title": "تثبيت مرشّح ومسودة Assess v2 للمالك وتجربة Test 3",
      "status": "done",
      "priority": "high",
      "description": "أُنجز: تثبيت v2 للمالك وتجربة Test 3 الحية على الإنتاج؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#assess-test3-install-owner-2026-12-11؛ docs/STAGE_V2_CANDIDATE.md؛ docs/archive/reports/2026-12/RAD-107_ASSESS_V2_INSTALL_2026-12-11.md",
      "completion_evidence": "دُمج #260 على main (94cddb3)؛ أفاد المالك 2026-12-11/12 بالتحقق الحي: نجاح المرحلة 0 (كل الوظائف true)، تطبيق install-candidate-v2.sql وتثبيت مسودة Test 3 (version 54ab9913-8b7f-4470-b515-e158734fbd97)، rest_ready_routes=21 وظهور الامتحان عند المالك، إسناد طالب واحد (29dcd8d8-7a5e-44f2-8807-e8bb5837162a)، وفتح الطالب الامتحان والإجابة على الأسئلة الـ 20 في rad-lab.pages.dev/ar/assess."
    },
    {
      "id": "RAD-108",
      "title": "ترقية SQL المرحلي وإضافة التثبيت من صفحة المالك وإصلاحات التنظيف الأولى",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت ترقية SQL المرحلي وتثبيت المسودة من صفحة المالك وأُكّد الاختبار الحي من /ar/owner؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#assess-owner-inapp-install-2026-12-12؛ docs/STAGE_V2_CANDIDATE.md؛ docs/archive/reports/2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md؛ docs/DECISIONS.md#cleanup-perf-batch6-owner-2026-12-19",
      "completion_evidence": "دُمج #261 (c1aa4fc) وطُبّق 20261212000300 وحُدِّثت PILOT_SCHEMA_VERIFIED ونجح Deploy Pages على main (48997125861)، وأكّد المالك 2026-12-19 نجاح اختبار تثبيت المسودة حيًا من /ar/owner."
    },
    {
      "id": "RAD-109",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 1 (حزم الترجمة وكاش الأصول)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 1: فصل P1View وكاش الخطوط والصور وإزالة حزم messages الكاملة من JS (~92 KB gz/صفحة)؛ الدليل في completion_evidence.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch1-owner-2026-12-12؛ docs/DECISIONS.md#cleanup-perf-batch2a-owner-2026-12-12؛ docs/archive/reports/2026-12/RAD-109_BATCH1_BUNDLE_CACHE_2026-12-12.md",
      "completion_evidence": "دُمج #262 على main (cb78294) بعد نجاح كل فحوص CI على 632b5bf (unit/db/docs/build/check) ونجاح Deploy Pages على main (49025868734)؛ اختفت حزم messages الكاملة من JS (ANY_FULL_MSG_CHUNK=[]) وهبطت كل صفحة ~92 KB gz وبقيت PILOT_SCHEMA_VERIFIED مطابقة حرفيًا."
    },
    {
      "id": "RAD-110",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 2أ (تقليص ترجمات HTML/RSC لكل مسار)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 2أ: حصر التخطيط وتغليف المسارات بـScopedMessages وتضييق practice مع هبوط HTML/RSC؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch2a-owner-2026-12-12؛ docs/DECISIONS.md#cleanup-perf-batch2b-owner-2026-12-12؛ docs/archive/reports/2026-12/RAD-110_BATCH2A_SCOPED_MESSAGES_2026-12-12.md",
      "completion_evidence": "دُمج #263 على main (a09764f) بعد نجاح كل فحوص CI على eb644e7 (unit/db/docs/build/check) ونجاح Deploy Pages على main (49029707603)؛ هبطت أحجام HTML وRSC بنسبة 45%–82% gz مع تطابق عرض الفحوص الـ17 EN/AR وبقاء PILOT_SCHEMA_VERIFIED مطابقة لـmain."
    },
    {
      "id": "RAD-111",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 2ب (فصل EXAMS وAuthoring)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 2ب: فصل EXAMS إلى meta.ts والتحميل الكسول لـAuthoring وManualGradingEntry وFullPracticalRunner مع إبقاء OwnerPanel؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch2b-owner-2026-12-12؛ docs/DECISIONS.md#cleanup-perf-batch3-owner-2026-12-18؛ docs/archive/reports/2026-12/RAD-111_BATCH2B_EXAMS_AUTHORING_SPLIT_2026-12-12.md",
      "completion_evidence": "دُمج #264 على main (8b3ab46) بعد نجاح كل فحوص CI على 188dbc5 (unit/db/docs/build/check) وDeploy Pages؛ ونجاح CI (49033306867) وDeploy Pages (49033307044) على main؛ وبقيت PILOT_SCHEMA_VERIFIED مطابقة لـmain."
    },
    {
      "id": "RAD-112",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 3 (طلبات الشبكة وكاش القراءة)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 3: تقليص طلبات الشبكة المكررة وكاش useSavedSummary (60ث) مع إبقاء visibilitychange؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch3-owner-2026-12-18؛ docs/DECISIONS.md#cleanup-perf-batch4-owner-2026-12-18؛ docs/archive/reports/2026-12/RAD-112_BATCH3_NETWORK_DEDUPE_CACHE_2026-12-18.md",
      "completion_evidence": "دُمج #266 على main (4ad02d0) بعد نجاح CI على 2a7ac24 (50408838656: unit/db/docs/build/check) وDeploy Pages (50408838653)؛ وعلى main نجح Deploy Pages (50410503554) وCI (50410503265: build/db/unit/docs/check)؛ وبقيت PILOT_SCHEMA_VERIFIED مطابقة لـmain."
    },
    {
      "id": "RAD-113",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 4 (التنظيف الموجّه للكود وصحة الشيفرة)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 4: إزالة التصديرات الميتة وتحذيرَي lint وتصحيح policy.json مع بقاء PILOT_SCHEMA_VERIFIED مطابقة؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch4-owner-2026-12-18؛ docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-113_BATCH4_TARGETED_CLEANUP_2026-12-18.md",
      "completion_evidence": "دُمج #267 على main (8030b6c) بعد نجاح CI (50413318464) وDeploy Pages (50413318456) على 5f2eb38، وCI (50414545495) وDeploy Pages (50414545502) على main؛ knipExceptions 16←10 وتحذيرات lint 2←0 وبصمة PILOT_SCHEMA_VERIFIED مطابقة."
    },
    {
      "id": "RAD-114",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 5 (تقسيم صفحة المحاكي /practice)",
      "status": "done",
      "priority": "high",
      "description": "أُنجزت الدفعة 5: تقليص JS+CSS الأولية في /practice بنسبة -37.4% وفصل figures-*.tsx لحفظ StudentPreview؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-114_BATCH5_PRACTICE_SPLIT_2026-12-19.md؛ docs/DECISIONS.md#cleanup-perf-batch6-owner-2026-12-19",
      "completion_evidence": "دُمج #268 على main (ad3f44d) بعد نجاح CI (50423677897) وDeploy Pages (50423677946) على f65e906، وCI (50425448765) وDeploy Pages (50425448641) على main، وأكّد المالك فحص /practice على الهاتف؛ PILOT_SCHEMA_VERIFIED مطابقة."
    },
    {
      "id": "RAD-115",
      "title": "التنظيف العميق وتسريع الأداء — الدفعة 6 (تسريع اختبارات CI ووظيفة db)",
      "status": "done",
      "priority": "medium",
      "description": "أُنجزت الدفعة 6: توازي وظيفة db وتجزئة db-vitest إلى 3 shards ونقل 29 اختبارًا نقيًا إلى unit؛ الدليل أدناه.",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19؛ docs/DECISIONS.md#cleanup-perf-batch6-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-115_BATCH6_CI_DB_SPEEDUP_2026-12-19.md",
      "completion_evidence": "دُمج #269 على main (50d3ab8) بعد نجاح CI على PR (50495407109: db 217s وإجمالي 250s مقابل 659–677s و669–685s قبلًا، و50495970652: 252s) وDeploy Pages (50495970659)؛ وعلى main نجح CI (50497551126: db 193s/202s وإجمالي 215s) وDeploy Pages (50497551278) مع حفظ الحراس وcheck وPILOT_SCHEMA_VERIFIED."
    },
    {
      "id": "RAD-116",
      "title": "الدفعات 7–9 للنظام والسرعة والمرونة وCI (غير بصرية)",
      "status": "done",
      "priority": "high",
      "description": "تسريع الرسم، وضبط مهلة القراءة وتوازي إعداد القاعدة في [#270](https://github.com/omarhleeq-dotcom/RAD-LAB/pull/270).",
      "source_ref": "docs/DECISIONS.md#cleanup-perf-batches7-8-9-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-116_BATCHES_7_8_9_SYSTEM_PERF_2026-12-19.md",
      "done_when": "نجاح CI للدفعة 9 ومراجعة المالك ودمج #270 دون تغيير بصري أو SQL أو بصمة PILOT_SCHEMA_VERIFIED.",
      "completion_evidence": "دمج المالك #270 (23f3f9f) وأمر بالإغلاق. نجح CI للطلب 50503719657 وعلى main ‏50504397618 (11/11) وDeploy Pages ‏50504397514. مقابل 50497551126 بالثواني، CI ‏215→205، db-vitest ‏110/180/145→145/154/177/132، db-prepare المتوازي للشرائح ‏30/35/31→33/39/35/36 وللنسخ/العمال ‏56/39→32/37. تطابقت 18/18 بصمة رسم دون تغيير بصري أو SQL أو PILOT_SCHEMA_VERIFIED."
    },
    {
      "id": "RAD-117",
      "title": "تدقيق تسميات مشاهد التدريب على الهاتف والحاسوب، الدفعة A",
      "status": "done",
      "priority": "medium",
      "description": "أُنجز تدقيق تسميات مشاهد التدريب (الدفعة A) في [#272](https://github.com/omarhleeq-dotcom/RAD-LAB/pull/272).",
      "source_ref": "docs/DECISIONS.md#label-audit-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-117_LABEL_AUDIT_2026-12-19.md؛ docs/OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog؛ scripts/qa/label-collisions.mjs؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "done_when": "دمج أدوات التدقيق والتقرير بعد مراجعة المالك لنتائج EN/AR على 390 و1440 وخطة الإصلاح، مع حفظ عتبات القياس والبصمات وإبقاء الإصلاحات مستقلة.",
      "completion_evidence": "دُمج الالتزام 0029e1d ضمن #272 (32e352d) في 2026-12-20 ونجح CI (50623216997 على PR و50625085172 على main) وDeploy Pages (50623217076 و50625085219). راجع المالك النتائج وأذن بخطة الإصلاح المستقلة في RAD-118، وأمر بالإغلاق في 2026-12-25 (docs/DECISIONS.md#owner-closures-2026-12-25)."
    },
    {
      "id": "RAD-118",
      "title": "إصلاح تسميات المشاهد وشريط خطوات الهاتف وقراءة الدرجة في أدوات التدقيق",
      "status": "done",
      "priority": "high",
      "description": "أُصلحت تسميات المشاهد وخطوات الهاتف وقراءة الدرجة في [#272](https://github.com/omarhleeq-dotcom/RAD-LAB/pull/272).",
      "source_ref": "docs/DECISIONS.md#label-repairs-owner-2026-12-19؛ docs/archive/reports/2026-12/RAD-118_LABEL_REPAIRS_2026-12-19.md؛ docs/archive/reports/2026-12/RAD-117_LABEL_AUDIT_2026-12-19.md؛ docs/DECISIONS.md#owner-closures-2026-12-25",
      "done_when": "دمج الإصلاحات بعد نجاح CI وثبات البصمات وفحوص التسميات والدرجة، وتأكيد المالك وضوح الخطوات والتسميات على هاتفه باللغتين عند السحب والتبديل بين العرضين.",
      "completion_evidence": "دُمج الالتزام 20808b1 ضمن #272 (32e352d) في 2026-12-20 مع نجاح CI (50623216997 و50625085172) وDeploy Pages (50623217076 و50625085219) وحفظ البصمات والتقييم (تقرير RAD-118). أكّد المالك فحص الهاتف وسلامة الخطوات والتسميات وأمر بالإغلاق في 2026-12-25 (docs/DECISIONS.md#owner-closures-2026-12-25)."
    }
  ]
}
```
<!-- STATUS-DATA:END -->

## سجل تاريخي

التاريخ ليس مهاماً مفتوحة. السجل المرحلي الكامل والملخص القديم في [`status-archive.md`](archive/status-archive.md)؛ التفاصيل في `ROADMAP_SESSIONS.md` وDECISIONS.md وسجلات الجلسات.

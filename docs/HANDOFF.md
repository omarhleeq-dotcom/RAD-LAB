# التسليم الحالي — الدفعة 5 لتقسيم صفحة المحاكي (RAD-114)
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`؛ [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice حي؛ نُفّذت الدفعة 5 لتقسيم `/practice` (حالات الفحص وعائلات كسولة و`ResultPanel`) دون SQL ([القرار](DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19)).
- **ينتظر المالك:** مراجعة RAD-114 ونتائج CI وتجربة `/practice` هاتفيًا؛ وتأكيد تثبيت المسودة حيًا لإغلاق RAD-108؛ وقرار RAD-115.
- **ينتظر مراجِعًا:** فحص الهاتف لـRAD-102 وRAD-103، ومراجعة مسودة RAD-114، وإغلاق المعلّق بأدلته.
- **مرجع Git:** `docs:context`؛ دُمجت مسودة الدفعة 4 وأُغلقت RAD-113 وRAD-096، وتبقى `PILOT_SCHEMA_VERIFIED` مطابقة لـ`main`.
- **مخاطر معلنة:** لم يُشغّل فحص المتصفح الحي محليًا لغياب Playwright؛ تبقى `import("@/data/cases")` الاحتياطية لسكربتات QA القديمة؛ وتبقى Batch 6 خطةً فقط.

## المتابعة
RAD-114: مراجعة مسودة الدفعة 5 وقياسات قبل/بعد؛ [التقرير](archive/reports/2026-12/RAD-114_BATCH5_PRACTICE_SPLIT_2026-12-19.md).
RAD-115: خطة مسجّلة لتسريع وظيفة `db` في CI ضمن Draft PR مستقل لاحقًا؛ [القرار](DECISIONS.md#cleanup-perf-batch5-owner-2026-12-19).
RAD-108: ينتظر تأكيد اختبار تثبيت مسودة حيًا من `/ar/owner`؛ [التقرير](archive/reports/2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md).

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

# التسليم الحالي — الدفعة 4 للتنظيف الموجّه وصحة الشيفرة (RAD-113)
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`؛ [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice حي؛ نُفّذت الدفعة 4 للتنظيف الموجّه وصحة الشيفرة دون SQL أو تغيير `PILOT_SCHEMA_VERIFIED` ([القرار](DECISIONS.md#cleanup-perf-batch4-owner-2026-12-18)).
- **ينتظر المالك:** مراجعة مسودة RAD-113 وRAD-096 وقرار Batch 5؛ وتأكيد الاختبار الحي لزر تثبيت المسودة في `/ar/owner` لإغلاق RAD-108.
- **ينتظر مراجِعًا:** فحص الهاتف لـRAD-102 وRAD-103، ومراجعة مسودة RAD-113، وإغلاق المعلّق بأدلته.
- **مرجع Git:** `docs:context`؛ دُمج `#266` وأُغلقت RAD-112، وتبقى `PILOT_SCHEMA_VERIFIED` مطابقة لـ`main`.
- **مخاطر معلنة:** العامل NOLOGIN؛ لم يُتحقق من بوابة Test 3 بعد؛ تبقى استثناءات Knip المبرّرة وتُؤجّل Batch 5.

## المتابعة
RAD-113 وRAD-096: مراجعة مسودة الدفعة 4 قبل الدمج؛ [التقرير](archive/reports/2026-12/RAD-113_BATCH4_TARGETED_CLEANUP_2026-12-18.md).
RAD-108: ينتظر تأكيد اختبار تثبيت مسودة حيًا من `/ar/owner`؛ [التقرير](archive/reports/2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md).

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

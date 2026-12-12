# التسليم الحالي — الدفعة 2أ لتقليص ترجمات HTML/RSC (RAD-110)
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`؛ [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice حي؛ نُفّذت الدفعة 2أ لتقليص رسائل HTML وRSC لكل مسار دون SQL أو تغيير البصمة ([القرار](DECISIONS.md#cleanup-perf-batch2a-owner-2026-12-12)).
- **ينتظر المالك:** مراجعة مسودة RAD-110 قبل الإذن بالدفعة 2ب؛ وتأكيد الاختبار الحي لزر تثبيت المسودة في `/ar/owner` لإغلاق RAD-108.
- **ينتظر مراجِعًا:** فحص الهاتف لـRAD-102 وRAD-103، ومراجعة مسودة RAD-110، وإغلاق المعلّق بأدلته.
- **مرجع Git:** `docs:context`؛ دُمج `#262` وأُغلقت RAD-109، وتبقى `PILOT_SCHEMA_VERIFIED` مطابقة لـ`main`.
- **مخاطر معلنة:** العامل NOLOGIN؛ لم يُتحقق من بوابة Test 3 بعد؛ لم تبدأ الدفعة 2ب (فصل `EXAMS`/`OUTLINES`/`Authoring`).

## المتابعة
RAD-110: مراجعة قياسات الدفعة 2أ والموافقة قبل البدء بـBatch 2b؛ [التقرير](archive/reports/2026-12/RAD-110_BATCH2A_SCOPED_MESSAGES_2026-12-12.md).
RAD-108: ينتظر تأكيد اختبار تثبيت مسودة حيًا من `/ar/owner`؛ [التقرير](archive/reports/2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md).

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

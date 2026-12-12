# التسليم الحالي — الدفعة 2ب لفصل EXAMS وAuthoring (RAD-111)
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`؛ [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice حي؛ نُفّذت الدفعة 2ب لفصل `EXAMS` و`Authoring` دون SQL أو تغيير البصمة ([القرار](DECISIONS.md#cleanup-perf-batch2b-owner-2026-12-12)).
- **ينتظر المالك:** مراجعة مسودة RAD-111 قبل الإذن بالدفعة 3؛ وتأكيد الاختبار الحي لزر تثبيت المسودة في `/ar/owner` لإغلاق RAD-108.
- **ينتظر مراجِعًا:** فحص الهاتف لـRAD-102 وRAD-103، ومراجعة مسودة RAD-111، وإغلاق المعلّق بأدلته.
- **مرجع Git:** `docs:context`؛ دُمج `#263` وأُغلقت RAD-110، وتبقى `PILOT_SCHEMA_VERIFIED` مطابقة لـ`main`.
- **مخاطر معلنة:** العامل NOLOGIN؛ لم يُتحقق من بوابة Test 3 بعد؛ لم تبدأ الدفعة 3 (طلبات الشبكة وكاش القراءة).

## المتابعة
RAD-111: مراجعة قياسات الدفعة 2ب والموافقة قبل البدء بـBatch 3؛ [التقرير](archive/reports/2026-12/RAD-111_BATCH2B_EXAMS_AUTHORING_SPLIT_2026-12-12.md).
RAD-108: ينتظر تأكيد اختبار تثبيت مسودة حيًا من `/ar/owner`؛ [التقرير](archive/reports/2026-12/RAD-108_CLEANUP_INAPP_INSTALL_2026-12-12.md).

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

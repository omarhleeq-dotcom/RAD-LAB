# التسليم الحالي — تشغيل Assess الحي الجزئي ونتائج التجربة
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`. [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice مستقر؛ `r3` و`*/5` حية جزئيًا ([التقرير](archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md)).
- **ينتظر المالك:** قرار `RAD-059` (لم تُقبل مخاطرها)، وبقية فحوص/حسم `RAD-060`/`062`/`097`/`105` والعلامة الظاهرة، أو `RAD-023`.
- **ينتظر مراجِعًا:** المراجعات المستقلة (`O108`) لنموذج Assess في `RAD-056` (عبر `RAD-063`).
- **مرجع Git:** `npm run docs:context`. حالة المهام وأدلتها في [السجل](project-status.md).
- **مخاطر معلنة:** `launch_gate` مفتوحة مع بقاء `RAD-059`؛ حجب علامة `Test 3`؛ `A-008` غير SPDX/CC (`RAD-023`)؛ `O91` لـ`A-038`.

## المتابعة
راجع [التقرير](archive/reports/2027-01/ASSESS_P7_LIVE_PARTIAL_2027-01-01.md) و[القرار](DECISIONS.md#assess-p7-live-partial-owner-2027-01-01).
تبقى `RAD-063` و[التجميد](DECISIONS.md#exam-freeze-current) و[D2](DECISIONS.md#workflow-owner-2026-11-01) وتأجيل `047b.4` سارية.

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

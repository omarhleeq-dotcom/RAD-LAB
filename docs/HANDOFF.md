# التسليم الحالي — اختيار دفعة المظهر والمحاكي
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`. [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** Practice حيّ. أُغلقت RAD-116 وRAD-102، وأي تعديل للمنتج ينتظر اختيار المالك.
- **ينتظر المالك:** اختيار نطاق الدفعة التالية وحسم توقيت دمج RAD-103 وRAD-095 وفق [موعد الإطلاق](DECISIONS.md#launch-practice-only-owner-2026-11-03).
- **ينتظر مراجِعًا:** ملاءمة صورة الكتف الحالية في RAD-032 لدى مراجع أشعة.
- **مرجع Git:** `npm run docs:context`. أدلة الدمج والنشر في [سجل المهام](project-status.md).
- **مخاطر معلنة:** [تجميد الفحوص والصور](DECISIONS.md#exam-freeze-current) قائم. التلميع العام مؤجل بعد RAD-062 ولا إذن باستئناف Assess.

## المتابعة
التزام الإغلاق محلي وفق [D2](DECISIONS.md#workflow-owner-2026-11-01). انتظر اختيار المالك بين قياس تداخل التسميات وتسريع دوران اليد.
[دوران اليد](archive/reports/2026-12/RAD-116_BATCHES_7_8_9_SYSTEM_PERF_2026-12-19.md) · [التسميات](OWNER_SIGNOFF_REPORT_2026-10-30.md#residual-backlog).
حدود الرسم المستقلة موثّقة في [القدم §4](archive/reports/2026-11/RAD-102_FOOT_SOFT_TISSUE_2026-11-04.md)
و[تسمية لوح الكتف §7](archive/reports/2026-11/RAD-103_STAGE_B_PHONE_SIMULATOR_2026-11-04.md).

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

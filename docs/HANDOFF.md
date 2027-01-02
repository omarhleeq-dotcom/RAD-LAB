# التسليم الحالي — إغلاق RAD-023 وتأجيل RAD-073 وبقاء RAD-063/056 فقط
اقرأ [تعليمات العمل](../AGENTS.md)، ثم `npm run docs:context` و`npm run status:summary`. [الحالة](project-status.md) مصدر المهام الوحيد.

## ملخص الحالة
- **الاتجاه الحالي:** أُغلقت `RAD-023` وأُجّلت `RAD-073` ([التقرير](archive/reports/2027-01/RAD-023_RAD-073_OWNER_DECISIONS_2027-01-02.md)).
- **ينتظر المالك:** تشخيص توقّف الاستعادة المعزولة (`RAD-063`) وإيصال `baselineAt` على اللابتوب.
- **ينتظر مراجِعًا:** المراجعات المستقلة (`O108`) في `RAD-056` و`RAD-063` عبر [الحزمة](O108_REVIEW_PACKET.md).
- **مرجع Git:** `npm run docs:context`. حالة المهام وأدلتها في [السجل](project-status.md).
- **مخاطر معلنة:** مخاطر `RAD-059` (`launch_gate` مفتوحة)؛ `noindex`/`Access`/`O104`/`A-008`/`O100`/`O4`/`O26`؛ `O91` (`A-038`).

## المتابعة
شغّل تشخيص WSL لـ`RAD-063` وأرسل [حزمة O108](O108_REVIEW_PACKET.md) للمراجع ([القرار](DECISIONS.md#rad023-close-rad073-defer-owner-2027-01-02)).
تبقى `RAD-063`/`RAD-056` و[التجميد](DECISIONS.md#exam-freeze-current) و[D2](DECISIONS.md#workflow-owner-2026-11-01) وتأجيل `047b.4` و`RAD-073` سارية.

## الإغلاقات المعلقة

`npm run status:summary -- --pending`

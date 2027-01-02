# قرارات المالك 2027-01-02 — إغلاق RAD-023 وتأجيل RAD-073 وإبقاء RAD-063/056 (مسودة #283)

## 1. الانحرافات والميزانية
- **المرجع:** الالتزام 2 على **Draft PR #283** (`docs/active-tasks-readiness-2027-01-01`) بعد دمج `origin/main` (شاملًا `#275` عند `20416b3`).
- **الميزانية (7 ملفات فقط؛ صفر منطق تشغيلي أو SQL أو `CLAUDE.md`؛ لا انحرافات):** `src/app/global-not-found.tsx` (تعليق واحد)، [DEPLOYMENT.md](../../../DEPLOYMENT.md)، [DECISIONS.md](../../../DECISIONS.md)، هذا التقرير، `docs/project-status.md`، `docs/HANDOFF.md`، و`docs/archive/reports/README.md` (آليًا عبر `docs:sync`).

## 2. ما أُنجز وما استُبعد
- **أُنجز:** تسجيل قرارات المالك الصريحة `2027-01-02` في [DECISIONS.md](../../../DECISIONS.md#rad023-close-rad073-defer-owner-2027-01-02)؛ إغلاق `RAD-023` (`done`) وتنظيف 4 أسطر قديمة للافتة المعاينة في `DEPLOYMENT.md` وتعليق واحد في `global-not-found.tsx`؛ تأجيل `RAD-073` (`deferred`)؛ وإبقاء `RAD-063` و`RAD-056` مفتوحتَين بانتظار المراجع المستقل وحل استعادة WSL.
- **استُبعد:** المهام المؤجّلة الثماني السابقة، وتجميد `S-SHOULDER-Y-6`، وأي تعديل على Assess الحي أو `src/data/credits.ts` أو `messages/*.json` أو `scripts/ops/*` قبل وصول ناتج تشخيص WSL، وأي مراجعة بشرية مختلقة أو دمج للمسودة `#283`.

## 3. تفصيل المهام
- **`RAD-023` ← `done`:** أُنجزت سابقًا `RAD-045` و`RAD-038` (`#274`/`#277`) و`Code Health` (`RAD-094/096/113`). اليوم اعتمد المالك: (أ) إزالة اللافتة (`D1/D2`) وحسم تعارض [قرار 2026-10-24](../../../DECISIONS.md#rad072-3-owner-2026-10-24)؛ (ب) قبول `A-008` (شروط NIH `FAQ Q04` في `/credits` مع بقاء `evidence: "deferred"` و`license: null`) وإعادة تأكيد `O100` للصور الـ9؛ (ج) الاكتفاء بـ`BONTRAGER-9` مع إعلان حدود `O4`/`O26`؛ (د) إبقاء `noindex` و`Cloudflare Access` معطّلًا مع إعلان حدود التصدير الساكن و`O104` حتى الإطلاق العام.
- **`RAD-073` ← `deferred`:** أولوية `low` وتكلفة ومخاطر عالية (ترفع `PRACTICE_EVALUATION_VERSION` وخطر قبول العلامة فوق عظم غير متتبَّع كالسمسماني)؛ محفّز الرفع: أمر مالك مستقل بعد الإطلاق.
- **`RAD-063` (`planned/owner`) و`RAD-056` (`review/reviewer`):** هما المهمتان النشطتان الوحيدتان المتبقيتان في المستودع؛ عالقتان على تشخيص `STOP laptop_restore_test:restore toc_id=unparsed ... exit=1 signal=none` على WSL وحزمة [O108_REVIEW_PACKET.md](../../../O108_REVIEW_PACKET.md).

## 4. المشتركات والتوسّع (`S-STD-3`)
- صفر وحدات مشتركة أو منطق تشغيلي عُدّلت (تعديل تعليق فقط في `src/app/global-not-found.tsx`).
- **السقوف المعلنة ومحفّزات رفعها:** `noindex`/`Access`/`O104` (عند الإطلاق العام الواسع)، `A-008` غير SPDX/المرآة و`O100` (عند إطلاق تجاري أو مراجعة قانونية)، `O4`/`O26` (قراءة `CLARK-12` عند الحاجة السريرية)، `RAD-073` (أمر مالك بعد الإطلاق)، واستعادة اللابتوب الواحد في `RAD-086` (عند أول امتحان حقيقي أو عطل عتاد).

## 5. الطب والتصحيح وسؤالا `AGENTS.md`
- صفر تغيير في الحقائق الطبية أو الدرجات أو صور الأشعة أو الذهبيات أو البصمات أو `credits.ts`.
- **هل تغيّر الحكم؟** نعم؛ بقرار المالك الصريح `2027-01-02` أُغلقت `RAD-023` وأُجّلت `RAD-073` وحُسم تعارض لافتة `2026-10-24` دون تغيير طبي أو برمجي.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت كل الروابط الأصلية والتاريخية (بما فيها §4 من `DEPLOYMENT.md`) دون حذف أو إعادة كتابة.

## 6. التحقق والجودة (`QA`)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | `npm run docs:sync -- --base origin/main` (مرتان) | الأولى حدّثت `reports/README.md`؛ الثانية `0 file(s) updated` |
| Verified | `npm run docs:check -- --base origin/main` | `0 errors`، صفر تحذيرات جديدة |
| Verified | `npm run status:check -- --base origin/main --require-previous` | `OK` (`revision 494→495`) |
| Verified | `git diff --check` و`status:summary` | نظيف؛ `11/115` (2 نشطتان و9 مؤجّلة) و`0/115` معلّقة |
| Verified | `typecheck` و`lint` و`health:source` | نجحت جميعًا (`"errors": []`) |
| Verified | `npx vitest run src/data/credits.test.ts` | نجح كاملًا (تطابق `DECISIONS.md` و`credits.ts`) |
| Verified | `build` و`build:pages` و`health:sizes` | نجحت جميعًا (`"errors": []`) |
| Not run (reason) | Playwright/axe/golden | تعديل `src/app/global-not-found.tsx` تعليقٌ فقط دون أثر تشغيلي أو بصري |
| Not run (reason) | استعادة WSL ومراجعة `O108` البشرية | يحتاجان لابتوب المالك/Docker ومراجعًا مستقلًا خارجيًا |

## 7. البنود المفتوحة
- **المهمتان النشطتان الوحيدتان:** `RAD-063` (`planned/owner`) و`RAD-056` (`review/reviewer`).
- **المؤجّلات (9):** `RAD-020/021/022/027/035/036/070/071/073`.
- **المسودة المفتوحة:** Draft PR `#283` (بانتظار مراجعة المالك وإذنه بالدمج).

## 8. قائمة المالك الموحّدة وبرومبت الجلسة القادمة
1. شغّل أمر تشخيص WSL لإصلاح توقّف الاستعادة المعزولة (`RAD-063`) وأرسل الأسطر الخمسة كاملة (خصوصًا أول سطر `git -C ~/RAD-LAB-backup log -1 --oneline`).
2. أرسل [O108_REVIEW_PACKET.md](../../../O108_REVIEW_PACKET.md) للمراجع المستقل عند توفره لإغلاق `RAD-056` وشق `O108` من `RAD-063`.
3. راجع مسودة `#283` وامنح إذن دمجها عند الرضا (لن يُدمج تلقائيًا).

**برومبت الجلسة القادمة:**
> اقرأ `AGENTS.md` ثم `npm run docs:context` و`npm run status:summary`. تابع تشخيص وحل توقّف `laptop_restore_test:restore` في `RAD-063` من ناتج WSL وتوثيق نتائج `O108` لـ`RAD-056` (Draft PR فقط).

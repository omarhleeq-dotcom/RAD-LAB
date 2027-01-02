# تدقيق جاهزية المهام الأربع المتبقية ونتائج دمج #282/#276 (2027-01-01)

## 1. الانحرافات والميزانية
- **السلطة:** إذن المالك الصريح بدمج `#282` و`#276` فقط، وتشخيص `#275` دون دمج، وفتح **Draft PR فقط** من `origin/main` الجديد.
- **الدمج المنفَّذ:** `#282` (`65838937311c0357a694e02ba8cff8d97b8e3313`، `16:03:14Z`) و`#276` (`e47521c8c80899728ad2e0b8bd74dc2ecefbb080`، `16:03:43Z`) بعد تحقق `12/12` CI خضراء على كل منهما. بقي `#275` مفتوحًا دون دمج أو تعليق أو إغلاق.
- **ميزانية الملفات (5 ملفات توثيق فقط؛ صفر كود أو SQL أو وحدات مشتركة أو `CLAUDE.md`):** هذا التقرير، [حزمة مراجعة O108](../../../O108_REVIEW_PACKET.md)، `docs/project-status.md` (`source_ref` لـ`RAD-023`/`RAD-063` و`revision`/`updated_at` فقط)، `docs/HANDOFF.md`، و`docs/archive/reports/README.md` (آليًا عبر `docs:sync`).
- **لا انحرافات.**

## 2. ما أُنجز وما استُبعد
- **أُنجز:** دمج `#282` و`#276` وتحديث `main` محليًا (`revision 493` قبل هذه الدفعة، `12/115` منها 4 نشطة و8 مؤجلة)؛ تشخيص فشل `#275` بدقة؛ تدقيق البنود الـ4 المتبقية لـ`RAD-023`؛ إعداد أمر WSL واحد لـ`RAD-063` وحزمة [O108](../../../O108_REVIEW_PACKET.md) لـ`RAD-063`/`RAD-056`؛ وصياغة مفاضلة `RAD-073` في 4 أسطر.
- **استُبعد:** المهام المؤجّلة الثماني (`RAD-020/021/022/027/035/036/070/071`)، وتجميد `S-SHOULDER-Y-6`، وأي تعديل على Assess الحي (`launch_gate`، `assess-worker`، `Scheduler`، SQL حي)، وأي إغلاق مبكر أو مراجعة بشرية مختلقة.

## 3. تفصيل المهام وتشخيص #275

### تشخيص PR #275 (`npm-minor-patch` — غير مدموج)
- يرقّي 6 حزم: `@supabase/supabase-js` (`^2.120.1→^2.121.0`)، `next-intl` (`^4.17.3→^4.17.5`)، `zustand` (`^5.1.0→^5.1.1`)، `@electric-sql/pglite` (`^0.6.3→^0.6.4`)، **`jscpd` (`5.4.3→5.4.4`)**، و**`knip` (`6.56.2→6.58.0`)**.
- نجحت `typecheck` و`eslint` و`build` و`docs` ووظائف `db*` الست و`deploy`. فشل فحصان فقط (`unit` ومجمّع `check`) بسبب خطوة `npm run health:source` (run `52066482590`، job `160991156575`) بـ**10 أخطاء كلها من ترقية الماسحَين المثبَّتَين**:
  1. **4 تعارضات `jscpd 5.4.4`** (`new clone >=30 lines`) على 3 أزواج من `scripts/pilot/assess-{e,f,retention}-closed-service-check.js` وزوج `scripts/qa/{elbow,hand}-audit.mjs` مقابل بصمات SHA-256 المثبّتة في `scripts/code-health/policy.json` لإصدار `5.4.3`.
  2. **6 إنذارات كاذبة من `knip 6.58.0`** (`unresolved ./scripts/assess/node-loader.mjs`) في `src/features/assess/{retention,runtime,server-operations,server-service,server-trial-isolation,server-trial-package}.test.ts` سببها PR `#2679` في `knip` الذي يفسّر `process.execPath` في استدعاءات العمليات الفرعية نسبةً لمجلد ملف الاختبار بدل جذر المستودع.
- **التوصية (Inferred):** إغلاق `#275` وإضافة تجاهل `jscpd`/`knip` في `.github/dependabot.yml` ضمن دفعة صغيرة لاحقة ليفتح Dependabot تحديثات الحزم الأربع الأخرى بنظافة؛ أو الإبقاء عليه مفتوحًا ومعالجة `policy.json`/`knip.json` في PR مستقل.

### RAD-023 — الفحص الفعلي للبنود الأربعة المتبقية
- **(أ) لافتة المعاينة و`noindex`:** أُزيلت اللافتة الصفراء (`data-testid="preview-banner"`) فعليًا بقرار `D1/D2` ([2026-10-22](../../../DECISIONS.md#ui-inventory-owner-2026-10-22)) ونُقلت التنبيهات القانونية إلى `/terms` و`/credits` (تؤكد `smoke.mjs` و`appearance-audit.mjs` و`credits-audit.mjs` و`ui1-pages-audit.mjs` العدد `0`). **تعارض موثّق وبقايا:** بند 1 من [قرار 2026-10-24](../../../DECISIONS.md#rad072-3-owner-2026-10-24) لا يزال يذكر «تبقى لافتة المعاينة حتى الإصدار»، كما يذكرها [DEPLOYMENT.md](../../../DEPLOYMENT.md) وتعليق `src/app/global-not-found.tsx:9`. **النشط فعليًا كحواجز معاينة:** `X-Robots-Tag: noindex, nofollow, noarchive` في `public/_headers`، و`Disallow: /` في `public/robots.txt`، و`robots: { index: false, follow: false }` في `src/app/[locale]/layout.tsx` و`src/app/global-not-found.tsx`، ونص الاحتياط `notEnabled` في `messages/*.json` (`1247`/`1385`) عند غياب متغيرات Supabase.
- **(ب) تدقيق الرخص التجاري (`S10-3`):** جرد 17 صورة أشعة في `src/data/credits.ts` و[سجل الأصول](../../../ASSET_PROVENANCE_AND_LICENSES.md): **7 متحقّقة مستقلًا** بصفحة وSHA-1 (6 `CC0 1.0` لـHäggström + `A-034` الحوض `Public Domain Mark` بـVRT `2018030210000886`)؛ **9 بحالة `O100` (`ownerVerified`)** (`A-010/012/016/018/022/026/028/030/032`، `CC0 1.0` بلقطات المالك المقبولة في [تدقيق 2026-10-15](../../../ASSET_LICENCE_AUDIT_2026-10-15.md) دون إعادة مطابقة SHA-1، و6 بعناوين مرشّحة)؛ **1 فقط غير SPDX/CC هي `A-008`** (الصدر AP، NIH ChestX-ray14 `00023616_000`) قُرئت `FAQ_CHESTXRAY.pdf Q04` في 2026-12-26 («usage unrestricted» مع الإسناد الثلاثي وعدم إعادة التعريف، ومنشورة في `/credits` و`#277`) لكن بلا رخصة SPDX/CC رسمية وبلا مطابقة بايتات مرآة Hugging Face مع أرشيف Box (`42 GB`)، ويبقى `credits.ts` على `evidence: "deferred"` و`license: null` محروسًا بـ`credits.test.ts`. الخطوط (`IBM Plex Sans Arabic` و`Inter`) برخصة `SIL OFL 1.1` مع ملفات الإشعار، والرسوم والتتبّعات عمل خاص أو مشتق `CC0`، ولا أصول `NC`/`ND`/`SA` أو Radiopaedia. مسح رخص حزم `npm` العابرة `Not run` لغياب `node_modules`.
- **(ج) `O4` و`O26`:** [BONTRAGER-9](../../../sources/REGISTER.md) المرجع الحاكم (`S10b-25`) مع 8 مصادر مقروءة ومسجّلة، وأُغلقت `RAD-019` (`O5`) بـ`owner-verified, AI-assisted`. المتبقي في `O4` ([REGISTER §3](../../../sources/REGISTER.md)) مصادر داعمة فقط (IAEA/ACR غير الصدر/RCR/AIR/Merrill/5 ملخصات؛ ليست سندًا وحيدًا لأي قيمة)، والمتبقي في `O26` فصول `CLARK-12` غير المقروءة (`p.10` فقط مقروءة) وتبقى قيم mAs/AEC للأطراف `teaching choices` معلنة (`S10b-9`).
- **(د) `Cloudflare Access` و`O104`:** Access **معطّل** حاليًا (`RAD-024`) والحماية ببوابة الحساب وSupabase RLS؛ **الحد المعلن:** التصدير الساكن (`HTML`/`JS`/الصور/بيانات Practice) قابل للتنزيل لمن يملك رابط `rad-lab.pages.dev` أو `*.rad-lab.pages.dev`، بينما بيانات المستخدمين ومفاتيح Assess خلف RLS. ويبقى `O104` (`'unsafe-inline'` في `script-src` بـ`public/_headers:11` بسبب التصدير الساكن) حدًا معلنًا.

### RAD-063 وRAD-056 — أمر WSL وحزمة O108
- **أمر WSL واحد مختصر** للتحقق من `daily` واستعادتها المعزولة (`--network none` على `supabase/postgres:17.11.0.016`) والتأكد من `leftover=0` وإخراج سطر `baselineAt` المنقّح فقط (لإنتاج نسخة جديدة بعد P7 أضف `node scripts/ops/laptop-backup.mjs run &&` بعد `cd ~/RAD-LAB-backup &&`):
```bash
cd ~/RAD-LAB-backup && V=$(node scripts/ops/laptop-backup.mjs verify daily) && R=$(node scripts/ops/laptop-restore-test.mjs daily) && C=$(docker ps -a --filter label=rad-lab-restore-test=1 -q | wc -l) && S=$(basename "$(readlink -f ~/rad-lab-backups/daily)") && printf 'baselineAt=%s-%s-%sT%s:%s:%s.000Z verify=%s restore=%s leftover=%s\n' "${S:0:4}" "${S:4:2}" "${S:6:2}" "${S:9:2}" "${S:11:2}" "${S:13:2}" "$V" "$R" "$C"
```
- **حزمة مراجعة `O108` و`RAD-056`:** أُنشئت في [docs/O108_REVIEW_PACKET.md](../../../O108_REVIEW_PACKET.md) (5 محاور: المصادر، التراخيص، الطب، `Marker`، وعزل مفاتيح الإجابة) بجدول توقيع فارغ عمدًا دون اختراع أي مراجعة بشرية أو دليل طبي.

### RAD-073 — التكلفة والمخاطر مقابل الفائدة (4 أسطر)
1. **الفائدة:** استبدال مستطيل `requiredAnatomy` بمخططات العظام المتتبَّعة (`*-outlines.json` لليد/الرسغ/القدم/الكتف) كمناطق منع للعلامة (كالحوض اليدوي)، مما يقلّل خطأ «ابعد عن التشريح» في الزوايا الفارغة.
2. **التكلفة (كبيرة):** إسقاط المخططات من بكسلات الصورة إلى سم الكاشف مع الدوران والهوامش، وإضافة فحص تقاطع مضلّعات في المحرك النقي مع اختبارات وتحديث بصمات لكل فحص.
3. **المخاطر (عالية مقابل أولوية منخفضة):** تغيّر درجات العلامة وترفع `PRACTICE_EVALUATION_VERSION` (فتفصل مقارنة المحاولات القديمة/الجديدة)، وتخاطر بقبول العلامة فوق عظم غير متتبَّع (مثل السمسماني).
4. **القرار المطلوب:** أولويتها `low` وفئتها `(ج)` ما بعد الإطلاق — **هل نؤجّل `RAD-073` إلى `deferred` الآن (موصى به) أم نبدأ تصميمًا لها؟**

## 4. التغييرات المشتركة والتوسّع (S-STD-3)
- صفر وحدات مشتركة أو كود أو SQL عُدّلت.
- **أسقف معلنة ومحفّزات رفعها:** `A-008` (ليست SPDX/CC ومرآة غير مطابقة بايتًا؛ الرفع عند قرار استبدال أو مراجعة تجارية قانونية)، `O100` (9 صور `ownerVerified`؛ الرفع عند اشتراط مطابقة SHA-1 مستقلة)، `O104` (CSP `'unsafe-inline'` للتصدير الساكن؛ الرفع قبل إصدار عام واسع)، توفر اللابتوب الواحد في `RAD-086` (الرفع عند أول امتحان حقيقي أو عطل عتاد)، وتثبيت `jscpd`/`knip` في Dependabot (الرفع بتجاهلهما أو دفعة ترقية مراجعة).

## 5. الطب والتصحيح وسؤالا AGENTS
- صفر تغيير في الحقائق الطبية أو الدرجات أو صور الأشعة أو الذهبيات أو البصمات أو `MANIFEST.json`.
- **هل تغيّر الحكم؟** لا؛ لم يُغلق أو يُعدّل أي قرار قائم، وعُرض التعارض النصي للافتة المعاينة ظاهرًا بانتظار المالك.
- **هل بقي رابط الدليل الأصلي؟** نعم؛ بقيت كل روابط [DECISIONS.md](../../../DECISIONS.md) والتقارير السابقة سليمة دون حذف أو إعادة كتابة.

## 6. التحقق والجودة (QA)
| الحالة | الفحص | النتيجة |
|---|---|---|
| Verified | دمج `#282` و`#276` | `12/12` CI خضراء على كل منهما؛ `mergeable=MERGEABLE`؛ دُمجا و`main` محدّث |
| Verified | تشخيص `#275` (`unit`/`health:source`) | 10 أخطاء كلها من `jscpd 5.4.4` (4) و`knip 6.58.0` (6)؛ غير مدموج |
| Verified | جرد ملفات `RAD-023` و`RAD-063` و`RAD-073` | قراءة مباشرة للكود والوثائق والمراجع المذكورة في §3 |
| Verified | `npm run docs:sync -- --base origin/main` (مرتان) | الأولى حدّثت `reports/README.md`؛ الثانية `0 file(s) updated` |
| Verified | `npm run docs:check -- --base origin/main` | `0 errors`، صفر تحذيرات جديدة |
| Verified | `npm run status:check -- --base origin/main --require-previous` | `OK` (`revision 493→494`) |
| Verified | `git diff --check` و`status:summary -- --pending` | نظيف؛ `0/115` معلقة؛ 5 ملفات فقط ضمن الميزانية |
| Inferred | توصية `#275` وتأجيل `RAD-073` وخيارات `RAD-023` | مبنية على المخاطر والأولوية المسجّلة في [تدقيق 2026-11-02](../../../LAUNCH_READINESS_AUDIT_2026-11-02.md) |
| Not run (reason) | أمر WSL للنسخة والاستعادة | يتطلب لابتوب المالك وDocker المحلي (`RAD-086`) |
| Not run (reason) | مراجعة `O108` البشرية المستقلة | بانتظار مراجع خارجي؛ لم يُخترع أي دليل |
| Not run (reason) | مسح رخص حزم `npm` العابرة و`vitest`/البناء | دفعة توثيق فقط وفق `AGENTS.md` و`node_modules` غير مثبّت في VM |

## 7. البنود المفتوحة
- `#275` مفتوح بأحمرين (`unit`/`check`).
- المهام النشطة الأربع: `RAD-023` (`planned/owner`)، `RAD-063` (`planned/owner`)، `RAD-056` (`review/reviewer`)، و`RAD-073` (`planned/owner`).
- المهام المؤجّلة الثماني (`RAD-020/021/022/027/035/036/070/071`) وتجميد `S-SHOULDER-Y-6` دون مساس.

## 8. قائمة قرارات المالك الموحّدة وبرومبت الجلسة القادمة
1. **`#275`:** نغلقه ونتجاهل `jscpd`/`knip` في `.github/dependabot.yml` (موصى به) أم نصلحهما في PR منفصل؟
2. **`RAD-023`:**
   - **(أ) اللافتة و`noindex`:** هل نعتمد قرار `2026-10-22` (إزالة اللافتة وتنظيف بقايا نصها في `DEPLOYMENT.md` و`global-not-found.tsx` وحسم تعارض `2026-10-24`)؟ ومتى يُرفع `noindex`/`robots.txt`؟
   - **(ب) الرخص التجارية:** هل نقبل `A-008` (NIH `FAQ Q04`) كما هي في `/credits` أم نستبدلها بصورة `CC0`/`PD`؟ وهل نكتفي بقبول `O100` (`ownerVerified`) للصور الـ9؟
   - **(ج) `O4`/`O26`:** هل نقبل إبقاءها حدودًا معلنة (`BONTRAGER-9` حاكمة) أم نطلب قراءة `CLARK-12` قبل الإصدار؟
   - **(د) `Cloudflare Access` و`O104`:** هل يبقى Access معطّلًا مع بقاء الحد المعلن (`HTML`/`JS`/الصور عامة بالرابط) وتبقّي `O104` قبل الإطلاق العام؟
3. **`RAD-063`/`RAD-056`:** شغّل أمر WSL أعلاه وأرسل سطر الناتج المنقّح (`baselineAt`)، وأرسل [O108_REVIEW_PACKET.md](../../../O108_REVIEW_PACKET.md) للمراجع المستقل (أو حدّد آلية التعامل معه دون وصف مراجعة المالك بأنها مستقلة).
4. **`RAD-073`:** هل نؤجّلها إلى `deferred` الآن (موصى به) أم نبدأ تصميمًا لها؟

**برومبت الجلسة القادمة:**
> اقرأ `AGENTS.md` ثم `npm run docs:context` و`npm run status:summary`. نفّذ قرارات المالك المرقّمة على `#275` و`RAD-023` و`RAD-063/056` و`RAD-073` ضمن نطاق وميزانية معتمدَين (Draft PR فقط).

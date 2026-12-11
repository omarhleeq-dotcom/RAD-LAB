# تجهيز وتثبيت مراجعة مسودة v2

يعمل الأمر على لابتوب المالك من جذر RAD-LAB في Bash. يأخذ معرّف المسودة ورقم مراجعتها، ويتحقق من **جلسة المالك** (`public.is_owner()`) مع مشروع Supabase المحدد في [إعدادات اللابتوب](../scripts/ops/laptop-backup-lib.mjs). يقرأ الأمر `writer_id` و`group_id` من المسودة ثم يشغّل الجسر بحساب المؤلف، وتظل شروط نشوء المجموعة والمراجعة المثبّتة للبنود المحاكاة سارية.

يحتاج اتصال المشغّل إلى استخدام دور `assess_authoring_bridge` وتثبيت ملف [تثبيت المرشّح](../supabase/staged/install-candidate-v2.sql) مسبقًا على القاعدة عند استخدام `--install` (وملف [إسناد طالب واحد](../supabase/staged/single-student-v2.sql) للإسناد). اضبط `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` على مفتاح المشروع العام في البيئة أو في `.env.local`، وثبّت الاعتماديات عبر `npm ci`.

من جذر المشروع، عوّض `DRAFT_UUID` ثم شغّل الأمر للمراجعة 3 مع التثبيت المباشر (يتطلب امتحانًا مؤقّتًا `durationSeconds` بين 1 و604800):

```bash
node --env-file-if-exists=.env.local scripts/assess/stage-candidate.mjs DRAFT_UUID 3 --install
```

عند الطلب، أدخل **access token الخاص بحساب المالك** في الحقل المخفي. عند النجاح مع `--install` يطبع stdout كائن JSON يحوي `candidate` و`version` فقط، وتُنشأ صفوف `versions` و`publications` (مع `authorDisplayName: null` لإكمال التصحيح الآلي) و`content_submissions` (`installed`) و`authoring_publication_links` في معاملة ذرية. تشغيل الأمر بدون `--install` يجهّز المرشّح وحده ويطبع معرّفه فقط. يمكن تكرار الأمر لنفس المراجعة بأمان.

**اختصار SQL لمسودات الاختيار من متعدد/الكتابي فقط:** إذا خلت المسودة من بنود المحاكي، يمكن تثبيتها من جلسة المالك عبر `client.schema('assess').rpc('install_draft_v2', { p_draft: draftId, p_revision: 3 })`، أو من SQL Editor / `psql` بتعيين هوية المالك في المعاملة نفسها:

```sql
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', 'OWNER_UUID', true);
select assess.install_draft_v2('DRAFT_UUID', 3);
commit;
```

(تُرفض المسودات غير المؤقتة أو المحتوية على محاكٍ تلقائيًا).

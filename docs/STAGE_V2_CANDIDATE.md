# تجهيز وتثبيت مراجعة مسودة v2

**المسار الافتراضي داخل الموقع (دون SQL أو لابتوب):** لمسودات الاختيار من متعدد والكتابي المؤقّتة (`single-choice`/`written-answer` مع `durationSeconds` بين 1 و604800)، افتح صفحة **المالك** (`/ar/owner` ← قسم Assess) واختر **تثبيت للنشر** من لوحة **مسودات المشرفين** عبر `assess.selfservice_drafts_page_v1` و`assess.install_draft_v2`.

**مسار أداة اللابتوب (لبنود المحاكي أو الترشيح اليدوي):** يعمل من جذر RAD-LAB في Bash عند وجود بنود محاكٍ، يأخذ معرّف المسودة ورقم مراجعتها، ويتحقق من **جلسة المالك** (`public.is_owner()`) مع مشروع Supabase المحدد في [إعدادات اللابتوب](../scripts/ops/laptop-backup-lib.mjs).

تُرقي الترحيلات [assign_student_v2](../supabase/migrations/20261212000100_rad107_single_student_v2.sql) و[install_candidate_v2](../supabase/migrations/20261212000200_rad107_install_candidate_v2.sql) و[selfservice_drafts_page_v1](../supabase/migrations/20261212000300_rad108_owner_drafts_page.sql) هذه الدوال رسميًا. لاستخدام `--install` من اللابتوب، اضبط `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` واستخدم دور `assess_authoring_bridge`:

```bash
node --env-file-if-exists=.env.local scripts/assess/stage-candidate.mjs DRAFT_UUID 3 --install
```

عند الطلب، أدخل **access token الخاص بحساب المالك**. عند النجاح مع `--install` يطبع stdout كائن JSON يحوي `candidate` و`version` فقط، وتُنشأ صفوف `versions` و`publications` (مع `authorDisplayName: null`) و`content_submissions` (`installed`) و`authoring_publication_links` ذريًا.

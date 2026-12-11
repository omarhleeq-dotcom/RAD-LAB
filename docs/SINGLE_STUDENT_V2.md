# إسناد إصدار 2 لطالب واحد

يستدعي المالك الدالة بعد تثبيت ملف [الإسناد](../supabase/staged/single-student-v2.sql) في بيئة فيها جداول RAD-105 ودواله. يستخدم التطبيق جلسة المالك المصادق عليها. يتطلب الإسناد إصدارًا متاحًا مرتبطًا بنفس مراجعة المسودة وبصمتها، ومنشورًا مثبتًا، وطالبًا مؤهلًا وفق فحص الموافقة المستخدم في واجهة الامتحانات.

في جلسة التطبيق، حيث `client` هو عميل Supabase للمستخدم، احتفظ بقيمة `operation` لإعادة المحاولة بنفس المدخلات. مرّر معرّف المسودة ورقم مراجعتها ومعرّف الطالب. لامتحان Test 3 المطلوب رقم المراجعة 3.

```js
const operation = crypto.randomUUID();
const { data: assignmentId, error } = await client.schema("assess").rpc("assign_student_v2", {
  p_draft: draftId,
  p_revision: revision,
  p_student: studentId,
  p_operation: operation,
});
if (error) throw error;
```

تفتح النافذة فورًا لمدة ساعتين بتوقيت الخادم. يخضع البدء لبوابة الامتحانات وشروط البدء المعتادة. يظل قيد الإسناد المفتوح لنفس المالك والإصدار والجمهور مطبقًا. إعادة الطلب بنفس المعرّف تعيد الإسناد الموجود وتحافظ على وقت إغلاقه. إذا انتهت المهلة أثناء الطلب، احتفظ بمعرّف العملية وافحص الإسناد قبل أي محاولة جديدة.

## التحقق

قبل بدء محاولة، أعد تشغيل فحص الطالب الأصلي في قاعدة المشروع لكل طالب. لفحص الإسناد الجديد وحده، استخدم استعلام القراءة التالي في psql مع المتغيرات assignment_id وstudent_id وother_student_id. تحسب النافذة من وقت الفتح شاملًا حتى وقت الإغلاق حصريًا.

```sql
WITH students(label, user_id) AS (
  VALUES ('selected', :'student_id'::uuid), ('other', :'other_student_id'::uuid)
)
SELECT s.label, (
  SELECT count(*)
  FROM assess.assignments a
  JOIN assess.targets t ON t.assignment_id = a.id AND t.user_id = s.user_id
  JOIN assess.versions v ON v.id = a.version_id
  JOIN assess.assignment_windows w ON w.assignment_id = a.id
  WHERE a.id = :'assignment_id'::uuid AND a.audience = 'groups'
    AND a.closed_at IS NULL AND v.available AND v.schema_version = 2
    AND w.opens_at <= now() AND now() < w.closes_at
    AND NOT EXISTS (SELECT 1 FROM assess.sessions ss WHERE ss.assignment_id = a.id
                    AND ss.user_id = s.user_id AND ss.lifecycle_version = 2)
) AS open_now
FROM students s;
```

النتيجة المتوقعة للإسناد الجديد هي 1 للطالب المحدد و0 للطالب الآخر. يستعمل اختبار PostgreSQL بيانات اصطناعية وواجهة القراءة والبدء للطالبين.

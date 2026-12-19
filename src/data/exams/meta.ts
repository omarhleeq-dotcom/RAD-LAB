import type { AnyExamDefinition, SceneId } from "@/domain/exam";
import type { LocalizedText } from "@/domain/localized";

type ExamModality = AnyExamDefinition["modality"];

interface ExamMeta {
  id: string;
  sceneId: SceneId;
  modality: ExamModality;
  title: LocalizedText;
  criticalLabels: Readonly<Record<string, LocalizedText>>;
  ruleLabels: Readonly<Record<string, LocalizedText>>;
}

const T = (en: string, ar: string): LocalizedText => ({ en, ar });
const S0 = T("Visible patient motion", "حركة مرئية للمريض");
const S1 = T("Wrong-side marker", "علامة جانب خاطئة");
const S2 = T("Wrong projection", "إسقاط خاطئ");
const S3 = T("Collimation — anatomy coverage", "التحديد — تغطية التشريح");
const S4 = T("Collimation — field size", "التحديد — حجم المجال");
const S5 = T("kVp (beam energy / penetration)", "kVp (طاقة الحزمة / الاختراق)");
const S6 = T("Detector exposure — adequate signal", "تعريض الكاشف — إشارة كافية");
const S7 = T("Dose awareness — avoid unnecessary exposure", "الوعي بالجرعة — تجنّب التعريض غير الضروري");
const S8 = T("Source-to-image distance (SID)", "المسافة بين المصدر والكاشف (SID)");
const S9 = T("Projection", "الإسقاط");
const S10 = T("Side marker (patient's side)", "علامة الجانب (جانب المريض)");
const S11 = T("Missing marker", "علامة جانب غير موضوعة");
const S12 = T("Instruction to stay still (not scored)", "تعليمات الثبات (غير محسوبة)");
const S13 = T("Missing side marker", "علامة الجانب غير موضوعة");
const S14 = T("Patient rotation", "دوران المريض");
const S15 = T("Breathing instruction", "تعليمات التنفس");
const S16 = T("Instruction to stay still", "تعليمات الثبات");
const S17 = T("Tube angle (perpendicular)", "ميل الأنبوب (عمودي)");
const S18 = T("Projection / patient position", "الإسقاط ووضعية المريض");
const S19 = T("Chin position", "وضعية الذقن");
const S20 = T("Shoulder position", "وضعية الكتفين");
const S21 = T("Central ray — midline", "الشعاع المركزي — الخط المنتصف");
const S22 = T("AEC chamber selection (explains the AEC result)", "اختيار حجرة AEC (يفسّر نتيجة AEC)");
const S23 = T("Central ray — T7 level", "الشعاع المركزي — مستوى T7");
const S24 = T("Wrist rotation", "دوران الرسغ");
const S25 = T("Central ray — long axis of the forearm and hand", "الشعاع المركزي — المحور الطولي للساعد واليد");
const S26 = T("Central ray — midcarpal area", "الشعاع المركزي — وسط الرسغ");
const S27 = T("Hand rotation (forearm turn)", "دوران اليد (دوران الساعد)");
const S28 = T("Central ray — long axis of the hand and forearm", "الشعاع المركزي — المحور الطولي لليد والساعد");
const S29 = T("Elbow rotation (arm turn)", "دوران المرفق (دوران الذراع)");
const S30 = T("Central ray — across the foot", "الشعاع المركزي — عرض القدم");
const S31 = T("Central ray — base of the 3rd metatarsal", "الشعاع المركزي — قاعدة المشط الثالث");
const S32 = T("Knee rotation (turn of the leg)", "دوران الركبة (دوران الساق)");
const S33 = T("Ankle rotation (turn of the leg)", "دوران الكاحل (دوران الساق)");
const S34 = T("Missing side marker", "علامة جانب غير موضوعة");
const S35 = T("Required anatomy", "التشريح المطلوب");
const S36 = T("Side marker (R)", "علامة الجانب (R)");
const S37 = T("Perpendicular central ray", "الشعاع المركزي العمودي");
const S38 = T("Source-to-image distance", "المسافة من المصدر إلى الصورة");
const S39 = T("Digital kV band", "نطاق kV الرقمي");
const S40 = T("Detector exposure", "تعريض الكاشف");
const S41 = T("Avoid excess exposure", "تجنّب التعريض الزائد");

const entry = (
  id: string,
  sceneId: SceneId,
  title: LocalizedText,
  criticalLabels: Readonly<Record<string, LocalizedText>>,
  ruleLabels: Readonly<Record<string, LocalizedText>>,
  modality: ExamModality = "general-radiography",
): ExamMeta => ({ id, sceneId, modality, title, criticalLabels, ruleLabels });

export const EXAM_META: readonly ExamMeta[] = [
  entry("chest-pa-erect", "chest-pa-frontal", T("Adult Chest X-ray — PA Erect", "أشعة الصدر للبالغ — PA وقوفًا"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S13 }, { "projection": S18, "collimation-clipping": S3, "collimation-excess": S4, "chin": S19, "shoulders": S20, "side-marker": T("Side marker (not part of the score, but a critical error)", "علامة الجانب (لا تدخل في الدرجة، لكنها خطأ حرج)"), "rotation": S14, "centering-lateral": S21, "centering-vertical": T("Central ray — level (mid-thoracic)", "الشعاع المركزي — المستوى (منتصف الصدر)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "aec-chambers": S22, "sid": S8, "breathing": S15, "motion-instruction": S16 }),
  entry("chest-lateral-erect", "chest-lateral", T("Adult Chest X-ray — Lateral Erect", "أشعة الصدر للبالغ — جانبية وقوفًا"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": T("Wrong marker (side against the detector)", "علامة خاطئة (الجانب الملاصق للكاشف)"), "missing-marker": S13, "arms-over-lungs": T("Arms not raised", "الذراعان غير مرفوعتين") }, { "projection": S18, "side": T("Side against the detector", "الجانب الملاصق للكاشف"), "collimation-clipping": S3, "collimation-excess": S4, "chin": S19, "arms": T("Arm position", "وضعية الذراعين"), "side-marker": T("Side marker (side closest to the detector)", "علامة الجانب (الأقرب إلى الكاشف)"), "rotation": S14, "centering-lateral": T("Central ray — mid-thorax", "الشعاع المركزي — منتصف الصدر"), "centering-vertical": S23, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "aec-chambers": S22, "sid": S8, "breathing": S15, "motion-instruction": S16 }),
  entry("chest-ap-supine", "chest-ap-supine", T("Adult Chest X-ray — AP Supine", "أشعة الصدر للبالغ — AP مستلقيًا"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S13 }, { "projection": S9, "state": T("Patient position (supine)", "وضعية المريض (مستلقيًا)"), "collimation-clipping": S3, "collimation-excess": S4, "shoulders": S20, "side-marker": S10, "rotation": S14, "centering-lateral": S21, "centering-vertical": S23, "angulation": T("Tube angulation (caudad)", "ميل الأنبوب (نحو القدمين)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8, "breathing": S15, "motion-instruction": S16 }),
  entry("wrist-pa", "wrist-pa", T("Adult Wrist X-ray — PA", "أشعة الرسغ للبالغ — PA"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S24, "centering-lateral": S25, "centering-vertical": S26, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("wrist-lateral", "wrist-lateral", T("Adult Wrist X-ray — Lateral", "أشعة الرسغ للبالغ — جانبي"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S24, "centering-lateral": S25, "centering-vertical": S26, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("hand-pa", "hand-pa", T("Adult Hand X-ray — PA", "أشعة اليد للبالغ — PA"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S27, "centering-lateral": S28, "centering-vertical": T("Central ray — third MCP joint", "الشعاع المركزي — المفصل المشطي السلامي (MCP) الثالث"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("hand-lateral", "hand-lateral", T("Adult Hand X-ray — Lateral (extension)", "أشعة اليد للبالغ — جانبي (بسط)"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S27, "centering-lateral": S28, "centering-vertical": T("Central ray — centre of the second to fifth MCP joints", "الشعاع المركزي — منتصف المفاصل السلامية المشطية من الثاني إلى الخامس"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("elbow-ap", "elbow-ap", T("Adult Elbow X-ray — AP (extended)", "أشعة المرفق للبالغ — AP (ممدود)"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S29, "centering-lateral": T("Central ray — long axis of the arm", "الشعاع المركزي — المحور الطولي للذراع"), "centering-vertical": T("Central ray — mid-elbow joint (about 2 cm distal to the epicondyles)", "الشعاع المركزي — منتصف مفصل المرفق (نحو 2 سم أسفل اللقيمتين)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("elbow-lateral", "elbow-lateral", T("Adult Elbow X-ray — Lateral (flexed 90°)", "أشعة المرفق للبالغ — جانبي (مثني 90°)"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S29, "centering-lateral": T("Central ray — mid-elbow joint, side to side in the view", "الشعاع المركزي — منتصف مفصل المرفق، من اليسار إلى اليمين في العرض"), "centering-vertical": T("Central ray — mid-elbow joint", "الشعاع المركزي — منتصف مفصل المرفق"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("foot-ap", "foot-ap", T("Adult Foot X-ray — AP (dorsoplantar)", "أشعة القدم للبالغ — AP (ظهري أخمصي)"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": T("Foot rotation (turn about the long axis)", "دوران القدم (حول المحور الطولي)"), "centering-lateral": S30, "centering-vertical": S31, "angulation": T("Tube angle (10° toward the heel = cephalad, −10° on the control)", "ميل الأنبوب (10° نحو العقب = نحو الرأس، −10° على أداة التحكم)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("foot-oblique", "foot-oblique", T("Adult Foot X-ray — AP medial oblique", "أشعة القدم للبالغ — AP مائل إنسي"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": T("Foot obliquity (plantar surface to the detector)", "ميل القدم (الأخمص بالنسبة إلى الكاشف)"), "centering-lateral": S30, "centering-vertical": S31, "angulation": S17, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("knee-ap", "knee-ap", T("Adult Knee X-ray — AP", "أشعة الركبة للبالغ — AP"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S32, "centering-lateral": T("Central ray — across the knee", "الشعاع المركزي — عرض الركبة"), "centering-vertical": T("Central ray — mid-knee joint (the marked point; reference about 1.25 cm below the patellar apex, not visible in this image)", "الشعاع المركزي — منتصف مفصل الركبة (النقطة المعلَّمة؛ المرجع نحو 1.25 سم أسفل قمة الرضفة وهي غير ظاهرة في هذه الصورة)"), "angulation": T("Tube angle (average patient: perpendicular)", "ميل الأنبوب (مريض متوسط: عمودي)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("knee-lateral", "knee-lateral", T("Adult Knee X-ray — Lateral", "أشعة الركبة للبالغ — جانبي"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S32, "centering-lateral": T("Central ray — front to back across the knee", "الشعاع المركزي — من الأمام إلى الخلف عبر الركبة"), "centering-vertical": T("Central ray — knee joint (about 2.5 cm below the medial epicondyle)", "الشعاع المركزي — مفصل الركبة (نحو 2.5 سم أسفل اللقيمة الإنسية)"), "angulation": T("Tube angle (cephalad, 5°–7°)", "ميل الأنبوب (نحو الرأس، 5°–7°)"), "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("ankle-ap", "ankle-ap", T("Adult Ankle X-ray — AP", "أشعة الكاحل للبالغ — AP"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S33, "centering-lateral": T("Central ray — across the ankle", "الشعاع المركزي — عرض الكاحل"), "centering-vertical": T("Central ray — ankle joint (midway between the malleoli)", "الشعاع المركزي — مفصل الكاحل (في منتصف المسافة بين الكعبين)"), "angulation": S17, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("ankle-lateral", "ankle-lateral", T("Adult Ankle X-ray — Lateral", "أشعة الكاحل للبالغ — جانبي"), { "wrong-projection": S2, "patient-motion": S0, "wrong-side-marker": S1, "missing-marker": S11 }, { "projection": S9, "collimation-clipping": S3, "collimation-excess": S4, "side-marker": S10, "motion-instruction": S12, "rotation": S33, "centering-lateral": T("Central ray — front to back across the ankle", "الشعاع المركزي — من الأمام إلى الخلف عبر الكاحل"), "centering-vertical": T("Central ray — ankle joint (at the medial malleolus)", "الشعاع المركزي — مفصل الكاحل (عند الكعب الإنسي)"), "angulation": S17, "kvp": S5, "exposure-adequacy": S6, "dose-optimization": S7, "sid": S8 }),
  entry("pelvis-ap-supine", "pelvis-ap-supine", T("Adult Pelvis X-ray — AP supine", "أشعة الحوض للبالغ — AP مستلقٍ"), { "patient-motion": S0, "missing-marker": S34, "wrong-side-marker": S1 }, { "projection": T("AP pelvis projection", "إسقاط الحوض AP"), "pelvis-legs": T("Bilateral leg position", "وضع الطرفين السفليين"), "rotation": T("Pelvic rotation", "دوران الحوض"), "pelvis-respiration": T("Suspend respiration", "حبس النَّفَس"), "collimation-clipping": S35, "collimation-excess": T("Four-sided collimation", "التحديد من الجهات الأربع"), "centering-lateral": T("CR — midsagittal plane", "الشعاع المركزي — المستوى الناصف"), "centering-vertical": T("CR — midway between ASIS and pubic symphysis", "الشعاع المركزي — منتصف ASIS والارتفاق العاني"), "side-marker": S36, "angulation": S37, "sid": S38, "kvp": S39, "exposure-adequacy": S40, "dose-optimization": S41 }),
  entry("shoulder-grashey-erect", "shoulder-grashey-erect", T("Adult Shoulder X-ray — AP oblique glenoid (Grashey), erect", "أشعة الكتف للبالغ — الجوف الحقاني المائل (غراشي)، واقف"), { "patient-motion": S0, "missing-marker": S34, "wrong-side-marker": S1 }, { "projection": T("AP oblique glenoid (Grashey)", "الإسقاط الأمامي الخلفي المائل للجوف الحقاني (غراشي)"), "rotation": T("Body obliquity toward the right shoulder", "تدوير الجسم نحو الكتف المفحوص (الأيمن)"), "shoulder-arm": T("Arm position", "وضع الذراع"), "shoulder-respiration": T("Suspend respiration", "حبس النَّفَس"), "collimation-clipping": S35, "collimation-excess": T("Restricted collimation", "التحديد المقيَّد"), "centering-lateral": T("CR — scapulohumeral joint (across)", "الشعاع المركزي — المفصل الحقاني العضدي (أفقيًا)"), "centering-vertical": T("CR — scapulohumeral joint (vertical)", "الشعاع المركزي — المفصل الحقاني العضدي (رأسيًا)"), "side-marker": S36, "angulation": S37, "sid": S38, "kvp": S39, "exposure-adequacy": S40, "dose-optimization": S41 }),
];

const BY_ID = new Map(EXAM_META.map((item) => [item.id, item]));

export function getExamMeta(id: string): ExamMeta | undefined {
  return BY_ID.get(id);
}

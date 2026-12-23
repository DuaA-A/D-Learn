import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  GitBranch,
  HelpCircle,
  Layers,
  Printer,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { AppContext } from './App';

const t = (en: string, ar: string, lang: string) => (lang === 'ar' ? ar : en);
const dir = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

interface LinkedQuestion {
  id: string;
  tag_en: string;
  tag_ar: string;
  q_en: string;
  q_ar: string;
  a_en: string;
  a_ar: string;
}

interface RevisionStage {
  id: '4-1' | '4-2' | '4-3' | '4-4';
  badge: string;
  color: string;
  accentBg: string;
  title_en: string;
  title_ar: string;
  anchor_en: string;
  anchor_ar: string;
  time_en: string;
  time_ar: string;
  chain_en: string[];
  chain_ar: string[];
  keyFacts_en: { label: string; detail: string }[];
  keyFacts_ar: { label: string; detail: string }[];
  questions: LinkedQuestion[];
}

const REVISION_STAGES: RevisionStage[] = [
  {
    id: '4-1',
    badge: '4-1',
    color: 'from-sky-600 to-cyan-600',
    accentBg: 'bg-sky-50 border-sky-200 text-sky-900',
    title_en: 'Media Types & Characteristics',
    title_ar: 'أنواع الوسائط وخصائصها',
    anchor_en: 'REACH — Pick the right channel & combine media by purpose',
    anchor_ar: 'الوصول — اختر الوسيلة المناسبة وادمج الوسائط حسب الغرض',
    time_en: '10 min',
    time_ar: '10 دقائق',
    chain_en: [
      'One-Way (TV, Radio, Newspaper)',
      'Two-Way (Website, SNS)',
      'Website: 5 Strengths & 3 Constraints',
      'Cross-Media Strategy',
    ],
    chain_ar: [
      'اتصال أحادي (تلفزيون، راديو، صحيفة)',
      'اتصال ثنائي (موقع إلكتروني، SNS)',
      'الموقع: 5 نقاط قوة و 3 قيود',
      'الدمج بين الوسائط حسب الغرض',
    ],
    keyFacts_en: [
      {
        label: 'One-Way vs. Two-Way',
        detail:
          'One-way flows sender → receiver only (TV, Radio, Newspaper). Two-way lets users respond, submit forms, comment, and share (Website, SNS).',
      },
      {
        label: 'TV · Radio · Newspaper',
        detail:
          'TV = video + audio for mass reach; Radio = audio only (hands-free while moving/working); Newspaper = tangible print that works offline.',
      },
      {
        label: 'Website 5 Strengths',
        detail:
          '(1) Diverse media, (2) Anytime updates, (3) Global reach, (4) Two-way interaction, (5) Browser-only (no installation needed).',
      },
      {
        label: 'Website 3 Constraints',
        detail:
          '(1) Requires Internet, (2) Passive medium (users must actively search/visit it), (3) Display/speed varies by device & network.',
      },
      {
        label: 'Cross-Media Pairing',
        detail:
          'Use TV or SNS to grab broad attention quickly, then direct visitors to the Website for structured details and two-way registration.',
      },
    ],
    keyFacts_ar: [
      {
        label: 'أحادي الاتجاه مقابل ثنائي الاتجاه',
        detail:
          'الأحادي ينقل من المرسل إلى المستقبل فقط (تلفزيون، راديو، صحيفة). الثنائي يتيح استجابة المستخدم ومشاركته (الموقع الإلكتروني، SNS).',
      },
      {
        label: 'التلفزيون · الراديو · الصحيفة',
        detail:
          'التلفزيون = فيديو + صوت لجمهور ضخم؛ الراديو = صوت فقط أثناء التنقل والعمل؛ الصحيفة = أثر مادي مطبوع يُقرأ بلا إنترنت.',
      },
      {
        label: 'نقاط القوة الخمس للموقع',
        detail:
          '(1) تنوع الوسائط، (2) التحديث في أي وقت، (3) الوصول العالمي، (4) التفاعل ثنائي الاتجاه، (5) المتصفح فقط بلا تثبيت.',
      },
      {
        label: 'القيود الثلاثة للموقع',
        detail:
          '(1) يتطلب اتصالاً بالإنترنت، (2) وسيلة سلبية (يجب أن يبحث المستخدم عنها)، (3) تفاوت العرض والسرعة باختلاف الأجهزة والشبكة.',
      },
      {
        label: 'الدمج بين الوسائط',
        detail:
          'استخدم التلفزيون أو SNS لجذب الانتباه والوصول السريع، ثم وجّه الجمهور إلى الموقع الإلكتروني للتفاصيل والتسجيل التفاعلي.',
      },
    ],
    questions: [
      {
        id: 'rev-41-1',
        tag_en: 'Concept Check',
        tag_ar: 'تحديد مفهوم',
        q_en: 'Which medium remains physically printed and can be read without an Internet connection?',
        q_ar: 'ما الوسيلة التي تبقى موجودة مادياً وتُقرأ دون اتصال بالإنترنت؟',
        a_en: 'Newspaper (الصحيفة المطبوعة).',
        a_ar: 'الصحيفة المطبوعة (Newspaper).',
      },
      {
        id: 'rev-41-2',
        tag_en: 'Comparison Trap',
        tag_ar: 'مقارنة وزارية',
        q_en: 'Compare TV and Radio in terms of senses used and communication direction.',
        q_ar: 'قارن بين التلفزيون والراديو من حيث الحواس المستخدمة واتجاه الاتصال.',
        a_en: 'TV delivers video + audio (sight & hearing); Radio delivers audio only (hearing, ideal while moving); both are one-way.',
        a_ar: 'التلفزيون ينقل فيديو + صوت (السمع والبصر)؛ الراديو ينقل صوتاً فقط أثناء التنقل؛ وكلاهما أحادي الاتجاه.',
      },
      {
        id: 'rev-41-3',
        tag_en: 'Applied Scenario',
        tag_ar: 'سؤال تطبيقي',
        q_en: 'A school wants to announce an event widely to parents and let them register online. Which media mix fits best?',
        q_ar: 'تريد مدرسة الإعلان عن فعالية لأولياء الأمور وإتاحة التسجيل الإلكتروني. ما مزيج الوسائط الأنسب؟',
        a_en: 'Announce via SNS / local media for quick reach, and link to the School Website for full schedule + two-way registration form.',
        a_ar: 'النشر عبر SNS / الإعلام للوصول السريع، مع رابط للموقع الإلكتروني لعرض التفاصيل الكاملة ونموذج التسجيل ثنائي الاتجاه.',
      },
    ],
  },
  {
    id: '4-2',
    badge: '4-2',
    color: 'from-indigo-600 to-violet-600',
    accentBg: 'bg-indigo-50 border-indigo-200 text-indigo-900',
    title_en: 'UCD, Wireframe & CRAP Principles',
    title_ar: 'التصميم المتمركز حول المستخدم ومبادئ CRAP',
    anchor_en: 'CLARITY — Persona → Wireframe → CRAP → Usability & Accessibility',
    anchor_ar: 'الوضوح — الشخصية ← المخطط الهيكلي ← CRAP ← قابلية الاستخدام وإمكانية الوصول',
    time_en: '12 min',
    time_ar: '12 دقيقة',
    chain_en: [
      '1. Persona (Who is the user?)',
      '2. Wireframe (Grayscale structure)',
      '3. CRAP (Contrast, Repetition, Alignment, Proximity)',
      '4. UCD (Usability + Accessibility)',
    ],
    chain_ar: [
      '1. الشخصية Persona (من المستخدم؟)',
      '2. المخطط الهيكلي Wireframe (بلا ألوان)',
      '3. مبادئ CRAP الأربعة',
      '4. أهداف UCD (قابلية الاستخدام + إمكانية الوصول)',
    ],
    keyFacts_en: [
      {
        label: 'Persona (Who?)',
        detail:
          'Research-based archetype of the target user (goals, device, pain points) defined BEFORE designing—avoids designing by developer taste.',
      },
      {
        label: 'Wireframe (Where?)',
        detail:
          'Black, white, and gray skeleton focusing on layout and priority before colors/fonts. Core regions: Header, Navigation, Main Content, Footer.',
      },
      {
        label: 'CRAP Principles',
        detail:
          'Contrast (highlight key elements), Repetition (consistent colors/fonts/buttons), Alignment (clean visual lines; Arabic RTL = Right, English LTR = Left), Proximity (group related items, separate unrelated ones).',
      },
      {
        label: 'Usability vs. Accessibility',
        detail:
          'Usability = easy & efficient task completion. Accessibility = usable by EVERYONE (elderly, low vision, disabilities) via high contrast, readable fonts, Alt Text, and screen-reader structure.',
      },
    ],
    keyFacts_ar: [
      {
        label: 'شخصية المستخدم Persona (من؟)',
        detail:
          'نموذج افتراضي قائم على البحث يحدد أهداف المستخدم وتحدياته قبل التصميم، لمنع التصميم حسب ذوق المبرمج الشخصي.',
      },
      {
        label: 'المخطط الهيكلي Wireframe (أين؟)',
        detail:
          'هيكل بالأبيض والأسود والرمادي يركز على الترتيب والأولوية قبل الألوان. مكوناته: Header (الرأس)، Navigation (القائمة)، Main Content (المحتوى)، Footer (التذييل).',
      },
      {
        label: 'مبادئ CRAP الأربعة',
        detail:
          'التباين (إبراز المهم)، التكرار (توحيد الألوان والخطوط والأزرار)، المحاذاة (خطوط بصرية منتظمة: العربية RTL لليمين والإنجليزية LTR لليسار)، التقارب (تجميع المرتبط وفصل غير المرتبط).',
      },
      {
        label: 'قابلية الاستخدام مقابل إمكانية الوصول',
        detail:
          'قابلية الاستخدام = سهولة إنجاز المهام. إمكانية الوصول = إتاحة الموقع للجميع (كبار السن، ضعاف البصر، ذوي الإعاقات) عبر التباين القوي، الخط الواضح، والنص البديل.',
      },
    ],
    questions: [
      {
        id: 'rev-42-1',
        tag_en: 'Spot the Violation',
        tag_ar: 'اكتشف الخطأ',
        q_en: 'On a form, each field label sits closer to the previous box than to its own input box. Which CRAP principle was broken?',
        q_ar: 'في نموذج تسجيل، يظهر عنوان الحقل أقرب إلى المربع السابق من مربعه الخاص. أي مبدأ من CRAP تم انتهاكه؟',
        a_en: 'Proximity (التقارب) — related labels and inputs must be grouped closely together.',
        a_ar: 'التقارب (Proximity) — يجب تقريب العناصر المرتبطة معاً وفصلها عن غيرها.',
      },
      {
        id: 'rev-42-2',
        tag_en: 'Dual Violation',
        tag_ar: 'مخالفة مزدوجة',
        q_en: 'Light-gray text on a white "Submit" button violates which two concepts?',
        q_ar: 'نص رمادي فاتح على خلفية بيضاء في زر «إرسال» ينتهك أي مفهومين معاً؟',
        a_en: 'Contrast (التباين) and Accessibility (إمكانية الوصول).',
        a_ar: 'التباين (Contrast) وإمكانية الوصول (Accessibility).',
      },
      {
        id: 'rev-42-3',
        tag_en: 'UCD Workflow',
        tag_ar: 'تكامل المراحل',
        q_en: 'Explain how Persona, Wireframe, and CRAP integrate into UCD.',
        q_ar: 'اشرح كيف يتكامل Persona و Wireframe و CRAP في التصميم المتمركز حول المستخدم (UCD).',
        a_en: 'Persona defines who the user is & needs → Wireframe organizes placement without color clutter → CRAP provides visual clarity & consistency for Usability and Accessibility.',
        a_ar: 'Persona تحدد من المستخدم واحتياجاته ← Wireframe يرتب الأولويات بلا تشتيت لوني ← CRAP يحقق الوضوح والتنظيم وسهولة الاستخدام للجميع.',
      },
    ],
  },
  {
    id: '4-3',
    badge: '4-3',
    color: 'from-emerald-600 to-teal-600',
    accentBg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    title_en: 'Analytics & Website Evaluation',
    title_ar: 'التحليل وتقييم المواقع',
    anchor_en: 'EVIDENCE — Quantitative ("What/Where") + Qualitative ("Why")',
    anchor_ar: 'الدليل — البيانات الكمية («ماذا/أين») + البيانات النوعية («لماذا»)',
    time_en: '12 min',
    time_ar: '12 دقيقة',
    chain_en: [
      'Quantitative: PV, Bounce Rate, CVR',
      'Tool-Definition & Page-Goal Caution',
      'Qualitative: Usability Testing & Interviews',
      'Heuristic Evaluation (3 UI Perspectives)',
    ],
    chain_ar: [
      'الكمية: PV، معدل الارتداد، CVR',
      'الحذر في تعريف الأداة وهدف الصفحة',
      'النوعية: اختبار قابلية الاستخدام والمقابلات',
      'التقييم الإرشادي (قواعد واجهة المستخدم الثلاث)',
    ],
    keyFacts_en: [
      {
        label: '3 Web Analytics Indicators (p. 90)',
        detail:
          'PV (Page View) = total page views (measures exposure/reach). Bounce Rate = % of visits leaving after 1st page (expectation match). CVR (Conversion Rate) = % of visits achieving a target action like purchase/sign-up (measures business results/profits).',
      },
      {
        label: 'Bounce Rate Exam Caution',
        detail:
          'High Bounce Rate is NOT always bad (e.g., on a Contact page, a user gets the phone number and leaves satisfied). Always check the analytics tool’s exact definition.',
      },
      {
        label: 'Qualitative Evaluation ("Why")',
        detail:
          'Usability Testing & Interviews watch/ask real users to uncover why they struggle. Heuristic Evaluation uses experts to check UI guidelines early and fast.',
      },
      {
        label: 'Why Combine Both?',
        detail:
          'Quantitative numbers show what is happening and where users drop off; qualitative feedback explains why—much more reliable than designer personal opinion.',
      },
    ],
    keyFacts_ar: [
      {
        label: 'مؤشرات التحليل الثلاثة (ص 90)',
        detail:
          'PV (مشاهدات الصفحة) = إجمالي مرات العرض (الانتشار). معدل الارتداد (Bounce Rate) = نسبة المغادرة بعد الصفحة الأولى فقط. معدل التحويل (CVR) = نسبة من حققوا الإجراء المستهدف كالشراء أو التسجيل (الأرباح والنتائج).',
      },
      {
        label: 'تنبيه مهم حول معدل الارتداد',
        detail:
          'الارتفاع ليس سلبياً دائماً (مثلاً في صفحة «اتصل بنا» يجد الزائر الرقم ويغادر راضياً). ويجب دائماً مراجعة تعريف أداة التحليل المستخدمة لأن الحساب يختلف بين الأدوات.',
      },
      {
        label: 'التقييم النوعي («لماذا»)',
        detail:
          'اختبار قابلية الاستخدام والمقابلات تراقب مستخدمين حقيقيين لمعرفة سبب التعثر. التقييم الإرشادي (Heuristic Evaluation) يفحص فيه خبراء الواجهة وفق قواعد إرشادية مبكراً وبسرعة.',
      },
      {
        label: 'لماذا ندمج الكمي والنوعي؟',
        detail:
          'الأرقام الكمية تكشف أين توجد الفجوة، والأساليب النوعية تفسر السبب؛ وهذا أدق من الاعتماد على الآراء الشخصية للمصمم.',
      },
    ],
    questions: [
      {
        id: 'rev-43-1',
        tag_en: 'Indicator Selection',
        tag_ar: 'اختيار المؤشر',
        q_en: 'Which web analytics indicator directly measures how much an e-commerce site contributes to business results and profits?',
        q_ar: 'أي مؤشر من تحليلات الويب يقيس مباشرةً مساهمة الموقع في النتائج والأرباح (إتمام الشراء أو التسجيل)؟',
        a_en: 'Conversion Rate (CVR — معدل التحويل).',
        a_ar: 'معدل التحويل (Conversion Rate — CVR).',
      },
      {
        id: 'rev-43-2',
        tag_en: 'Bounce Rate Context',
        tag_ar: 'تفسير معدل الارتداد',
        q_en: 'A site receives many visits, but most leave after viewing only the first page. Which metric flags this, and how do you find the reason?',
        q_ar: 'يستقبل موقع زيارات كثيرة لكن معظمها يغادر بعد الصفحة الأولى. ما المؤشر الذي يكشف ذلك، وكيف نعرف السبب؟',
        a_en: 'Bounce Rate flags the single-page exits; Usability Testing or user interviews uncover why.',
        a_ar: 'معدل الارتداد (Bounce Rate) يكشف المشكلة، واختبار قابلية الاستخدام أو المقابلات تكشف السبب.',
      },
      {
        id: 'rev-43-3',
        tag_en: 'Method ID',
        tag_ar: 'تحديد الأسلوب',
        q_en: 'Two UX experts inspect a UI against usability guidelines before launch. What is this method called?',
        q_ar: 'قام خبيرا تصميم بفحص الواجهة وفق قواعد سهولة الاستخدام قبل الإطلاق. ما اسم هذا الأسلوب؟',
        a_en: 'Heuristic Evaluation (التقييم الإرشادي).',
        a_ar: 'التقييم الإرشادي (Heuristic Evaluation).',
      },
    ],
  },
  {
    id: '4-4',
    badge: '4-4',
    color: 'from-amber-600 to-orange-600',
    accentBg: 'bg-amber-50 border-amber-200 text-amber-900',
    title_en: 'Continuous Improvement',
    title_ar: 'التحسين المستمر',
    anchor_en: 'ITERATE — Websites never end at launch (PDCA · Design Thinking · A/B)',
    anchor_ar: 'التكرار — الموقع لا ينتهي عند الإطلاق (PDCA · التفكير التصميمي · A/B)',
    time_en: '10 min',
    time_ar: '10 دقائق',
    chain_en: [
      'PDCA (Plan → Do → Check → Act)',
      'Design Thinking (5 Non-Linear Modes)',
      'A/B Testing (1 Element + Sufficient Data)',
      'Compare All 3 Frameworks',
    ],
    chain_ar: [
      'دورة PDCA (خطط ← نفذ ← تحقق ← تصرف)',
      'التفكير التصميمي (5 مراحل غير خطية)',
      'اختبار A/B (عنصر واحد + بيانات كافية)',
      'المقارنة بين الأدوات الثلاث',
    ],
    keyFacts_en: [
      {
        label: 'PDCA Cycle (4 Repeating Steps)',
        detail:
          'Plan (set goal/plan) → Do (implement) → Check (measure vs. goal) → Act (standardize if successful or adjust for next cycle). Never stops after 1 round!',
      },
      {
        label: 'Design Thinking (5 Non-Linear Modes)',
        detail:
          'Empathize → Define → Ideate → Prototype → Test. Non-linear: insights from Prototype or Test frequently loop back to Empathize, Define, or Ideate.',
      },
      {
        label: 'A/B Testing (2 Strict Rules)',
        detail:
          'Compares Version A vs. Version B using live user data. Rules: (1) Change ONLY ONE element at a time; (2) Wait for sufficient data before deciding.',
      },
    ],
    keyFacts_ar: [
      {
        label: 'دورة PDCA (4 خطوات متكررة)',
        detail:
          'Plan (خطط) ← Do (نفذ) ← Check (تحقق بالقياس) ← Act (تصرف بتوحيد النجاح أو التعديل لدورة جديدة). لا تكتمل أبداً بعد مرة واحدة!',
      },
      {
        label: 'التفكير التصميمي (5 مراحل غير خطية)',
        detail:
          'التعاطف (Empathize) ← التعريف (Define) ← توليد الأفكار (Ideate) ← النماذج الأولية (Prototype) ← الاختبار (Test). غير خطي: يمكن العودة من الاختبار لأي مرحلة سابقة.',
      },
      {
        label: 'اختبار A/B (شرطان صارمان)',
        detail:
          'يقارن نسختين A و B ببيانات حقيقية. الشرطان: (1) تغيير عنصر واحد فقط في المرة؛ (2) اتخاذ القرار فقط بعد جمع بيانات كافية.',
      },
    ],
    questions: [
      {
        id: 'rev-44-1',
        tag_en: 'True / False Traps',
        tag_ar: 'فخاخ الصح والخطأ',
        q_en: 'Check: (a) "PDCA completes after one execution." (b) "Design Thinking must move strictly in one direction." (c) "A/B testing changes one element at a time."',
        q_ar: 'صح أم خطأ: (أ) تكتمل PDCA بعد تنفيذ واحد. (ب) التفكير التصميمي يسير في اتجاه واحد دائماً. (ج) في اختبار A/B نغير عنصراً واحداً فقط.',
        a_en: '(a) False — PDCA repeats continuously. (b) False — Design Thinking is non-linear. (c) True.',
        a_ar: '(أ) خطأ — تتكرر باستمرار. (ب) خطأ — مسار غير خطي مرن. (ج) صح.',
      },
      {
        id: 'rev-44-2',
        tag_en: 'Experiment Flaw',
        tag_ar: 'خطأ منهجي',
        q_en: 'A designer changed button color, headline, and image in Variant B and stopped after 10 visitors. State 2 scientific errors.',
        q_ar: 'غيّر مصمم لون الزر والعنوان والصورة معاً في النسخة B وأوقف الاختبار بعد 10 زوار. ما الخطآن؟',
        a_en: '(1) Changed multiple elements at once (unclear what caused the effect); (2) Decided prematurely without sufficient sample data.',
        a_ar: '(1) تغيير أكثر من عنصر يمنع معرفة السبب الحقيقي؛ (2) التسرع قبل جمع بيانات كافية.',
      },
      {
        id: 'rev-44-3',
        tag_en: 'Applied PDCA + A/B',
        tag_ar: 'ربط 4-3 و 4-4',
        q_en: 'An online shop’s "Buy" button is rarely clicked. How do you improve it using PDCA and A/B testing?',
        q_ar: 'زر «الشراء» في متجر إلكتروني نادر النقر. كيف تحسّنه باستخدام PDCA واختبار A/B؟',
        a_en: 'Plan: lift Buy clicks/CVR → Do: run A/B test changing ONLY button color/contrast → Check: measure click rate & CVR after sufficient data → Act: adopt winner and iterate.',
        a_ar: 'Plan: رفع النقر/CVR ← Do: اختبار A/B بتغيير لون الزر فقط ← Check: قياس النقر و CVR بعد بيانات كافية ← Act: اعتماد الأفضل وتكرار الدورة.',
      },
    ],
  },
];

const EXAM_TRAPS = [
  {
    en: 'Newspaper vs. Website: Newspaper = offline & physically printed; Website = two-way & requires Internet.',
    ar: 'الصحيفة مقابل الموقع: الصحيفة مادية وتُقرأ بلا إنترنت؛ الموقع ثنائي الاتجاه ويتطلب إنترنت.',
  },
  {
    en: 'Wireframe Color Trap: Wireframes are intentionally grayscale (no final colors) so layout & priority come first.',
    ar: 'ألوان المخطط الهيكلي: يُرسم بالأبيض والأسود والرمادي عمداً للتركيز على البنية قبل الألوان.',
  },
  {
    en: 'Alignment Direction: Arabic interfaces align Right (RTL); English interfaces align Left (LTR).',
    ar: 'اتجاه المحاذاة: العربية تُحاذى لليمين (RTL) والإنجليزية لليسار (LTR).',
  },
  {
    en: 'Contrast + Accessibility: Low text contrast violates both CRAP (Contrast) and UCD (Accessibility).',
    ar: 'التباين وإمكانية الوصول: ضعف تباين النص يضر بكل من مبدأ التباين (CRAP) وإمكانية الوصول (UCD).',
  },
  {
    en: 'High Bounce Rate Trap: Not always bad — interpret by page goal AND check the analytics tool’s definition.',
    ar: 'فخ معدل الارتداد: ارتفاعه ليس سلبياً دائماً؛ فسّره حسب هدف الصفحة وتعريف أداة التحليل.',
  },
  {
    en: 'CVR vs. PV Trap: PV counts page exposures; CVR measures completion of target actions (purchase/sign-up).',
    ar: 'PV مقابل CVR: مؤشر PV يقيس مرات عرض الصفحة؛ بينما CVR يقيس تحقق الهدف الفعلي (الشراء/التسجيل).',
  },
  {
    en: 'Design Thinking Flow: Know the 5 names in order (Empathize → Define → Ideate → Prototype → Test), AND remember it is non-linear.',
    ar: 'التفكير التصميمي: احفظ المراحل الخمس بالترتيب وتذكّر أنه مسار مرن غير خطي.',
  },
  {
    en: 'A/B Testing Rules: Never change 2+ elements at once, and never decide before collecting sufficient data.',
    ar: 'اختبار A/B: لا تغيّر أكثر من عنصر واحد في المرة، ولا تحكم قبل جمع بيانات كافية.',
  },
];

export default function Chapter4MasterRevision() {
  const { lang } = React.useContext(AppContext);
  const navigate = useNavigate();
  const isAr = lang === 'ar';

  const [activeStage, setActiveStage] = useState<'ALL' | '4-1' | '4-2' | '4-3' | '4-4'>('ALL');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showTraps, setShowTraps] = useState(true);

  const visibleStages =
    activeStage === 'ALL'
      ? REVISION_STAGES
      : REVISION_STAGES.filter((s) => s.id === activeStage);

  const toggleReveal = (id: string) =>
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div dir={dir(lang)} className="min-h-screen bg-slate-50 text-slate-900 pb-20 print:bg-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 text-white border-b border-white/10 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/15 cursor-pointer"
            >
              <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              <span>{t('Back to Dashboard', 'العودة للرئيسية', lang)}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/15 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{t('Print Revision', 'طباعة الملخص', lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/chapter4-quiz')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-black shadow-md cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{t('Test Yourself (Unit 4 Quiz)', 'اختبر نفسك (كويز الوحدة)', lang)}</span>
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/20 border border-teal-300/30 text-teal-200 text-[11px] font-black mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{t('CHAPTER 4 • MASTER REVISION MAP', 'الوحدة الرابعة • خريطة المراجعة الشاملة', lang)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t(
              'Web & Media Design — Complete Linked Revision',
              'تصميم الويب والوسائط — المراجعة الشاملة المترابطة',
              lang
            )}
          </h1>
          <p className="text-teal-100/80 text-sm mt-1.5 max-w-3xl">
            {t(
              'Strictly aligned with the Ministry Textbook & Assessments: connect all 4 lessons in sequence, master every concept-to-question link, and dodge top exam traps.',
              'ملتزمة 100% بمحتوى كتاب الوزارة والتقييمات: اربط الدروس الأربعة في تسلسل واحد، راجع كل مفهوم مع سؤاله الامتحاني، وتجنب أشهر الفخاخ.',
              lang
            )}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Big Picture Lifecycle Flow */}
        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <GitBranch className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-black text-slate-900">
              {t('1. The Big-Picture Concept Map (4-Word Anchor)', '1. الخريطة الكاملة للوحدة (احفظها في 4 كلمات)', lang)}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                id: '4-1' as const,
                word_en: '1. REACH',
                word_ar: '1. الوصول',
                sub_en: 'Choose Media & Mix (TV, Radio, Newspaper, Website, SNS)',
                sub_ar: 'اختيار الوسيلة والمزيج (تلفزيون، راديو، صحيفة، موقع، SNS)',
                cls: 'border-sky-200 bg-sky-50/70 text-sky-900',
              },
              {
                id: '4-2' as const,
                word_en: '2. CLARITY',
                word_ar: '2. الوضوح',
                sub_en: 'Persona → Wireframe → CRAP → Usability & Accessibility',
                sub_ar: 'الشخصية ← المخطط الهيكلي ← CRAP ← قابلية وإمكانية الوصول',
                cls: 'border-indigo-200 bg-indigo-50/70 text-indigo-900',
              },
              {
                id: '4-3' as const,
                word_en: '3. EVIDENCE',
                word_ar: '3. الدليل',
                sub_en: 'Quantitative (PV, Bounce, CVR) + Qualitative (Usability, Heuristics)',
                sub_ar: 'الكمية (PV، الارتداد، CVR) + النوعية (قابلية الاستخدام، الإرشادي)',
                cls: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
              },
              {
                id: '4-4' as const,
                word_en: '4. ITERATE',
                word_ar: '4. التكرار',
                sub_en: 'PDCA Cycle + Design Thinking (Non-linear) + A/B Testing',
                sub_ar: 'PDCA + التفكير التصميمي (غير خطي) + اختبار A/B',
                cls: 'border-amber-200 bg-amber-50/70 text-amber-900',
              },
            ].map((node, i) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveStage(node.id)}
                className={`text-start rounded-2xl border p-4 transition-all hover:shadow-md cursor-pointer ${node.cls}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-black px-2 py-0.5 rounded-md bg-white/80 border border-black/10">
                    {node.id}
                  </span>
                  {i < 3 && (
                    <ArrowRight className={`w-4 h-4 opacity-50 ${isAr ? 'rotate-180' : ''}`} />
                  )}
                </div>
                <div className="font-black text-base mb-1">
                  {isAr ? node.word_ar : node.word_en}
                </div>
                <p className="text-xs opacity-85 leading-relaxed">
                  {isAr ? node.sub_ar : node.sub_en}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <RefreshCw className="w-4 h-4 text-teal-600 shrink-0" />
            <span>
              {t(
                'Loop Rule: 4-4 (Iterate) feeds improvements directly back into 4-2 (Design) and 4-1 (Media Mix) — a website never finishes at launch.',
                'قاعدة الحلقة المستمرة: نتائج الدرس 4-4 (التكرار) تعود لتحسين التصميم (4-2) ومزيج الوسائط (4-1) — فالموقع لا ينتهي عند الإطلاق.',
                lang
              )}
            </span>
          </div>
        </section>

        {/* Stage Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          {(['ALL', '4-1', '4-2', '4-3', '4-4'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setActiveStage(st)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeStage === st
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {st === 'ALL'
                ? t('Full Revision Sequence (All 4 Stages)', 'تسلسل المراجعة الكامل (المراحل الأربع)', lang)
                : `${t('Stage', 'المرحلة', lang)} ${st}`}
            </button>
          ))}
        </div>

        {/* Stages Content */}
        <div className="space-y-6">
          {visibleStages.map((stage) => (
            <motion.section
              key={stage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Stage Header */}
              <div className={`bg-gradient-to-r ${stage.color} text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3`}>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold opacity-90 mb-1">
                    <span className="px-2 py-0.5 rounded bg-white/20">{stage.badge}</span>
                    <span>•</span>
                    <span>{isAr ? stage.time_ar : stage.time_en}</span>
                  </div>
                  <h3 className="text-xl font-black">
                    {isAr ? stage.title_ar : stage.title_en}
                  </h3>
                  <p className="text-xs text-white/90 mt-0.5">
                    {isAr ? stage.anchor_ar : stage.anchor_en}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/lesson/${stage.id}`)}
                  className="px-3.5 py-2 rounded-xl bg-white text-slate-900 text-xs font-black hover:bg-slate-100 transition-colors cursor-pointer print:hidden"
                >
                  {t(`Open Lesson ${stage.id}`, `فتح شرح الدرس ${stage.id}`, lang)}
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Concept Chain */}
                <div className="flex flex-wrap items-center gap-2">
                  {(isAr ? stage.chain_ar : stage.chain_en).map((step, idx, arr) => (
                    <React.Fragment key={idx}>
                      <span className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${stage.accentBg}`}>
                        {step}
                      </span>
                      {idx < arr.length - 1 && (
                        <ArrowRight className={`w-4 h-4 text-slate-400 ${isAr ? 'rotate-180' : ''}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Key Facts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(isAr ? stage.keyFacts_ar : stage.keyFacts_en).map((fact, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-slate-50 border border-slate-200 p-4"
                    >
                      <div className="font-black text-sm text-slate-900 mb-1 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{fact.label}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">{fact.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Linked Exam Questions */}
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-sm font-black text-slate-900 mb-3">
                    <HelpCircle className="w-4 h-4 text-indigo-600" />
                    <span>{t('Linked Exam Questions (Click to Reveal)', 'الأسئلة الامتحانية المرتبطة (اضغط لإظهار الإجابة)', lang)}</span>
                  </div>
                  <div className="space-y-2.5">
                    {stage.questions.map((q) => {
                      const isOpen = !!revealed[q.id];
                      return (
                        <div
                          key={q.id}
                          className="rounded-2xl border border-slate-200 bg-white p-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-1 flex-1">
                              <span className="inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                                {isAr ? q.tag_ar : q.tag_en}
                              </span>
                              <p className="text-sm font-bold text-slate-900">
                                {isAr ? q.q_ar : q.q_en}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleReveal(q.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer print:hidden"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{isOpen ? t('Hide', 'إخفاء', lang) : t('Answer', 'الإجابة', lang)}</span>
                            </button>
                          </div>

                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-emerald-900 bg-emerald-50/70 rounded-xl p-3 flex items-start gap-2"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span className="font-semibold">{isAr ? q.a_ar : q.a_en}</span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Cross-Lesson Combined Scenario */}
        <section className="rounded-3xl bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-6 shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>{t('Cross-Lesson Synthesis (4-1 → 4-4)', 'سؤال الربط الشامل (4-1 ← 4-4)', lang)}</span>
          </div>
          <h3 className="text-lg font-black mb-2">
            {t(
              'Scenario: A school site gets visitors, but parents struggle on mobile and rarely click "Contact".',
              'سيناريو: موقع مدرسة يستقبل زواراً، لكن أولياء الأمور يعانون على الهاتف ونادراً ما ينقرون زر «تواصل».',
              lang
            )}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-xs">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-sky-300 mb-1">4-1 {t('Media', 'الوسائط', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Keep concise text + two-way inquiry form on the Website, announced via SNS.',
                  'نص موجز + نموذج استفسار ثنائي الاتجاه في الموقع، مع الإعلان عبر SNS.',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-indigo-300 mb-1">4-2 {t('Design', 'التصميم', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Mobile parent Persona + top-of-Main Wireframe + CRAP (Contrast on button, RTL Alignment).',
                  'شخصية ولي أمر على الهاتف + أولوية في المخطط الهيكلي + CRAP (تباين الزر ومحاذاة RTL).',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-emerald-300 mb-1">4-3 {t('Evaluate', 'التقييم', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Check Bounce Rate & CVR (what) + Usability Testing with 5 parents (why).',
                  'فحص معدل الارتداد و CVR (الكمي) + اختبار قابلية الاستخدام مع 5 أولياء أمور (لماذا).',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-amber-300 mb-1">4-4 {t('Improve', 'التحسين', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Run PDCA + A/B test changing ONLY button contrast/label and measure CVR after sufficient data.',
                  'تطبيق PDCA + اختبار A/B بتغيير لون/نص الزر فقط وقياس CVR بعد بيانات كافية.',
                  lang
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Top 8 Exam Traps */}
        <section className="rounded-3xl bg-white border border-rose-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTraps((p) => !p)}
            className="w-full px-6 py-4 bg-rose-50/70 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2 text-rose-900 font-black text-base">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>{t('Top 8 Ministry Exam Traps to Avoid', 'أشهر 8 فخاخ في امتحانات الوزارة', lang)}</span>
            </div>
            {showTraps ? (
              <ChevronUp className="w-5 h-5 text-rose-700" />
            ) : (
              <ChevronDown className="w-5 h-5 text-rose-700" />
            )}
          </button>
          {showTraps && (
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {EXAM_TRAPS.map((trap, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-rose-100 bg-rose-50/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                >
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{isAr ? trap.ar : trap.en}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

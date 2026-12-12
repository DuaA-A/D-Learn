// =============================================
// D-LEARN FULL COURSE CONTENT
// Egyptian Baccalaureate — Programming & Artificial Intelligence
// Grade 11 (2nd Year Secondary) — Semester 1
// Source: Ministry of Education & Technical Education — International Baccalaureate Collaboration
// =============================================

import { OFFICIAL_WRITTEN_L1_L2 } from './officialAssessments_Lesson1_2';
import { OFFICIAL_ASSESSMENTS_L3 } from './officialAssessments_Lesson3';
import { OFFICIAL_ASSESSMENTS_L4 } from './officialAssessments_Lesson4';
import { CHAPTER1_WORKSHOP_QUESTIONS } from './chapter1WorkshopQuestions';
import { OFFICIAL_ASSESSMENTS_UNIT2 } from './officialAssessments_Unit2';


export const COURSE_METADATA = {
  course_name_en: "Programming and Artificial Intelligence",
  course_name_ar: "البرمجة والذكاء الاصطناعي",
  grade_en: "Egyptian Baccalaureate — 2nd Year (Grade 11)",
  grade_ar: "البكالوريا المصرية — الصف الثاني الثانوي",
  semester_en: "First Semester",
  semester_ar: "الفصل الدراسي الأول",
  publisher_en: "Ministry of Education and Technical Education — International Baccalaureate® Collaboration",
  publisher_ar: "وزارة التربية والتعليم والتعليم الفني — بالتعاون مع البكالوريا الدولية",
  year: "2026",
};

export interface Lesson {
  id: string;
  unit: number;
  lesson_number: string;
  title_en: string;
  title_ar: string;
  learning_objectives_en: string[];
  learning_objectives_ar: string[];
  key_terms: { term_en: string; term_ar: string; def_en: string; def_ar: string }[];
  sections: {
    heading_en: string;
    heading_ar: string;
    content_en: string;
    content_ar: string;
    key_points?: string[];
    examples?: string[];
  }[];
  pause_and_think: {
    q_en: string;
    q_ar: string;
    a_en?: string;
    a_ar?: string;
    remember_en?: string;
    remember_ar?: string;
    be_careful_en?: string;
    be_careful_ar?: string;
  }[];
  exam_style_questions: { q_en: string; q_ar: string; type: "MCQ" | "WRITTEN" }[];
}

export const LESSONS: Lesson[] = [
  // ==================== UNIT 1 ====================
  {
    id: "1-1",
    unit: 1,
    lesson_number: "1-1",
    title_en: "Development of Information Technology and Social Transformation",
    title_ar: "تطور تكنولوجيا المعلومات والتحول الاجتماعي",
    learning_objectives_en: [
      "Explain the major stages in the development of information technology and their impact on society.",
      "Give examples of social changes and emerging technologies brought about by information technology, and explain their characteristics.",
    ],
    learning_objectives_ar: [
      "شرح المراحل الرئيسية في تطور تكنولوجيا المعلومات وأثرها على المجتمع.",
      "إعطاء أمثلة على التحولات الاجتماعية والتقنيات الناشئة التي أحدثتها تكنولوجيا المعلومات وشرح خصائصها.",
    ],
    key_terms: [
      {
        term_en: "Moore's Law",
        term_ar: "قانون مور",
        def_en: "The empirical observation that the number of transistors on an integrated circuit doubles approximately every two years.",
        def_ar: "الملاحظة التجريبية القائلة بأن عدد الترانزستورات في الدائرة المتكاملة يتضاعف تقريبًا كل عامين.",
      },
      {
        term_en: "SNS (Social Networking Service)",
        term_ar: "شبكات التواصل الاجتماعي",
        def_en: "Services that allow users to connect with each other and post and share information. They are highly effective at spreading information rapidly.",
        def_ar: "خدمات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته بسرعة. فعالة جداً في نشر المعلومات بسرعة.",
      },
      {
        term_en: "E-commerce (EC)",
        term_ar: "التجارة الإلكترونية",
        def_en: "Buying and selling goods and services through the Internet. e.g., Amazon, eBay.",
        def_ar: "شراء وبيع السلع والخدمات عبر الإنترنت. مثل: Amazon وeBay.",
      },
      {
        term_en: "Remote Work",
        term_ar: "العمل عن بُعد",
        def_en: "A working style in which work is performed from home or other remote locations using the Internet.",
        def_ar: "أسلوب عمل يؤدي فيه الشخص مهامه من المنزل أو من موقع آخر بعيد باستخدام الإنترنت.",
      },
      {
        term_en: "Online Learning",
        term_ar: "التعلم عبر الإنترنت",
        def_en: "A learning style in which classes and study materials are delivered using the Internet.",
        def_ar: "أسلوب تعليمي تُقدم فيه الدروس والمواد الدراسية عبر الإنترنت.",
      },
      {
        term_en: "Cashless Payment",
        term_ar: "الدفع غير النقدي",
        def_en: "A system for making payments using electronic money, QR codes, etc., without using cash. e.g., credit cards, debit cards, mobile payment apps.",
        def_ar: "نظام لإجراء المدفوعات باستخدام النقود الإلكترونية أو رموز QR وغيرها دون استخدام النقد. مثل: بطاقات الائتمان، تطبيقات الدفع عبر الهاتف.",
      },
      {
        term_en: "Edge Computing",
        term_ar: "الحوسبة الطرفية",
        def_en: "Processing data on the device itself, instantly, instead of sending it to the cloud.",
        def_ar: "معالجة البيانات على الجهاز نفسه فورًا، بدلاً من إرسالها إلى السحابة.",
      },
      {
        term_en: "Cloud Computing",
        term_ar: "الحوسبة السحابية",
        def_en: "IT delivered as a service over the Internet, enabling large-scale data analysis and AI.",
        def_ar: "تكنولوجيا المعلومات المُقدَّمة كخدمة عبر الإنترنت، مما يُتيح تحليل البيانات الضخمة والذكاء الاصطناعي.",
      },
    ],
    sections: [
      {
        heading_en: "1. The History of Information Technology (IT)",
        heading_ar: "1. تاريخ تكنولوجيا المعلومات",
        content_en: `Information technology has developed through a series of stages — from the first computers to cloud computing — and at each stage it has changed the way people communicate, work, learn, and pay.

On an ordinary day, a student in Egypt checks messages on an SNS app, pays for breakfast with a cashless app, joins a lesson through online learning, and orders a book from an e-commerce shop. Twenty years ago, most of this was not possible.

**The Major Stages of IT Development:**

| Time Period | Major Technologies & Events | Impact on Society |
|---|---|---|
| 1940s–60s | Birth of the computer (ENIAC, vacuum tubes) | Mainly used for military and scientific computation |
| 1970s–80s | Spread of personal computers (PCs) | Beginning of personal computer use |
| 1990s | Commercialization of the Internet; the Web | Globalization of information; spread of email |
| 2000s | Rise of smartphones (iPhone, etc.) | Explosive spread of mobile Internet |
| 2010s onward | Spread of cloud computing | Large-scale data analysis and AI; "IT as a service" becomes widespread |

**Key Fact:** At each stage, information technology introduced a new technology or service and also changed how society communicates, works, and does business.`,
        content_ar: `تطورت تكنولوجيا المعلومات عبر سلسلة من المراحل، من أولى الحاسبات حتى الحوسبة السحابية، وفي كل مرحلة غيّرت طريقة تواصل الناس وعملهم وتعلمهم ودفعهم.

في يوم عادي، يتحقق طالب في مصر من رسائله عبر تطبيق شبكة التواصل الاجتماعي، ويدفع ثمن إفطاره بتطبيق دفع غير نقدي، ويشارك في درس عبر الإنترنت، ويطلب كتابًا من متجر إلكتروني. قبل عشرين عامًا، لم يكن معظم هذا ممكنًا.

**المراحل الرئيسية لتطور تكنولوجيا المعلومات:**

| الفترة الزمنية | التقنيات والأحداث الرئيسية | الأثر على المجتمع |
|---|---|---|
| الأربعينيات–الستينيات | ظهور الحاسوب (ENIAC، الصمامات المفرغة) | استُخدم أساسًا في الحسابات العسكرية والعلمية |
| السبعينيات–الثمانينيات | انتشار الحواسيب الشخصية (PCs) | بداية الاستخدام الشخصي للحاسوب |
| التسعينيات | تجاري الإنترنت؛ الويب | عولمة المعلومات؛ انتشار البريد الإلكتروني |
| الألفينيات | صعود الهواتف الذكية (iPhone وغيره) | الانتشار الهائل للإنترنت المحمول |
| من العقد الثاني من الألفية | انتشار الحوسبة السحابية | تحليل البيانات الضخمة والذكاء الاصطناعي؛ "تكنولوجيا المعلومات كخدمة" |

**حقيقة مهمة:** في كل مرحلة، قدّمت تكنولوجيا المعلومات تقنية أو خدمة جديدة، كما غيّرت أسلوب تواصل المجتمع وعمله وأعماله.`,
      },
      {
        heading_en: "2. Moore's Law",
        heading_ar: "2. قانون مور",
        content_en: `Moore's Law is the empirical observation that "the number of transistors on an integrated circuit doubles approximately every two years." This remained largely accurate for many years, and computing power increased dramatically.

However, in recent years, miniaturization of transistors has been approaching a physical limit. If circuits are made any smaller, problems arise such as:
- **The quantum tunneling effect:** electrons slip through barriers
- **Leakage current:** current escapes unintentionally

These problems make it difficult to achieve both higher performance and lower power consumption at the same time. In response, new directions for performance improvement are being pursued:
- **Parallel processing** using multiple processor cores
- **Quantum computers** based on the principles of quantum mechanics`,
        content_ar: `قانون مور هو الملاحظة التجريبية القائلة بأن "عدد الترانزستورات في الدائرة المتكاملة يتضاعف تقريبًا كل عامين". ظلّ هذا القانون دقيقًا إلى حدٍّ بعيد لسنوات طويلة، مما أدى إلى زيادة هائلة في قدرة الحوسبة.

غير أن تصغير الترانزستورات في السنوات الأخيرة بات يقترب من حدٍّ فيزيائي. إذا صُغِّرت الدوائر أكثر، تظهر مشكلات مثل:
- **تأثير النفق الكمومي:** تتسلل الإلكترونات عبر الحواجز
- **تيار التسرب:** يتسرب التيار بشكل غير مقصود

تُصعّب هذه المشكلات تحقيق أداء أعلى واستهلاك طاقة أقل في آنٍ واحد. لذلك يُجرى البحث في اتجاهات جديدة لتحسين الأداء:
- **المعالجة المتوازية** باستخدام نوى معالج متعددة
- **الحواسيب الكمومية** المستندة إلى مبادئ ميكانيكا الكم`,
      },
      {
        heading_en: "3. Social Changes Resulting from Information Technology",
        heading_ar: "3. التحولات الاجتماعية الناتجة عن تكنولوجيا المعلومات",
        content_en: `Five major social changes have been driven by information technology:

**1. SNS (Social Networking Service)**
Services that allow users to connect with each other and post and share information. They are highly effective at spreading information rapidly. Examples: Facebook, Twitter/X, Instagram, TikTok.

**2. E-commerce (EC)**
Buying and selling goods and services through the Internet.
Examples: Online shops such as Amazon and eBay.

**3. Remote Work**
A working style in which work is performed from home or other remote locations using the Internet. Also called telecommuting.

**4. Online Learning**
A learning style in which classes and study materials are delivered using the Internet. Examples: Coursera, Khan Academy, this very platform!

**5. Cashless Payment**
A system for making payments using electronic money, QR codes, etc., without using cash. Examples: credit cards, debit cards, mobile payment apps like Apple Pay.`,
        content_ar: `خمسة تحولات اجتماعية رئيسية أحدثتها تكنولوجيا المعلومات:

**1. شبكات التواصل الاجتماعي (SNS)**
خدمات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته. فعالة جداً في نشر المعلومات بسرعة. أمثلة: فيسبوك، تويتر/X، إنستغرام، تيك توك.

**2. التجارة الإلكترونية (EC)**
شراء وبيع السلع والخدمات عبر الإنترنت.
أمثلة: المتاجر الإلكترونية مثل Amazon وeBay.

**3. العمل عن بُعد**
أسلوب عمل يؤدي فيه الشخص مهامه من المنزل أو من موقع آخر بعيد باستخدام الإنترنت. يُعرف أيضًا بالعمل عن بُعد.

**4. التعلم عبر الإنترنت**
أسلوب تعليمي تُقدَّم فيه الدروس والمواد الدراسية عبر الإنترنت. أمثلة: Coursera، Khan Academy، هذه المنصة بالذات!

**5. الدفع غير النقدي**
نظام لإجراء المدفوعات باستخدام النقود الإلكترونية أو رموز QR وغيرها دون استخدام النقد. أمثلة: بطاقات الائتمان والخصم، تطبيقات الدفع عبر الهاتف مثل Apple Pay.`,
      },
      {
        heading_en: "4. Notable Emerging Technologies",
        heading_ar: "4. التقنيات الناشئة البارزة",
        content_en: `Three emerging technologies are reshaping our world:

**1. Autonomous Driving**
A technology that uses AI to drive a vehicle without human operation. It uses cameras and sensors to recognize the surroundings, makes driving decisions, and controls the vehicle.

**Why Edge Computing matters here:** Because a delay of even 0.1 seconds can lead to an accident, edge computing (processing performed instantly on the vehicle itself rather than sending data to the cloud) is used. This ensures zero-latency decision making.

**2. AR / VR**
- **AR (Augmented Reality):** A technology that overlays digital information on real-world images. Example: apps that show furniture in your room before you buy it, or navigation arrows overlaid on the road.
- **VR (Virtual Reality):** A technology that allows users to immerse themselves in a virtual space generated by a computer. Used in gaming, training simulations, virtual tours.

**Key Difference:** AR adds digital layers to the real world; VR replaces it with a virtual one entirely.

**3. Quantum Computing**
A technology expected to dramatically speed up computations that are difficult or impossible for traditional computers, by using the principles of quantum mechanics.

- **Classical bit:** holds one definite state — either 0 or 1 at any given time.
- **Qubit (quantum bit):** uses the principle of superposition — can be a mixture of 0 and 1 at the same time.

This gives quantum computers the potential to process vast amounts of information simultaneously, solving problems that would take ordinary computers thousands of years.`,
        content_ar: `ثلاث تقنيات ناشئة تُعيد تشكيل عالمنا:

**1. القيادة الذاتية**
تقنية تستخدم الذكاء الاصطناعي لقيادة المركبة دون تدخل بشري. تستخدم الكاميرات والمستشعرات لإدراك المحيط واتخاذ قرارات القيادة والتحكم في المركبة.

**لماذا تُهم الحوسبة الطرفية هنا:** لأن تأخيرًا قدره 0.1 ثانية قد يؤدي إلى حادث، تُستخدم الحوسبة الطرفية (المعالجة الفورية على المركبة نفسها بدلاً من إرسال البيانات إلى السحابة). يضمن ذلك اتخاذ القرار دون زمن استجابة.

**2. الواقع المعزز / الافتراضي**
- **الواقع المعزز (AR):** تقنية تضيف معلومات رقمية فوق صور العالم الحقيقي. مثال: تطبيقات تعرض الأثاث في غرفتك قبل شرائه، أو أسهم الملاحة المتراكبة على الطريق.
- **الواقع الافتراضي (VR):** تقنية تُغمر المستخدم في فضاء افتراضي تولّده الحاسوب بالكامل. يُستخدم في الألعاب ومحاكاة التدريب والجولات الافتراضية.

**الفرق الرئيسي:** الواقع المعزز يُضيف طبقات رقمية على العالم الحقيقي؛ الواقع الافتراضي يستبدله بعالم افتراضي كامل.

**3. الحوسبة الكمومية**
تقنية يُتوقع أن تُسرّع بشكل هائل الحسابات الصعبة أو المستحيلة للحواسيب التقليدية، وذلك باستخدام مبادئ ميكانيكا الكم.

- **البت الكلاسيكي:** يحمل حالة محددة واحدة: إما 0 أو 1 في أي وقت.
- **الكيوبت (البت الكمومي):** يستخدم مبدأ التراكب الكمي، أي يمكن أن يكون مزيجًا من 0 و1 في الوقت ذاته.

يُتيح ذلك للحواسيب الكمومية معالجة كميات هائلة من المعلومات في آنٍ واحد، وحل مسائل يستغرق حلّها بالحواسيب العادية آلاف السنين.`,
      },
      {
        heading_en: "5. Lesson Summary & Key Takeaways",
        heading_ar: "5. ملخص الدرس والنقاط الأساسية",
        content_en: `**Information technology developed in stages — computers, the Internet, smartphones, and cloud computing. At each stage it introduced a new technology or service and also changed how society communicates, works, learns, and pays.**

The lesson question asked how information technology developed and how each stage changed society. Information technology advanced through a series of stages rather than in a single step, and each stage changed much more than the technology itself. 

As computing spread, information became global and then mobile, many everyday activities moved online, and information technology grew into a service that supports large-scale data analysis and AI. Each stage also brought social changes in how people communicate, work, learn, and make payments. 

Overall, the development of information technology is not only about faster machines; at every stage it has reshaped daily life, industry, and the way society handles information.`,
        content_ar: `**تطورت تكنولوجيا المعلومات عبر مراحل: الحواسيب، ثم الإنترنت، ثم الهواتف الذكية، ثم الحوسبة السحابية. في كل مرحلة، قدّمت تقنية أو خدمة جديدة، وغيّرت أسلوب تواصل المجتمع وعمله وتعلمه ودفعه.**

يتساءل الدرس كيف تطورت تكنولوجيا المعلومات وكيف غيّرت كل مرحلة المجتمع. تقدمت تكنولوجيا المعلومات عبر سلسلة من المراحل وليس في خطوة واحدة، وكل مرحلة غيّرت أكثر بكثير من التكنولوجيا ذاتها.

مع انتشار الحوسبة، أصبحت المعلومات عالمية ثم متنقلة، وانتقلت كثير من الأنشطة اليومية إلى الإنترنت، وتحولت تكنولوجيا المعلومات إلى خدمة تدعم تحليل البيانات الضخمة والذكاء الاصطناعي. جلبت كل مرحلة أيضًا تحولات اجتماعية في طريقة تواصل الناس وعملهم وتعلمهم ودفعهم.

إجمالاً، تطور تكنولوجيا المعلومات لا يتعلق فقط بآلات أسرع؛ بل في كل مرحلة أعاد تشكيل الحياة اليومية والصناعة وأسلوب تعامل المجتمع مع المعلومات.`,
      },
    ],
    pause_and_think: [
      {
        q_en: "Of the five social changes (SNS, e-commerce, remote work, online learning, cashless payment), which would be hardest to give up — and why?",
        q_ar: "من التغيرات الاجتماعية الخمسة (شبكات التواصل، التجارة الإلكترونية، العمل عن بُعد، التعلم الإلكتروني، الدفع غير النقدي)، أيّها سيكون الأصعب التخلي عنه ولماذا؟",
        remember_en: "Remember: IT evolution does not just make computers faster; each technological phase reshaped society across 5 key areas (SNS, EC, Telework, Online Learning, Cashless).",
        remember_ar: "تذكّر: تطور تكنولوجيا المعلومات لم يقتصر على تسريع الحواسيب؛ بل أحدث في كل مرحلة 5 تحولات مجتمعية كبرى (شبكات التواصل، التجارة الإلكترونية، العمل عن بُعد، التعلم الإلكتروني، الدفع غير النقدي).",
        be_careful_en: "Be careful: Always connect each technology stage (Computers → Internet → Smartphones → Cloud) with its matching social transformation.",
        be_careful_ar: "انتبه: في الامتحان اربط دائماً كل مرحلة تقنية (الحواسيب ← الإنترنت ← الهواتف الذكية ← السحابة) بالتحول المجتمعي المقابل لها.",
        a_en: "Cashless payment and e-commerce are critical because daily commerce and financial supply chains depend on instant digital transactions without physical cash.",
        a_ar: "الدفع غير النقدي والتجارة الإلكترونية هما الأكثر تأثيراً في الاقتصاد المعاصر، حيث تعتمد عليهما المعاملات المالية والتجارية اليومية بدون تداول للنقد الورقي.",
      },
      {
        q_en: "In autonomous driving, why is it necessary to process data instantly on the vehicle side using edge computing, rather than sending the data to the cloud for judgment?",
        q_ar: "في القيادة الذاتية، لماذا من الضروري معالجة البيانات فورًا على جانب المركبة باستخدام الحوسبة الطرفية، بدلاً من إرسالها إلى السحابة لاتخاذ القرار؟",
        remember_en: "Remember: Edge computing performs processing locally right on the device to achieve near-zero latency, which is life-critical for autonomous vehicles.",
        remember_ar: "تذكّر: الحوسبة الطرفية (Edge Computing) تعالج البيانات فورياً على المركبة بدون أي تأخير زمني، وهو أمر حاسم للسلامة واتخاذ القرار اللحظي.",
        be_careful_en: "Be careful: Sending data to the cloud introduces network transmission latency; even a 0.1-second delay can result in a fatal collision.",
        be_careful_ar: "انتبه: إرسال بيانات القيادة إلى السحابة يستغرق وقتاً للنقل (زمن استجابة)؛ وأي تأخير قدره 0.1 ثانية قد يؤدي لحادث سير مميت.",
        a_en: "Because cloud transmission introduces latency. A fraction of a second delay can cause an accident. Edge computing guarantees zero-latency, instantaneous real-time braking and steering decisions.",
        a_ar: "لأن إرسال البيانات إلى السحابة يستغرق وقتاً للنقل (زمن استجابة)، وأي تأخير بمقدار 0.1 ثانية قد يؤدي لحادث سير. الحوسبة الطرفية تضمن اتخاذ قرارات الكبح والتوجيه لحظياً دون أي تأخير.",
      },
      {
        q_en: "Cashless payment is spreading in many countries. If a fully cashless society were realized, choose one advantage and one possible concern, and briefly explain the reason for each.",
        q_ar: "ينتشر الدفع غير النقدي في كثير من البلدان. إذا تحقق مجتمع خالٍ تمامًا من النقد، اختر ميزة واحدة وقلقًا محتملاً واحدًا، واشرح بإيجاز سبب كل منهما.",
        remember_en: "Remember: Cashless payments maximize transaction speed, accounting accuracy, and reduce robbery, but depend entirely on network infrastructure.",
        remember_ar: "تذكّر: الدفع غير النقدي يوفر سرعة وأمان المعاملات ويحد من السرقات، لكنه يفرض اعتماداً كاملاً على استقرار شبكات الاتصال والكهرباء.",
        be_careful_en: "Be careful: Distinguish between financial efficiency benefits (traceability, speed) and vulnerability risks (blackouts, digital exclusion).",
        be_careful_ar: "انتبه: فرّق بين المزايا التشغيلية (سرعة، تتبع السجلات) والسلبيات المحتملة (الفجوة الرقمية، انقطاع الكهرباء والإنترنت).",
        a_en: "Advantage: Speed and security against physical cash theft. Concern: Service disruption during telecommunication failures or electrical blackouts, halting basic purchases.",
        a_ar: "الميزة: السرعة وتقليل مخاطر سرقة الأموال الورقية. القلق: توقف عمليات الشراء بالكامل في حال حدوث عطل في شبكة الاتصالات أو انقطاع التيار الكهربائي.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Analyze how the spread of cloud computing (from the 2010s onward) has changed the way information technology is used. In your answer, refer to: large-scale data analysis, AI, and 'IT as a service'.",
        q_ar: "حلّل كيف غيّر انتشار الحوسبة السحابية (من العقد الثاني من الألفية فصاعدًا) طريقة استخدام تكنولوجيا المعلومات. في إجابتك، أشر إلى: تحليل البيانات الضخمة، والذكاء الاصطناعي، و'تكنولوجيا المعلومات كخدمة'.",
        type: "WRITTEN",
      },
    ],
  },
  {
    id: "1-2",
    unit: 1,
    lesson_number: "1-2",
    title_en: "How AI Works",
    title_ar: "كيف يعمل الذكاء الاصطناعي",
    learning_objectives_en: [
      "Explain what AI is.",
      "Explain how generative AI is positioned within AI technologies.",
      "Describe the components of a neural network and how it learns from data.",
      "Identify real-world examples of machine learning and deep learning.",
    ],
    learning_objectives_ar: [
      "شرح مفهوم الذكاء الاصطناعي.",
      "شرح كيفية توضع الذكاء الاصطناعي التوليدي ضمن تقنيات الذكاء الاصطناعي.",
      "وصف مكونات الشبكة العصبية وكيفية تعلمها من البيانات.",
      "تحديد أمثلة واقعية على تعلم الآلة والتعلم العميق.",
    ],
    key_terms: [
      {
        term_en: "AI (Artificial Intelligence)",
        term_ar: "الذكاء الاصطناعي",
        def_en: "A general term for technologies that reproduce or perform intelligent human behavior (learning, reasoning, judgment, etc.) on a computer. Examples: speech recognition, image recognition, translation.",
        def_ar: "مصطلح عام لتقنيات تُحاكي أو تؤدي السلوك البشري الذكي (التعلم، الاستدلال، الحكم، إلخ) على حاسوب. أمثلة: التعرف على الكلام، التعرف على الصور، الترجمة.",
      },
      {
        term_en: "Machine Learning",
        term_ar: "تعلم الآلة",
        def_en: "One of the learning technologies that makes AI work. It learns patterns from data to make predictions and judgments. Examples: spam filters, product recommendations.",
        def_ar: "إحدى تقنيات التعلم التي تجعل الذكاء الاصطناعي يعمل. يتعلم الأنماط من البيانات لإجراء تنبؤات وأحكام. أمثلة: مرشحات الرسائل المزعجة، توصيات المنتجات.",
      },
      {
        term_en: "Deep Learning",
        term_ar: "التعلم العميق",
        def_en: "An advanced technology within machine learning that uses neural networks. It learns complex patterns using large-scale data. Examples: image analysis for autonomous driving, speech synthesis.",
        def_ar: "تقنية متقدمة ضمن تعلم الآلة تستخدم الشبكات العصبية. تتعلم أنماطًا معقدة باستخدام بيانات ضخمة. أمثلة: تحليل الصور للقيادة الذاتية، التوليف الصوتي.",
      },
      {
        term_en: "Neural Network",
        term_ar: "الشبكة العصبية الاصطناعية",
        def_en: "A system modeled after the workings of the nerve cells (neurons) of the human brain. By connecting many components, it learns from data and becomes capable of making complex judgments. It is the core technology supporting recent advances in AI.",
        def_ar: "نظام مستوحى من طريقة عمل الخلايا العصبية (النيورونات) في الدماغ البشري. من خلال ربط مكونات كثيرة، يتعلم من البيانات ويصبح قادرًا على إصدار أحكام معقدة. وهو التقنية الأساسية لدعم التقدم الأخير في الذكاء الاصطناعي.",
      },
      {
        term_en: "Generative AI (GenAI)",
        term_ar: "الذكاء الاصطناعي التوليدي",
        def_en: "AI technology that uses deep learning to generate new data (text, images, audio, programs, etc.). Examples: ChatGPT, image generation AIs.",
        def_ar: "تقنية ذكاء اصطناعي تستخدم التعلم العميق لتوليد بيانات جديدة (نصوص، صور، صوت، برامج، إلخ). أمثلة: ChatGPT، أدوات توليد الصور.",
      },
      {
        term_en: "Hallucination (in GenAI)",
        term_ar: "الهلوسة (في الذكاء الاصطناعي التوليدي)",
        def_en: "When a generative AI system produces text or content that appears plausible and reasonable but is factually incorrect. Always verify AI outputs with trusted sources.",
        def_ar: "عندما ينتج نظام ذكاء اصطناعي توليدي نصًا أو محتوى يبدو معقولاً ومنطقيًا لكنه غير صحيح واقعيًا. يجب دائمًا التحقق من مخرجات الذكاء الاصطناعي بمصادر موثوقة.",
      },
    ],
    sections: [
      {
        heading_en: "1. What is Artificial Intelligence (AI)?",
        heading_ar: "1. ما هو الذكاء الاصطناعي؟",
        content_en: `When you use a phone, AI is often at work:
- A **spam filter** sorts your email
- A **store recommends products** you might buy
- A **translation app** changes one language into another
- **ChatGPT** generates text from a prompt

These are all examples of AI, but they are not all the same kind.

**Definition:** AI is a general term for technologies that reproduce or perform intelligent human behavior (learning, reasoning, judgment, etc.) on a computer.

**Examples of AI applications:**
- Speech recognition (voice assistants like Siri, Google Assistant)
- Image recognition (facial recognition, medical imaging)
- Machine translation (Google Translate)
- Game playing (chess engines, AlphaGo)

**Important note:** Today's AI is "narrow" — expert at one specific task only. A spam filter cannot drive a car. An image recognition system cannot write poetry. Current AI systems do not have general human-level intelligence.`,
        content_ar: `عندما تستخدم هاتفك، غالبًا ما يكون الذكاء الاصطناعي يعمل:
- **مرشح الرسائل المزعجة** يصنّف بريدك الإلكتروني
- **المتجر يوصي بمنتجات** قد تهمك
- **تطبيق الترجمة** يحوّل لغة إلى أخرى
- **ChatGPT** يُنشئ نصًا من طلب

كلها أمثلة على الذكاء الاصطناعي، لكنها ليست من النوع ذاته.

**التعريف:** الذكاء الاصطناعي مصطلح عام للتقنيات التي تُحاكي أو تؤدي السلوك البشري الذكي (التعلم والاستدلال والحكم وما إلى ذلك) على حاسوب.

**أمثلة على تطبيقات الذكاء الاصطناعي:**
- التعرف على الكلام (المساعدون الصوتيون مثل Siri وGoogle Assistant)
- التعرف على الصور (التعرف على الوجوه، التصوير الطبي)
- الترجمة الآلية (Google Translate)
- لعب الألعاب (محركات الشطرنج، AlphaGo)

**ملاحظة مهمة:** الذكاء الاصطناعي اليوم "ضيق النطاق" — خبير في مهمة محددة واحدة فقط. لا يستطيع مرشح الرسائل المزعجة قيادة سيارة. لا يستطيع نظام التعرف على الصور كتابة الشعر. لا تمتلك أنظمة الذكاء الاصطناعي الحالية ذكاءً عامًا بمستوى بشري.`,
      },
      {
        heading_en: "2. The Relationship between AI, Machine Learning, Deep Learning, and Generative AI",
        heading_ar: "2. العلاقة بين الذكاء الاصطناعي وتعلم الآلة والتعلم العميق والذكاء الاصطناعي التوليدي",
        content_en: `Within AI technologies, there is a hierarchy of increasingly specialized technologies:

**AI ⊃ Machine Learning ⊃ Deep Learning ⊃ Generative AI**

(Read: "AI contains Machine Learning, which contains Deep Learning, which contains Generative AI")

**1. Machine Learning**
- One of the learning technologies that makes AI work
- It learns patterns from data to make predictions and judgments
- **Key difference from traditional programming:** Instead of writing explicit rules for every situation, machine learning models are trained on data and learn the rules themselves
- Examples: spam filters, product recommendations, fraud detection

**2. Deep Learning**
- An advanced technology within machine learning
- Uses **neural networks** — systems modeled after the human brain
- Learns complex patterns using **large-scale data**
- Examples: image analysis for autonomous driving, speech recognition, language translation

**3. Neural Networks (How Deep Learning Works)**
A neural network is composed of:
- **Input layer:** receives raw data (e.g., pixel values of an image)
- **Hidden layers:** multiple layers of interconnected units (neurons) that learn patterns. The "weights" of these connections change during training
- **Output layer:** produces the result (e.g., "cat" or "not cat")

The network learns by adjusting these weights through a process called training, using many examples of labeled data.

**4. Generative AI**
- Uses deep learning to generate NEW data — not just classify or predict
- Can generate: text, images, audio, video, program code
- Examples: ChatGPT (text), DALL-E/Midjourney (images), Suno (music)
- **Risk — Hallucination:** GenAI systems can produce text that appears plausible but is factually incorrect. Always verify outputs with trusted sources.`,
        content_ar: `ضمن تقنيات الذكاء الاصطناعي، توجد هرمية من التقنيات المتخصصة المتزايدة:

**الذكاء الاصطناعي ⊃ تعلم الآلة ⊃ التعلم العميق ⊃ الذكاء الاصطناعي التوليدي**

(يُقرأ: "يحتوي الذكاء الاصطناعي على تعلم الآلة، الذي يحتوي على التعلم العميق، الذي يحتوي على الذكاء الاصطناعي التوليدي")

**1. تعلم الآلة**
- إحدى تقنيات التعلم التي تجعل الذكاء الاصطناعي يعمل
- يتعلم الأنماط من البيانات لإجراء تنبؤات وأحكام
- **الفرق الرئيسي عن البرمجة التقليدية:** بدلاً من كتابة قواعد صريحة لكل موقف، تتدرب نماذج تعلم الآلة على البيانات وتتعلم القواعد بنفسها
- أمثلة: مرشحات الرسائل المزعجة، توصيات المنتجات، اكتشاف الاحتيال

**2. التعلم العميق**
- تقنية متقدمة ضمن تعلم الآلة
- يستخدم **الشبكات العصبية** — أنظمة مستوحاة من الدماغ البشري
- يتعلم أنماطًا معقدة باستخدام **بيانات ضخمة**
- أمثلة: تحليل الصور للقيادة الذاتية، التعرف على الكلام، الترجمة اللغوية

**3. الشبكات العصبية (كيف يعمل التعلم العميق)**
تتكون الشبكة العصبية من:
- **طبقة الإدخال:** تستقبل البيانات الخام (مثل قيم البكسل لصورة)
- **الطبقات المخفية:** طبقات متعددة من الوحدات المترابطة (النيورونات) التي تتعلم الأنماط. تتغير "أوزان" هذه الروابط أثناء التدريب
- **طبقة الإخراج:** تُنتج النتيجة (مثل "قطة" أو "ليس قطة")

تتعلم الشبكة بضبط هذه الأوزان من خلال عملية تسمى التدريب، باستخدام أمثلة كثيرة من البيانات الموسومة.

**4. الذكاء الاصطناعي التوليدي**
- يستخدم التعلم العميق لتوليد بيانات جديدة — لا مجرد تصنيف أو تنبؤ
- يمكنه توليد: النصوص والصور والصوت والفيديو وكود البرمجة
- أمثلة: ChatGPT (نصوص)، DALL-E/Midjourney (صور)، Suno (موسيقى)
- **خطر — الهلوسة:** يمكن لأنظمة الذكاء الاصطناعي التوليدي إنتاج نصوص تبدو معقولة لكنها غير صحيحة واقعيًا. يجب دائمًا التحقق من المخرجات بمصادر موثوقة.`,
      },
    ],
    pause_and_think: [
      {
        q_en: "Spam filters and product recommendations are both examples of machine learning, but the tasks they perform are completely different. From the perspective of how AI works, explain what these two applications have in common.",
        q_ar: "مرشحات الرسائل المزعجة وتوصيات المنتجات كلاهما من أمثلة تعلم الآلة، لكن المهام التي يؤديانها مختلفة تمامًا. من منظور كيفية عمل الذكاء الاصطناعي، اشرح ما يشتركان فيه.",
        remember_en: "Remember: Both applications extract statistical patterns from large datasets rather than executing human hand-coded rules.",
        remember_ar: "تذكّر: كلا التطبيقين يستخرجان أنماطاً وعلاقات إحصائية من كميات هائلة من البيانات السابقة، دون الحاجة لقواعد برمجية يدوية.",
        be_careful_en: "Be careful: Traditional programming requires human rules; Machine Learning learns patterns directly from data.",
        be_careful_ar: "انتبه: البرمجة التقليدية يكتب فيها المبرمج القواعد يدوياً؛ أما تعلم الآلة فيستنتج القواعد بنفسه من البيانات.",
        a_en: "Both utilize machine learning to extract patterns from historical data (word frequencies in spam vs user purchase histories) to predict future classifications.",
        a_ar: "كلاهما يعتمد على تعلم الآلة لتحليل كميات ضخمة من البيانات السابقة واستخراج أنماط إحصائية لإجراء تنبؤات أو تصنيفات دقيقة.",
      },
      {
        q_en: "Deep learning needs large-scale data to learn. Why might an AI struggle with something it has rarely seen in its training data?",
        q_ar: "يحتاج التعلم العميق إلى بيانات ضخمة للتعلم. لماذا قد يعاني الذكاء الاصطناعي مع شيء نادرًا ما رآه في بيانات تدريبه؟",
        remember_en: "Remember: Neural networks adjust synaptic weights based on pattern frequency; unseen edge cases cause misclassification or hallucinations.",
        remember_ar: "تذكّر: الشبكات العصبية تضبط أوزانها بناءً على تكرار الأنماط في بيانات التدريب؛ لذا البيانات النادرة تؤدي لقرارات خاطئة أو هلوسة.",
        be_careful_en: "Be careful: AI lacks human reasoning; it only mirrors the statistical distribution of what it was trained on.",
        be_careful_ar: "انتبه: الذكاء الاصطناعي لا يمتلك حساً أو منطقاً بشرياً؛ بل يعتمد كلياً على التوزيع الإحصائي لبيانات التدريب.",
        a_en: "Because its deep neural weights were not tuned on those rare features, preventing the model from generalizing accurately outside its training domain.",
        a_ar: "لأن الشبكات العصبية لم تُدرَّب على أوزان تمثل تلك الحالات النادرة، مما يؤدي إلى عدم التعرف عليها أو تقديم تخمينات غير دقيقة.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Define Artificial Intelligence (AI) and explain, in three points, the differences between machine learning, deep learning, and generative AI.",
        q_ar: "عرّف الذكاء الاصطناعي ووضّح في ثلاث نقاط الفرق بين تعلم الآلة والتعلم العميق والذكاء الاصطناعي التوليدي.",
        type: "WRITTEN",
      },
    ],
  },
  {
    id: "1-3",
    unit: 1,
    lesson_number: "1-3",
    title_en: "AI in Daily Life and Industry",
    title_ar: "الذكاء الاصطناعي في الحياة اليومية والصناعة",
    learning_objectives_en: [
      "Identify examples of AI applications in daily life and industry.",
      "Explain how AI is transforming different sectors.",
      "Evaluate both benefits and risks of AI adoption.",
    ],
    learning_objectives_ar: [
      "تحديد أمثلة على تطبيقات الذكاء الاصطناعي في الحياة اليومية والصناعة.",
      "شرح كيف يُحوّل الذكاء الاصطناعي القطاعات المختلفة.",
      "تقييم فوائد ومخاطر اعتماد الذكاء الاصطناعي.",
    ],
    key_terms: [
      {
        term_en: "Narrow AI",
        term_ar: "الذكاء الاصطناعي ضيق النطاق",
        def_en: "AI designed for a specific task or limited set of tasks. All current commercial AI systems are narrow AI.",
        def_ar: "ذكاء اصطناعي مُصمَّم لمهمة محددة أو مجموعة محدودة من المهام. جميع أنظمة الذكاء الاصطناعي التجارية الحالية هي ذكاء اصطناعي ضيق النطاق.",
      },
    ],
    sections: [
      {
        heading_en: "1. AI Applications in Daily Life",
        heading_ar: "1. تطبيقات الذكاء الاصطناعي في الحياة اليومية",
        content_en: `AI is already deeply embedded in everyday activities:

**Communication:**
- Language translation apps
- Voice assistants (Siri, Google Assistant, Alexa)
- Predictive text and autocorrect

**Shopping & Entertainment:**
- Product recommendation engines (Amazon, Netflix)
- Fraud detection in online payments
- Personalized news feeds (social media algorithms)

**Health & Safety:**
- Medical image analysis (detecting cancer in X-rays)
- Wearable health monitors
- Emergency response systems

**Education:**
- Personalized learning platforms (adapts difficulty to the student)
- Automated essay grading
- Intelligent tutoring systems`,
        content_ar: `يتغلغل الذكاء الاصطناعي بعمق في الأنشطة اليومية:

**التواصل:**
- تطبيقات الترجمة اللغوية
- المساعدون الصوتيون (Siri، Google Assistant، Alexa)
- التنبؤ بالنصوص والتصحيح التلقائي

**التسوق والترفيه:**
- محركات توصية المنتجات (Amazon، Netflix)
- كشف الاحتيال في المدفوعات الإلكترونية
- خلاصات الأخبار الشخصية (خوارزميات وسائل التواصل الاجتماعي)

**الصحة والسلامة:**
- تحليل الصور الطبية (اكتشاف السرطان في الأشعة السينية)
- أجهزة مراقبة الصحة القابلة للارتداء
- أنظمة الاستجابة للطوارئ

**التعليم:**
- منصات التعلم الشخصية (تُكيّف المستوى مع الطالب)
- تصحيح المقالات الآلي
- أنظمة التدريس الذكي`,
      },
      {
        heading_en: "2. AI in Industry",
        heading_ar: "2. الذكاء الاصطناعي في الصناعة",
        content_en: `AI is transforming multiple industries:

**Manufacturing:**
- Predictive maintenance (detecting equipment failures before they happen)
- Quality control using computer vision
- Robotic automation on assembly lines

**Agriculture:**
- AI systems that identify diseased crops from images
- Precision farming (optimizing water, fertilizer use)
- Weather prediction for crop planning

**Finance:**
- Algorithmic trading
- Credit scoring
- Anti-money laundering systems

**Transportation:**
- Autonomous vehicles
- Traffic optimization
- Fleet management

**Healthcare:**
- Drug discovery acceleration
- Diagnostic support systems
- Robotic surgery assistance`,
        content_ar: `يُحوّل الذكاء الاصطناعي صناعات متعددة:

**التصنيع:**
- الصيانة التنبؤية (اكتشاف أعطال المعدات قبل حدوثها)
- مراقبة الجودة باستخدام رؤية الحاسوب
- أتمتة الروبوتات على خطوط التجميع

**الزراعة:**
- أنظمة ذكاء اصطناعي تُحدد المحاصيل المصابة من الصور
- الزراعة الدقيقة (تحسين استخدام الماء والأسمدة)
- التنبؤ بالطقس لتخطيط المحاصيل

**المالية:**
- التداول الخوارزمي
- تصنيف الائتمان
- أنظمة مكافحة غسيل الأموال

**النقل:**
- المركبات ذاتية القيادة
- تحسين حركة المرور
- إدارة الأساطيل

**الرعاية الصحية:**
- تسريع اكتشاف الأدوية
- أنظمة دعم التشخيص
- مساعدة الجراحة الآلية`,
      },
    ],
    pause_and_think: [
      {
        q_en: "Imagine a farmer wants to use an AI system to distinguish between images of healthy crops and diseased crops. What type of data does the system need for training, and identify one factor that might make its predictions incorrect?",
        q_ar: "افترض أن مزارعًا يريد استخدام نظام ذكاء اصطناعي للتمييز بين صور المحاصيل السليمة والمصابة بالأمراض. ما نوع البيانات التي يحتاجها النظام للتدريب؟ وحدد عاملاً واحدًا قد يجعل تنبؤه خاطئًا.",
        remember_en: "Remember: Computer Vision requires thousands of diverse labeled images (different leaf angles, growth phases, and sunlight conditions).",
        remember_ar: "تذكّر: الرؤية الحاسوبية تتطلب آلاف الصور المصنفة (Labeled Images) للمحاصيل السليمة والمصابة في ظروف إضاءة وزوايا تصوير متنوعة.",
        be_careful_en: "Be careful: An AI trained only in controlled indoor lighting will fail in outdoor agricultural fields due to shadows, mud, and weather variations.",
        be_careful_ar: "انتبه: تدريب النموذج على صور مثالية في المختبر فقط يجعله يفشل عند تطبيقه في الحقل الحقيقي بسبب الغبار وتغير الإضاءة والظلال.",
        a_en: "Training data needed: Thousands of high-resolution, labeled leaf images of both healthy and diseased crops across diverse lighting and growth stages. Error factor: Field lighting shadows, overlapping leaves, or dirt obscuring leaf symptoms.",
        a_ar: "البيانات المطلوبة: آلاف الصور المصنفة للأوراق السليمة والمصابة في مختلف مراحل النمو. عامل الخطأ: اختلاف درجات الإضاءة في الحقل، أو وجود ظلال أو أوساخ على الأوراق تحجب أعراض المرض.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Compare predictive AI and generative AI in terms of purpose, processing methods, and output, providing a practical example of each in industry or healthcare.",
        q_ar: "قارن بين الذكاء الاصطناعي التنبؤي والذكاء الاصطناعي التوليدي من حيث الهدف وطريقة المعالجة والمخرجات، مع إعطاء مثال عملي لكل منهما في الصناعة أو الرعاية الصحية.",
        type: "WRITTEN",
      },
      {
        q_en: "Explain the concept of Predictive Maintenance in manufacturing and how IoT sensors combined with machine learning models prevent costly factory downtime.",
        q_ar: "اشرح مفهوم الصيانة التنبؤية (Predictive Maintenance) في قطاع التصنيع، وكيف تسهم مستشعرات إنترنت الأشياء المقترنة بنماذج تعلم الآلة في تفادي التوقف المفاجئ لخطوط الإنتاج.",
        type: "WRITTEN",
      },
      {
        q_en: "Which technology uses deep learning and computer vision to analyze medical scans (such as X-rays and MRI) to assist doctors in early tumor detection?",
        q_ar: "ما هي التقنية التي تعتمد على التعلم العميق ورؤية الحاسوب لفحص الصور الطبية (مثل الأشعة السينية والرنين المغناطيسي) لمساعدة الأطباء في الاكتشاف المبكر للأورام؟",
        type: "MCQ",
      },
    ],
  },
  {
    id: "1-4",
    unit: 1,
    lesson_number: "1-4",
    title_en: "Ethical Issues with AI",
    title_ar: "القضايا الأخلاقية للذكاء الاصطناعي",
    learning_objectives_en: [
      "Identify major ethical concerns associated with AI.",
      "Explain bias in AI and how it arises.",
      "Discuss the importance of responsible AI development.",
    ],
    learning_objectives_ar: [
      "تحديد المخاوف الأخلاقية الرئيسية المرتبطة بالذكاء الاصطناعي.",
      "شرح التحيز في الذكاء الاصطناعي وكيف ينشأ.",
      "مناقشة أهمية التطوير المسؤول للذكاء الاصطناعي.",
    ],
    key_terms: [
      {
        term_en: "AI Bias",
        term_ar: "التحيز في الذكاء الاصطناعي",
        def_en: "When an AI system produces systematically unfair results due to biased training data or algorithm design.",
        def_ar: "عندما ينتج نظام ذكاء اصطناعي نتائج غير عادلة بشكل منهجي بسبب بيانات تدريب متحيزة أو تصميم خوارزمية متحيز.",
      },
      {
        term_en: "Privacy",
        term_ar: "الخصوصية",
        def_en: "The right of individuals to control their personal data and how it is used.",
        def_ar: "حق الأفراد في التحكم في بياناتهم الشخصية وطريقة استخدامها.",
      },
    ],
    sections: [
      {
        heading_en: "1. Key Ethical Issues in AI",
        heading_ar: "1. القضايا الأخلاقية الرئيسية في الذكاء الاصطناعي",
        content_en: `As AI becomes more powerful, important ethical questions arise:

**1. Bias and Fairness**
AI systems learn from historical data. If that data contains biases (e.g., if historical hiring decisions discriminated against certain groups), the AI may reproduce and even amplify those biases.

Example: A hiring AI trained on past employees (mostly men in tech roles) might unfairly downgrade female applicants.

**2. Privacy**
AI systems often require large amounts of personal data to function. This raises questions about:
- Who owns this data?
- How is it stored and protected?
- Who can access it?

Facial recognition systems are a key example of AI privacy concerns.

**3. Job Displacement**
As AI automates tasks, some jobs may become obsolete. This requires:
- Reskilling workers
- Social safety nets
- Thoughtful policies about automation

**4. Accountability**
When an AI makes a wrong decision (e.g., a self-driving car causes an accident), who is responsible? The manufacturer? The programmer? The owner?

**5. Transparency ("Black Box" Problem)**
Many deep learning systems cannot explain how they reached a decision. This lack of transparency is concerning in high-stakes domains like medicine, justice, and finance.

**6. Misuse and Deepfakes**
Generative AI can create convincing fake videos, audio, and text. This can be used for:
- Disinformation campaigns
- Identity fraud
- Manipulation`,
        content_ar: `مع ازدياد قوة الذكاء الاصطناعي، تظهر تساؤلات أخلاقية مهمة:

**1. التحيز والعدالة**
تتعلم أنظمة الذكاء الاصطناعي من البيانات التاريخية. إذا كانت هذه البيانات تحتوي على تحيزات (مثلاً إذا ميّزت قرارات التوظيف التاريخية ضد مجموعات معينة)، فقد يُعيد الذكاء الاصطناعي إنتاج هذه التحيزات بل وتضخيمها.

مثال: ذكاء اصطناعي للتوظيف تم تدريبه على الموظفين السابقين (معظمهم رجال في أدوار تقنية) قد يُقلّل من قيمة المتقدمات الإناث بشكل غير عادل.

**2. الخصوصية**
تتطلب أنظمة الذكاء الاصطناعي في أغلب الأحيان كميات كبيرة من البيانات الشخصية لتعمل. يطرح هذا تساؤلات حول:
- من يملك هذه البيانات؟
- كيف يُحفَظ ويُحمى؟
- من يمكنه الوصول إليه؟

أنظمة التعرف على الوجه مثال رئيسي على مخاوف خصوصية الذكاء الاصطناعي.

**3. التهجير الوظيفي**
مع أتمتة الذكاء الاصطناعي للمهام، قد تصبح بعض الوظائف قديمة. يتطلب هذا:
- إعادة تدريب العمال
- شبكات الأمان الاجتماعي
- سياسات مدروسة بشأن الأتمتة

**4. المساءلة**
عندما يتخذ الذكاء الاصطناعي قرارًا خاطئًا (مثلاً سيارة ذاتية القيادة تتسبب في حادث)، من المسؤول؟ المصنّع؟ المبرمج؟ المالك؟

**5. الشفافية (مشكلة "الصندوق الأسود")**
كثير من أنظمة التعلم العميق لا تستطيع شرح كيف توصلت إلى قرار. هذا النقص في الشفافية مثير للقلق في المجالات عالية المخاطر مثل الطب والعدالة والمالية.

**6. إساءة الاستخدام والتزييف العميق**
يمكن للذكاء الاصطناعي التوليدي إنشاء مقاطع فيديو وصوت ونصوص مزيفة مقنعة. يمكن استخدام ذلك في:
- حملات التضليل الإعلامي
- الاحتيال بالهوية
- التلاعب`,
      },
    ],
    pause_and_think: [
      {
        q_en: "If a generative AI system produces a false but convincing news article, who should be held responsible — the AI developers, the platform hosting it, or the user who shares it? Justify your answer.",
        q_ar: "إذا أنتج نظام ذكاء اصطناعي توليدي مقالة إخبارية مزيفة لكن مقنعة، من يجب أن يُحاسَب: مطورو الذكاء الاصطناعي، أم المنصة المضيفة لها، أم المستخدم الذي يشاركها؟ بررّ إجابتك.",
        remember_en: "Remember: Ethical AI enforces shared legal liability: developers must install safety guardrails, platforms must moderate synthetic media, and users are accountable for distribution.",
        remember_ar: "تذكّر: أخلاقيات وحوكمة الذكاء الاصطناعي تفرض مسؤولية مشتركة: المطور يضع قيود الأمان، والمنصة تفحص المحتوى، والمستخدم مسؤول قانونياً عما ينشره.",
        be_careful_en: "Be careful: The 'Black Box' problem does not excuse creators from harm; Explainable AI (XAI) and audit trails are regulatory imperatives.",
        be_careful_ar: "انتبه: مشكلة 'الصندوق الأسود' لا تعفي المطورين من المسؤولية القانونية؛ الشفافية وقابلية التفسير (XAI) التزام أخلاقي وتنظيمي حتمي.",
        a_en: "Responsibility is shared: developers must engineer watermarking and safety guardrails, hosting platforms must employ automated detection to take down deepfakes, and users are legally responsible for malicious amplification.",
        a_ar: "المسؤولية مشتركة وتضامنية: على المطور وضع ضوابط أمنية وعلامات مائية تمنع التضليل، والمنصة ملزمة بكشف التزييف وإزالته فوراً، والمستخدم يُحاسب جنائياً على ترويج الشائعات المغرضة.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain how algorithmic bias arises in AI models, and suggest two practical engineering procedures to mitigate bias and ensure fairness.",
        q_ar: "وضّح كيف ينشأ التحيز الخوارزمي في نماذج الذكاء الاصطناعي، واقترح إجرائين هندسيين عمليين يمكن لمهندسي النظم اتباعهما للحد من التحيز وضمان العدالة وتكافؤ الفرص.",
        type: "WRITTEN",
      },
      {
        q_en: "Discuss the 'Black Box' problem in deep learning and explain why Explainable AI (XAI) is essential in high-stakes domains such as medicine and criminal justice.",
        q_ar: "ناقش مشكلة 'الصندوق الأسود' في نماذج التعلم العميق، واشرح لماذا تُعد تقنيات الذكاء الاصطناعي القابل للتفسير (XAI) مطلباً حاسماً في المجالات الحساسة كالطب والعدالة الجنائية.",
        type: "WRITTEN",
      },
      {
        q_en: "Which principle of AI ethics requires developers to explain how a model reaches its decisions rather than keeping its internal logic hidden?",
        q_ar: "أي مبدأ من مبادئ أخلاقيات الذكاء الاصطناعي يُلزم المطورين بإيضاح كيفية وصول النموذج إلى قراراته بدلاً من إبقاء آليات العمل سرية أو غامضة؟",
        type: "MCQ",
      },
    ],
  },

  // ==================== UNIT 2 ====================
  {
    id: "2-1",
    unit: 2,
    lesson_number: "2-1",
    title_en: "Cryptographic Technologies and Authentication",
    title_ar: "تقنيات التشفير والمصادقة",
    learning_objectives_en: [
      "Explain how HTTPS secures communication: how the TLS handshake uses public-key cryptography to share a key safely, and how common-key cryptography then protects the data that follows.",
      "Describe how authentication, including multi-factor authentication, is used in real services, and explain why security technologies are combined.",
    ],
    learning_objectives_ar: [
      "شرح كيفية قيام HTTPS بتأمين الاتصال: كيف تستخدم مصافحة TLS التشفير بالمفتاح العام لمشاركة المفتاح بأمان، وكيف يحمي التشفير بالمفتاح المشترك (المتماثل) البيانات التي تلي ذلك.",
      "وصف كيفية استخدام المصادقة، بما في ذلك المصادقة متعددة العوامل، في الخدمات الفعلية، وشرح سبب الجمع بين تقنيات الأمان المتعددة.",
    ],
    key_terms: [
      {
        term_en: "HTTPS (HTTP Secure)",
        term_ar: "بروتوكول HTTPS",
        def_en: "A communication protocol that adds TLS encryption to HTTP, providing encryption, detection of tampering, and verification of the communication partner.",
        def_ar: "بروتوكول اتصال يضيف تشفير TLS إلى HTTP، موفراً التشفير وكشف التلاعب بالبيانات والتحقق من هوية شريك الاتصال.",
      },
      {
        term_en: "TLS Handshake",
        term_ar: "مصافحة TLS",
        def_en: "The procedure for establishing a secure communication between the browser and the web server before transmitting data.",
        def_ar: "الإجراءات والخطوات المتبعة لإنشاء اتصال مشفر وآمن بين المتصفح وخادم الويب قبل بدء نقل البيانات.",
      },
      {
        term_en: "Common-key Cryptography",
        term_ar: "التشفير بالمفتاح المشترك (المتماثل)",
        def_en: "A cryptographic method that uses the same single key for both encryption and decryption. Fast; used to exchange large amounts of data quickly.",
        def_ar: "طريقة تشفير تستخدم نفس المفتاح الواحد المشترك للتشفير وفك التشفير. سريعة جداً وتُستخدم لتبادل كميات كبيرة من البيانات بكفاءة.",
      },
      {
        term_en: "Public-key Cryptography",
        term_ar: "التشفير بالمفتاح العام (غير المتماثل)",
        def_en: "A cryptographic method that uses a pair of keys: a public key for encryption and a private key for decryption. Used to share keys safely.",
        def_ar: "طريقة تشفير تعتمد على زوج من المفاتيح: مفتاح عام للتشفير ومفتاح خاص لفك التشفير. تُستخدم لمشاركة المفاتيح بأمان عبر الشبكة.",
      },
      {
        term_en: "Multi-factor Authentication (MFA)",
        term_ar: "المصادقة متعددة العوامل",
        def_en: "An authentication method combining two or more of the three factors: knowledge, possession, and biometrics.",
        def_ar: "طريقة مصادقة تجمع بين عاملين أو أكثر من فئات المصادقة الثلاث: المعرفة، والحيازة، والسمات الحيوية.",
      },
      {
        term_en: "Digital Certificate",
        term_ar: "الشهادة الرقمية",
        def_en: "An electronic document issued by a Certificate Authority (CA) verifying that the web server and communication partner are authentic and genuine.",
        def_ar: "وثيقة إلكترونية تصدرها سلطة الشهادات (CA) للتحقق وإثبات أن خادم الويب وجهة الاتصال حقيقية وموثوقة وليست مزيفة.",
      },
      {
        term_en: "Digital Signature",
        term_ar: "التوقيع الرقمي",
        def_en: "A mathematical mechanism that detects data tampering or impersonation of the sender, and provides non-repudiation.",
        def_ar: "آلية رياضية تكشف التلاعب بالبيانات أو انتحال شخصية المرسل، وتوفر خاصية عدم الإنكار.",
      },
      {
        term_en: "Non-repudiation",
        term_ar: "عدم الإنكار",
        def_en: "A security property making it impossible for the sender of data to deny having sent the data afterward.",
        def_ar: "خاصية أمنية تجعل من المستحيل على مرسل البيانات أن ينكر لاحقاً قيامه بإرسال تلك البيانات.",
      },
    ],
    sections: [
      {
        heading_en: "1. How HTTPS Communication Works",
        heading_ar: "1. آلية عمل اتصال HTTPS",
        content_en: `Every time you log in to a banking app, purchase items online, or visit a site showing a padlock in the browser address bar, cryptographic technologies work together in the background to keep your data safe.

**HTTPS (HTTP Secure)** adds TLS (Transport Layer Security) encryption to standard HTTP. It safeguards users against three major threats:
- **Eavesdropping:** Scrambles data so third parties cannot read it.
- **Tampering:** Detects if data was altered in transit.
- **Impersonation:** Proves that the website is genuine and authentic.

The process of setting up this secure channel is called the **TLS handshake**, which progresses through three distinct stages:

| Stage | What Happens | Cryptographic Method |
|---|---|---|
| **① Connection** | The web server sends its digital certificate and public key to the browser. The browser validates server authenticity through a trusted Certificate Authority (CA). | Public-key cryptography |
| **② Key Exchange** | The browser creates a common session key, encrypts it using the server's public key, and sends it. The server decrypts it using its own private key. | Public-key cryptography |
| **③ Data Communication** | All subsequent webpage data is encrypted and transferred using the shared common key. | Common-key cryptography |

**Why Combine Both Methods?**
- **Public-key cryptography** excels at **sharing keys safely** over an insecure network without prior secrets.
- **Common-key cryptography** is computationally much faster, making it ideal for **exchanging large amounts of data quickly**.
- By combining them, HTTPS achieves the highest security during key agreement while maintaining maximum transmission speed for webpage content.`,
        content_ar: `في كل مرة تسجل فيها الدخول إلى تطبيق بنكي، أو تشتري منتجاً عبر الإنترنت، أو تتصفح موقعاً يظهر بجواره قفل صغير في شريط العنوان، تعمل تقنيات التشفير في الخفاء لحماية بياناتك.

**بروتوكول HTTPS (HTTP Secure)** هو إضافة لتشفير TLS إلى بروتوكول HTTP المعتاد. وهو يحمي المستخدمين من ثلاثة تهديدات رئيسية:
- **التنصت (Eavesdropping):** تشفير المحتوى بحيث لا يستطيع أي طرف ثالث قراءته.
- **التلاعب (Tampering):** اكتشاف أي تعديل غير مصرح به على البيانات أثناء النقل.
- **الانتحال (Impersonation):** إثبات أن الموقع حقيقي وليس موقعاً احتيالياً مزيفاً.

تُسمى إجراءات إنشاء هذا الاتصال الآمن **مصافحة TLS (TLS Handshake)**، وتمر بثلاث مراحل رئيسية:

| المرحلة | ماذا يحدث؟ | طريقة التشفير المستخدمة |
|---|---|---|
| **① الاتصال (Connection)** | يرسل خادم الويب شهادته الرقمية ومفتاحه العام إلى المتصفح. يتحقق المتصفح من صحة وهوية الخادم عبر سلطة الشهادات (CA). | التشفير بالمفتاح العام |
| **② تبادل المفاتيح (Key Exchange)** | يُنشئ المتصفح مفتاحاً مشتركاً للجلسة، ويقوم بتشفيره باستخدام المفتاح العام للخادم ويرسله. يقوم الخادم بفك تشفيره بمفتاحه الخاص. | التشفير بالمفتاح العام |
| **③ نقل البيانات (Data Communication)** | يتم تشفير كافة بيانات الجلسة اللاحقة وتبادلها بسرعة باستخدام المفتاح المشترك المتفق عليه. | التشفير بالمفتاح المشترك (المتماثل) |

**لماذا يتم الجمع بين الطريقتين؟**
- يُستخدم **التشفير بالمفتاح العام** لـ **«مشاركة المفاتيح بأمان»** عبر شبكة غير آمنة دون الحاجة لاتفاق مسبق.
- يُستخدم **التشفير بالمفتاح المشترك (المتماثل)** لـ **«تبادل كميات ضخمة من البيانات بسرعة فائقة»**.
- هذا التقسيم الذكي للأدوار يحقق الأمان المطلق والكفاءة والسرعة العالية معاً.`,
      },
      {
        heading_en: "2. Use of Authentication in Real Services",
        heading_ar: "2. استخدام المصادقة في الخدمات الفعلية",
        content_en: `When only a single factor is used for authentication (such as a password alone), an attacker who steals or guesses that factor instantly gains full access. To prevent unauthorized logins, modern systems implement **Multi-Factor Authentication (MFA)**, combining two or more of the three fundamental authentication factors:

1. **Knowledge (Something you know):** Passwords, PIN codes, secret answers.
2. **Possession (Something you have):** Smartphone receiving an OTP or SMS, security token, smart card.
3. **Biometrics (Something you are):** Fingerprint scan, facial recognition, iris scan.

**Why Multi-Factor Authentication Protects Accounts:**
If a password leaks on the dark web, an attacker attempting to log in will still be blocked because they do not physically possess the victim's smartphone to provide the one-time authentication code.

**Real-World Examples of Multi-Factor Authentication:**

| Service | Factor 1 | Factor 2 | Factor Types |
|---|---|---|---|
| **Online Banking** | Password | One-time password (OTP) | Knowledge + Possession |
| **Social Media Login** | Password | SMS confirmation code | Knowledge + Possession |
| **Company Laptop Login** | Smart card | Fingerprint scan | Possession + Biometric |
| **E-Commerce Checkout** | Account Password | 3-D Secure one-time code | Knowledge + Possession |

*Exam Note:* Setting two passwords does NOT constitute multi-factor authentication; it is two-step verification using the same factor (knowledge). True MFA requires factors from different categories.`,
        content_ar: `عند الاعتماد على عامل مصادقة واحد فقط (مثل كلمة المرور وحدها)، يمكن للمخترق الوصول الكامل فور تسرب كلمة المرور أو تخمينها. لذلك، تعتمد الخدمات الحديثة **المصادقة متعددة العوامل (MFA)**، والتي تجمع بين عاملين أو أكثر من الفئات الثلاث التالية:

1. **المعرفة (شيء تعرفه):** كلمات المرور، رموز PIN، الإجابات السرية.
2. **الحيازة (شيء تمتلكه):** هاتف محمول يستقبل رمز OTP أو SMS، بطاقة ذكية، جهاز أمني.
3. **السمات الحيوية (شيء أنت عليه):** بصمة الإصبع، التعرف على الوجه، بصمة قزحية العين.

**لماذا تحمي المصادقة متعددة العوامل الحسابات؟**
إذا تسربت كلمة المرور (عامل المعرفة)، فلن يستطيع المهاجم تسجيل الدخول لأنه لا يمتلك هاتف المستخدم (عامل الحيازة) لتأكيد الإشعار أو إدخال الرمز المؤقت، وبذلك يظل الحساب آمناً.

**أمثلة واقعية على المصادقة متعددة العوامل في الخدمات:**

| الخدمة | العامل الأول | العامل الثاني | فئات العوامل المستخدمة |
|---|---|---|---|
| **الخدمات المصرفية عبر الإنترنت** | كلمة المرور | رمز مرور لمرة واحدة (OTP) | معرفة + حيازة |
| **تسجيل الدخول لشبكات التواصل** | كلمة المرور | رسالة تأكيد نصية (SMS) | معرفة + حيازة |
| **حاسوب العمل المؤسسي** | بطاقة ذكية | مصادقة ببصمة الإصبع | حيازة + سمة حيوية |
| **الشراء عبر المتاجر الإلكترونية** | كلمة مرور الحساب | رمز مؤقت عبر 3-D Secure | معرفة + حيازة |

*تنبيه هام للامتحان:* تعيين كلمتي مرور مختلفتين لا يُعتبر مصادقة متعددة العوامل، لأن كلتيهما تنتميان لنفس الفئة (المعرفة). المصادقة المتعددة تشترط الجمع بين فئات مختلفة تماماً.`,
      },
      {
        heading_en: "3. Combinations of Security Technologies",
        heading_ar: "3. الجمع بين تقنيات الأمان المتعددة",
        content_en: `True cybersecurity is never achieved by relying on a single technology. Online platforms combine multiple layered technologies to counter distinct attack vectors simultaneously.

| Security Technology | Primary Effect & Protection |
|---|---|
| **Encryption (Public-key & Common-key)** | Prevents communication content from being read or intercepted by third parties (Confidentiality). |
| **Digital Certificate** | Verifies through a trusted Certificate Authority that the destination server is genuine (Authenticity). |
| **Digital Signature** | Detects data tampering or sender impersonation, and provides **non-repudiation** (Integrity & Accountability). |
| **Multi-Factor Authentication (MFA)** | Prevents unauthorized account takeovers even if login credentials leak (Access Control). |

**Scenario: A Complete Secure Online Shopping Flow:**
1. **Accessing the Site:** The browser opens an HTTPS connection; encryption prevents eavesdropping on your session.
2. **Verifying the Store:** The browser validates the store's digital certificate to confirm you are not on a spoofed phishing website.
3. **User Authentication:** When logging into your customer account, MFA (password + phone code) prevents unauthorized access.
4. **Submitting Order & Payment:** A digital signature verifies order details and provides non-repudiation so neither party can deny the transaction.

By layering these technologies, organizations protect systems against eavesdropping, tampering, impersonation, and unauthorized login all at once.`,
        content_ar: `لا يتحقق الأمان السيبراني الفعلي بالاعتماد على تقنية واحدة منعزلة، بل بدمج طبقات أمنية متكاملة تتصدى لمختلف التهديدات في آن واحد.

| تقنية الأمان | التأثير الأمني والحماية المقدمة |
|---|---|
| **التشفير (المفتاح العام والمتماثل)** | يمنع قراءة محتوى الاتصال أو اعتراضه من قِبل أي طرف ثالث (السرية). |
| **الشهادة الرقمية** | تثبت عبر سلطة الشهادات الموثوقة أن خادم الوجهة حقيقي وليس موقعاً وهمياً (المصادقة). |
| **التوقيع الرقمي** | يكشف أي تلاعب بالبيانات أو انتحال لمرسلها، ويوفر خاصية **عدم الإنكار** (السلامة والمسؤولية). |
| **المصادقة متعددة العوامل (MFA)** | تمنع عمليات تسجيل الدخول غير المصرح بها حتى لو تسربت كلمة المرور (التحكم بالوصول). |

**سيناريو واقعي: دورة الشراء الآمن في متجر إلكتروني:**
1. **دخول الموقع:** يبدأ اتصال HTTPS، ويقوم التشفير بمنع التنصت على ما تتصفحه.
2. **التحقق من المتجر:** يفحص المتصفح الشهادة الرقمية ليتأكد من أنك في المتجر الحقيقي وليس موقع تصيد احتيالي.
3. **تسجيل الدخول:** تطلب المنصة كلمة المرور ورمز هاتف (MFA) لمنع سرقة حسابك.
4. **تأكيد الطلب والدفع:** يُستخدم التوقيع الرقمي لتأكيد بيانات الطلب وكشف أي تعديل، وضمان عدم إنكار العملية لاحقاً.

من خلال دمج هذه التقنيات، تتم مواجهة تهديدات التنصت، والتلاعب، والانتحال، والدخول غير المشروع في وقت واحد.`,
      },
    ],
    pause_and_think: [
      {
        q_en: "If a password is leaked, why can a second factor sent to a phone still keep the account safe?",
        q_ar: "إذا تسربت كلمة المرور، فلماذا يمكن لعامل ثانٍ يُرسل إلى الهاتف أن يحافظ على أمان الحساب؟",
        remember_en: "Remember: True Multi-Factor Authentication (MFA) requires distinct factor categories: Knowledge (what you know) + Possession (what you have) + Inherence (who you are).",
        remember_ar: "تذكّر: المصادقة متعددة العوامل الحقيقية (MFA) تتطلب فئات مختلفة: المعرفة (ما تعرفه) + الحيازة (ما تملكه) + السمات الحيوية (ما أنت عليه).",
        be_careful_en: "Be careful: Using two passwords or password + security question is NOT 2FA/MFA; both belong to the Knowledge factor category!",
        be_careful_ar: "انتبه: استخدام كلمتي مرور أو كلمة مرور + سؤال سري ليس مصادقة ثنائية، لأن كلاهما يندرج تحت فئة 'المعرفة' فقط!",
        a_en: "Because the attacker possesses only the knowledge factor (leaked password). The second factor requires physical possession of the user's phone to receive the one-time passcode (OTP). Without the device, unauthorized login is blocked.",
        a_ar: "لأن المهاجم يمتلك فقط عامل المعرفة (كلمة المرور المسربة)، ولكنه لا يحوز الهاتف الفعلي للمستخدم (عامل الحيازة) لتلقي رمز التحقق المؤقت OTP؛ وبدون الجهاز يفشل المهاجم تماماً في الدخول.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain why HTTPS uses public-key cryptography to share the key safely, but common-key cryptography to exchange webpage data. Refer to: security and speed.",
        q_ar: "اشرح لماذا يستخدم بروتوكول HTTPS التشفير بالمفتاح العام لمشاركة المفتاح بأمان، بينما يستخدم التشفير بالمفتاح المشترك (المتماثل) لنقل البيانات. استند إلى: الأمان والسرعة.",
        type: "WRITTEN",
      },
      {
        q_en: "Which of the following is NOT an appropriate example of multi-factor authentication? A) Password + Smartphone notification, B) Password + Secret question, C) Fingerprint + Smart card, D) Password + SMS authentication.",
        q_ar: "أي من الخيارات التالية لا يمثل مثالاً صحيحاً على المصادقة متعددة العوامل؟ أ) كلمة مرور + إشعار هاتف، ب) كلمة مرور + سؤال سري، ج) بصمة إصبع + بطاقة ذكية، د) كلمة مرور + رمز رسالة نصية قصيرة.",
        type: "MCQ",
      },
    ],
  },

  // ==================== LESSON 2-2 ====================
  {
    id: "2-2",
    unit: 2,
    lesson_number: "2-2",
    title_en: "Network Security Design",
    title_ar: "تصميم أمان الشبكات",
    learning_objectives_en: [
      "Explain the roles of firewalls, VPNs, and DMZs in protecting a network.",
      "Describe defense in depth and zero trust, and explain why layered, verified access is stronger than a single barrier.",
    ],
    learning_objectives_ar: [
      "شرح أدوار جدران الحماية، والشبكات الافتراضية الخاصة (VPN)، والمناطق المعزولة (DMZ) في حماية الشبكة.",
      "وصف مفهوم الدفاع في العمق وانعدام الثقة (Zero Trust)، وشرح سبب كون الوصول متعدد الطبقات والمتحقق منه أقوى من حاجز أمني منفرد.",
    ],
    key_terms: [
      {
        term_en: "Firewall",
        term_ar: "جدار الحماية",
        def_en: "A security system installed at the entry/exit point of a network that allows or denies communication based on preset security rules.",
        def_ar: "نظام أمني يُثبَّت عند نقطة الدخول والخروج للشبكة، يسمح بحركة المرور أو يمنعها وفقاً لقواعد أمنية محددة مسبقاً.",
      },
      {
        term_en: "VPN (Virtual Private Network)",
        term_ar: "الشبكة الافتراضية الخاصة (VPN)",
        def_en: "A technology that creates an encrypted virtual private tunnel over the Internet, enabling secure remote connections to a network.",
        def_ar: "تقنية تُنشئ نفقاً افتراضياً خاصاً مشفراً عبر الإنترنت، يتيح الاتصال الآمن بشبكة المؤسسة من مواقع بعيدة.",
      },
      {
        term_en: "DMZ (Demilitarized Zone)",
        term_ar: "المنطقة المعزولة (DMZ)",
        def_en: "A network segment where servers exposed to external access (web, mail) are isolated separately from the organization's internal network.",
        def_ar: "منطقة شبكية توضع فيها الخوادم المعرضة للشبكة الخارجية (كالويب والبريد) بشكل معزول ومفصول عن الشبكة الداخلية للمؤسسة.",
      },
      {
        term_en: "Defense in Depth",
        term_ar: "الدفاع في العمق",
        def_en: "The strategy of layering multiple security measures so that if one defensive layer is breached, subsequent layers still protect the system.",
        def_ar: "استراتيجية تطبيق تدابير أمنية متعددة الطبقات بحيث إذا تم اختراق طبقة دفاعية، تتولى الطبقات التالية حماية النظام.",
      },
      {
        term_en: "Zero Trust",
        term_ar: "انعدام الثقة (Zero Trust)",
        def_en: "A modern security paradigm stating that the system never trusts any communication by default, even from within the network, and always verifies every access request.",
        def_ar: "مفهوم أمني حديث يقضي بعدم الوثوق بأي اتصال أو طلب وصول بشكل افتراضي، حتى لو كان من داخل الشبكة، والتحقق المستمر من كل وصول.",
      },
      {
        term_en: "Perimeter",
        term_ar: "المحيط الأمني التقليدي",
        def_en: "The traditional security boundary assuming everything inside is safe and everything outside is dangerous, which cloud and remote work have blurred.",
        def_ar: "الحدود الأمنية التقليدية القائمة على افتراض أن 'الداخل آمن والخارج خطر'، والتي تلاشت مع انتشار الحوسبة السحابية والعمل عن بعد.",
      },
    ],
    sections: [
      {
        heading_en: "1. The Role of Firewalls",
        heading_ar: "1. دور جدار الحماية (Firewall)",
        content_en: `An organization's network contains highly sensitive assets: employee databases, confidential financial records, and operational servers. A single lock on the front door is not enough, because if an attacker picks it, the entire infrastructure becomes exposed.

A **Firewall** is a foundational security barrier installed at the network's entry and exit points. It acts as an inspector, screening incoming and outgoing data packets against predetermined rules:
- **Rule Example:** Allow external web traffic (port 80/443) directed toward the public web server.
- **Rule Example:** Block all direct external inbound traffic directed toward internal database servers.

By enforcing these strict access lists, firewalls prevent unauthorized external traffic from freely roaming inside the internal network.`,
        content_ar: `تحتوي شبكة أي مؤسسة على أصول بالغة الحساسية: قواعد بيانات العملاء، والسجلات المالية، والخوادم التشغيلية. والاعتماد على قفل واحد عند المدخل لا يكفي، لأنه إذا تم اختراقه تنكشف جميع موارد المؤسسة.

**جدار الحماية (Firewall)** هو نظام أمني يوضع عند نقاط الدخول والخروج للشبكة. ويعمل كحارس يراقب حزم البيانات الصادرة والواردة ويفحصها وفقاً لقواعد محددة مسبقاً:
- **مثال على قاعدة:** السماح بحركة مرور الويب الخارجية الموجهة لخادم الويب العام.
- **مثال على قاعدة:** حظر ومنع أي وصول خارجي مباشر إلى خوادم قواعد البيانات الداخلية.

من خلال فرض هذه القواعد الصارمة، يمنع جدار الحماية المتسللين من الدخول غير المصرح به إلى داخل الشبكة.`,
      },
      {
        heading_en: "2. Virtual Private Network (VPN)",
        heading_ar: "2. الشبكة الافتراضية الخاصة (VPN)",
        content_en: `When employees connect over public networks (like public Wi-Fi in cafes or home broadband), traffic can easily be intercepted. 

A **VPN (Virtual Private Network)** establishes an **encrypted virtual tunnel** across the public Internet:
- **Remote Work:** Staff working remotely can securely log in to the organization's intranet as if they were physically sitting in the office.
- **Connecting Branches:** Safely links headquarters with branch offices across different cities without paying for expensive private physical cables.
- **Wi-Fi Protection:** Encrypts communication packets end-to-end, dramatically reducing the threat of eavesdropping on untrusted public Wi-Fi networks.`,
        content_ar: `عندما يتصل الموظفون بالشبكة من منازلهم أو عبر شبكات عامة (مثل مقاهي الإنترنت)، تصبح البيانات عرضة للاعتراض والتنصت.

تقوم **الشبكة الافتراضية الخاصة (VPN)** بإنشاء **خط افتراضي خاص مشفر (نفق آمن)** عبر شبكة الإنترنت العامة:
- **العمل عن بُعد:** يتيح للموظفين الاتصال الآمن بشبكة مؤسستهم واستخدام مواردها كأنهم متواجدون داخل مقر العمل.
- **ربط الفروع:** ربط المكاتب والفروع الجغرافية المتباعدة بمركز المؤسسة بأمان تام ودون الحاجة لتمديد كابلات خاصة باهظة التكلفة.
- **الحماية عبر الشبكات العامة:** تشفير حركة المرور بالكامل يقلل من مخاطر التنصت وسرقة البيانات حتى عند الاتصال بشبكات Wi-Fi العامة غير الموثوقة.`,
      },
      {
        heading_en: "3. Demilitarized Zone (DMZ)",
        heading_ar: "3. المنطقة المعزولة (DMZ)",
        content_en: `Public-facing servers (such as company web servers and email gateways) must inevitably be accessible to anyone on the Internet, making them primary targets for attacks.

A **DMZ (Demilitarized Zone)** is an isolated subnetwork positioned between the hostile external Internet and the trusted internal network:
- Public web and mail servers are hosted inside the DMZ.
- Sensitive databases and internal workstations reside deep inside the internal network behind a second firewall barrier.
- **Containment Benefit:** Even if an attacker completely compromises the public web server, the DMZ's isolation prevents them from leaping directly into the internal network or downloading customer databases.`,
        content_ar: `خوادم الويب العامة وبوابات البريد الإلكتروني للمؤسسة يجب أن تكون متاحة للجمهور عبر الإنترنت، مما يجعلها الهدف الأول لهجمات المخترقين.

**المنطقة المعزولة (DMZ)** هي منطقة شبكية وسيطة ومعزولة تقع بين الإنترنت الخارجي المفتوح والشبكة الداخلية المحمية:
- توضع فيها الخوادم الموجهة للجمهور (خوادم الويب وخوادم البريد).
- تظل قواعد البيانات الحساسة وأجهزة الموظفين في الشبكة الداخلية خلف حاجز جدار حماية آخر.
- **فائدة الاحتواء:** إذا نجح مهاجم في اختراق خادم الويب العام، فإن عزله داخل الـ DMZ يمنعه من الوصول مباشرة إلى الشبكة الداخلية أو سحب بيانات العملاء الحساسة.`,
      },
      {
        heading_en: "4. Defense in Depth — The 4 Layers",
        heading_ar: "4. استراتيجية الدفاع في العمق — الطبقات الأربع",
        content_en: `**Defense in Depth** is the strategic philosophy of layering multiple defensive safeguards so that, even if an adversary breaches one measure, the next layer still preserves system integrity.

| Layer | Primary Measure & Technology | Function in Defense in Depth |
|---|---|---|
| **Layer 1: Network Entry** | Firewall | Blocks unauthorized incoming and outgoing connections at network entry points. |
| **Layer 2: Communication Path** | VPN & Encryption | Encrypts network transit data, protecting remote links and branch traffic from snooping. |
| **Layer 3: Server Placement** | DMZ (Demilitarized Zone) | Isolates public-facing servers so internal databases remain untouched if a public server falls. |
| **Layer 4: Endpoints** | Antivirus & OS Updates | Protects individual user devices, desktops, and servers from malware execution and unpatched vulnerabilities. |

*Core Rule:* An organization that layers all four barriers ensures that a single point of failure never exposes its entire digital infrastructure.`,
        content_ar: `**الدفاع في العمق (Defense in Depth)** هو مفهوم تطبيق تدابير أمنية متعددة الطبقات بحيث إذا اختُرقت طبقة أمنية، فإن الطبقة التي تليها تواصل حماية النظام.

| الطبقة الدفاعية | الإجراء والتقنية المستخدمة | الدور في استراتيجية الدفاع في العمق |
|---|---|---|
| **الطبقة 1: مدخل الشبكة** | جدار الحماية (Firewall) | حظر ومنع الاتصالات غير المصرح بها عند مداخل ومخارج الشبكة. |
| **الطبقة 2: مسار الاتصال** | الشبكة الافتراضية الخاصة (VPN) | تشفير مسار نقل البيانات لحماية الموظفين عن بعد وحركة مرور الفروع من التنصت. |
| **الطبقة 3: وضع الخوادم** | المنطقة المعزولة (DMZ) | عزل الخوادم العامة بحيث تظل قواعد البيانات الداخلية محمية حتى لو سقط خادم ويب. |
| **الطبقة 4: الأجهزة الطرفية** | برامج مكافحة الفيروسات وتحديثات النظام | حماية أجهزة المستخدمين والخوادم الفردية من البرمجيات الخبيثة والثغرات غير المعالجة. |

*القاعدة الجوهرية:* المؤسسة التي تطبق هذه الطبقات الأربع تضمن أن اختراق عنصر واحد لن يؤدي إلى انهيار منظومة الأمان بالكامل.`,
      },
      {
        heading_en: "5. The Concept of Zero Trust",
        heading_ar: "5. مفهوم انعدام الثقة (Zero Trust)",
        content_en: `Traditional network security focused on guarding a **perimeter**, operating under the assumption that *"everything inside the organization's office network is safe, and everything outside is hostile."*

**Why Perimeter Defense Broke Down:**
With the explosion of cloud platforms, mobile devices, and remote work, employees access systems from homes, hotels, and cafes. The boundary between "inside" and "outside" has completely blurred. Moreover, internal threats or compromised inside laptops can move laterally if trusted implicitly.

**The Zero Trust Principle:**
**"Never trust, always verify."**
Under Zero Trust, the network does NOT grant trust to any device or user automatically—even when connected directly to the office Ethernet. Every single access request must verify user identity, device posture, and granular authorization rights every time.`,
        content_ar: `اعتمد الأمان التقليدي للشبكات تاريخياً على حماية **المحيط الأمني (Perimeter)**، انطلاقاً من فرضية أن: *«كل ما بداخل شبكة المؤسسة آمن وموثوق، وكل ما خارجها خطير ومعادٍ»*.

**لماذا سقط مفهوم المحيط الأمني التقليدي؟**
مع انتشار الحوسبة السحابية والعمل عن بعد، بات الموظفون يدخلون على الأنظمة من المنازل والمقاهي والسفر. ونتيجة لذلك، تلاشت الحدود الفاصلة بين 'الداخل' و'الخارج'. بالإضافة إلى ذلك، فإن منح الثقة التلقائية للأجهزة الداخلية يتيح لأي جهاز مصاب داخل المؤسسة التحرك بحرية وإصابة باقي الشبكة.

**مبدأ انعدام الثقة (Zero Trust):**
**«لا تثق بأي طرف أبداً، وتحقق دائماً من كل شيء (Never trust, always verify).»**
وفق نهج انعدام الثقة، لا يمنح النظام الثقة لأي جهاز أو مستخدم بشكل مسبق أو تلقائي، حتى لو كان متصلاً من داخل مقر المؤسسة. بل يتم التحقق الصارم من الهوية وصلاحيات الوصول مع كل طلب اتصال على حدة.`,
      },
    ],
    pause_and_think: [
      {
        q_en: "Why is it safer to place a public web server in a DMZ rather than inside the internal network?",
        q_ar: "لماذا يعد وضع خادم ويب عام في منطقة معزولة (DMZ) أكثر أماناً من وضعه داخل الشبكة الداخلية للمؤسسة؟",
        remember_en: "Remember: The DMZ is a quarantine buffer zone. Public-facing servers (Web & Mail) belong in the DMZ, while confidential assets (Databases) must strictly reside inside the protected internal LAN.",
        remember_ar: "تذكّر: الـ DMZ منطقة عازلة ومحصورة؛ خوادم الويب والبريد المتاحة للجمهور توضع في الـ DMZ، بينما قواعد البيانات الحساسة تبقى حصراً داخل الشبكة الداخلية المحمية.",
        be_careful_en: "Be careful: Never put a database server in the DMZ! The DMZ isolates web servers so that even if a hacker breaches them, the internal firewall prevents them from accessing internal company databases.",
        be_careful_ar: "انتبه جيداً: إياك أن تضع خادم قواعد البيانات في الـ DMZ! الـ DMZ تعزل خادم الويب بحيث إذا تم اختراقه، يمنعه جدار الحماية الداخلي من الوصول لقواعد البيانات والشبكة الداخلية.",
        a_en: "Because placing public web servers in an isolated DMZ contains any potential breach. If an attacker compromises the web server, they remain trapped within the DMZ and cannot directly access internal network resources or confidential databases.",
        a_ar: "لأن وضع خوادم الويب في منطقة معزولة (DMZ) يحصر أثر الاختراق؛ فإذا نجح مهاجم في اختراق خادم الويب، يظل محاصراً داخل الـ DMZ ويعجز عن التسلل المباشر للشبكة الداخلية أو قواعد البيانات الحساسة للمؤسسة.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain why layering several security measures (defense in depth) protects an organization better than relying on a firewall alone. Refer to: what happens if one measure is breached.",
        q_ar: "اشرح لماذا يوفر تطبيق تدابير أمنية متعددة الطبقات (الدفاع في العمق) حماية أفضل للمؤسسة مقارنة بالاعتماد على جدار حماية منفرد. استند إلى: ماذا يحدث إذا تم اختراق أحد التدابير.",
        type: "WRITTEN",
      },
      {
        q_en: "Which of the following is NOT an appropriate use case for a VPN? A) Connecting safely from home to an organization's network, B) Connecting offices in different locations safely, C) Automatically deleting files infected with viruses, D) Encrypting communication content on public Wi-Fi.",
        q_ar: "أي من الخيارات التالية لا يمثل استخداماً مناسباً للشبكة الافتراضية الخاصة (VPN)؟ أ) الاتصال الآمن من المنزل بشبكة المؤسسة، ب) ربط المكاتب في مواقع مختلفة بأمان، ج) الحذف التلقائي للملفات المصابة بالفيروسات، د) تشفير محتوى الاتصال عبر شبكات Wi-Fi العامة.",
        type: "MCQ",
      },
    ],
  },

  // ==================== LESSON 2-3 ====================
  {
    id: "2-3",
    unit: 2,
    lesson_number: "2-3",
    title_en: "Incident Response and Risk Management",
    title_ar: "الاستجابة للحوادث وإدارة المخاطر",
    learning_objectives_en: [
      "Explain what a security incident is and describe the stages of incident response in the correct order.",
      "Apply the idea of risk assessment by prioritizing risks according to their impact and likelihood.",
    ],
    learning_objectives_ar: [
      "شرح مفهوم الحادث الأمني ووصف مراحل الاستجابة للحوادث بالترتيب الصحيح.",
      "تطبيق فكرة تقييم المخاطر من خلال تحديد أولويات المخاطر وفقاً لتأثيرها واحتمالية حدوثها.",
    ],
    key_terms: [
      {
        term_en: "Security Incident",
        term_ar: "الحادث الأمني",
        def_en: "A situation in which actual damage occurs due to an information security problem.",
        def_ar: "حالة يحدث فيها ضرر أو خسارة فعلية نتيجة مشكلة في أمان المعلومات.",
      },
      {
        term_en: "Incident Response: 6 Stages",
        term_ar: "المراحل الست للاستجابة للحوادث",
        def_en: "The ordered procedure for handling security incidents: Preparation → Detection → Containment → Eradication → Recovery → Prevention of Recurrence.",
        def_ar: "الإجراءات المرتبة للتعامل مع الحوادث الأمنية: الاستعداد → الاكتشاف → الاحتواء → الاستئصال → الاستعادة → منع التكرار.",
      },
      {
        term_en: "Containment",
        term_ar: "الاحتواء",
        def_en: "Limiting the scope of impact and isolating compromised systems so damage does not spread further across the network.",
        def_ar: "حصر نطاق الأثر وعزل الأنظمة والأجهزة المصابة حتى لا يتفشى الضرر وينتشر لباقي أجهزة الشبكة.",
      },
      {
        term_en: "Eradication",
        term_ar: "الاستئصال (إزالة التهديد)",
        def_en: "Removing the root cause of the security incident, such as deleting malware and eliminating system backdoors.",
        def_ar: "إزالة السبب الجذري للحادث الأمني بشكل كامل، مثل حذف البرمجيات الخبيثة وإغلاق الثغرات المستغلة.",
      },
      {
        term_en: "Risk",
        term_ar: "المخاطرة",
        def_en: "The possibility of an information security problem occurring in the future, and its potential impact.",
        def_ar: "احتمال وقوع مشكلة في أمان المعلومات مستقبلاً، وحجم الأثر أو الضرر المترتب عليها.",
      },
      {
        term_en: "Impact",
        term_ar: "التأثير",
        def_en: "How much damage or loss occurs if the risk actually materializes.",
        def_ar: "مقدار وحجم الضرر أو الخسارة الناتجة إذا تحققت المخاطرة بالفعل.",
      },
      {
        term_en: "Likelihood",
        term_ar: "الاحتمالية",
        def_en: "How probable it is that the security risk will actually occur.",
        def_ar: "مدى احتمال أو نسبة إمكانية وقوع المخاطرة الأمنية في الواقع.",
      },
      {
        term_en: "Risk Evaluation Matrix",
        term_ar: "مصفوفة تقييم المخاطر",
        def_en: "A tool that prioritizes risks based on the formula: Risk Size = Impact × Likelihood, addressing high-impact, high-likelihood risks first.",
        def_ar: "أداة لتحديد أولويات معالجة المخاطر بالمعادلة: حجم الخطر = التأثير × الاحتمالية، مع البدء بالمخاطر ذات التأثير المرتفع والاحتمالية المرتفعة أولاً.",
      },
    ],
    sections: [
      {
        heading_en: "1. What is a Security Incident?",
        heading_ar: "1. ما هو الحادث الأمني؟",
        content_en: `Even in well-defended environments, security breaches can happen. A **Security Incident** is defined as a situation in which actual damage occurs due to an information security problem.

When an incident occurs, chaotic, unorganized reactions make the damage much worse. Organizations must recognize the distinct types of security incidents:

| Incident Type | Description & Example |
|---|---|
| **Information Leak (Data Breach)** | Personal information, passwords, or proprietary customer data is exposed or leaked to unauthorized external parties. |
| **Data Tampering** | System databases, customer balances, or web pages are maliciously altered without authorization. |
| **Service Outage** | Critical servers or websites become unresponsive and unavailable due to DoS attacks, server crashes, or hardware failure. |
| **Ransomware Infection** | Malicious software encrypts organizational files and locks access, demanding a ransom to restore operations. |`,
        content_ar: `حتى مع أفضل أنظمة الحماية، قد تقع خروقات أمنية. ويُعرَّف **الحادث الأمني (Security Incident)** بأنه: حالة يحدث فيها ضرر أو خسارة فعلية نتيجة مشكلة في أمان المعلومات.

عند وقوع حادث أمني، فإن التصرف العشوائي غير المخطط له يزيد من حجم الكارثة. وتنقسم الحوادث الأمنية إلى أنواع نموذجية واضحة:

| نوع الحادث الأمني | الوصف والأمثلة |
|---|---|
| **تسريب المعلومات (Data Leak)** | خروج وتسريب معلومات شخصية أو بيانات سرية خاصة بالعملاء إلى أطراف خارجية غير مصرح بها. |
| **التلاعب بالبيانات (Data Tampering)** | تعديل وتغيير البيانات داخل النظام دون تصريح (مثل تعديل درجات الطلاب أو الأرصدة البنكية). |
| **انقطاع الخدمة (Service Outage)** | توقف خوادم أو مواقع المؤسسة عن العمل وعجز المستخدمين عن الوصول إليها نتيجة هجمات حجب الخدمة أو تعطل الخادم. |
| **الإصابة ببرمجيات الفدية (Ransomware)** | تشفير ملفات المؤسسة وقفل الوصول إليها ومطالبة الضحية بدفع فدية مالية لاستعادة البيانات. |`,
      },
      {
        heading_en: "2. The Flow of Incident Response — The 6 Ordered Stages",
        heading_ar: "2. خطوات الاستجابة للحوادث — المراحل الست بالترتيب",
        content_en: `When a security incident strikes, an organization must progress through **six ordered stages**:

| Stage Number & Name | Key Actions in this Stage | Critical Practical Example |
|---|---|---|
| **① Preparation** | Establish emergency procedures, train incident teams, and create backups in advance. | Creating offline backup policies and incident communication contacts before an attack occurs. |
| **② Detection** | Discover and confirm that an anomaly is indeed a security breach. | Network monitoring alarms detect massive unauthorized data outbound traffic. |
| **③ Containment** | Limit the blast radius and scope of impact so damage does not spread further. | **Immediately disconnecting the infected workstation from the network** to stop malware propagation. |
| **④ Eradication** | Completely remove the root cause of the incident. | Scanning all systems, deleting malware executables, and patching the exploited vulnerability. |
| **⑤ Recovery** | Restore systems and operational services to a safe, normal operational state. | Restoring clean data files from known uninfected backups and verifying system health. |
| **⑥ Prevention of Recurrence** | Conduct root cause analysis and upgrade safeguards so the incident never repeats. | Documenting lessons learned, retraining staff against phishing, and enforcing tighter firewall rules. |

**Why Strict Order Matters:**
- **Containment must precede Eradication:** You must isolate the infected system first; otherwise, while you spend time analyzing malware, the virus spreads across the entire network.
- **Eradication must precede Recovery:** If you restore systems from backup *before* removing the malware or patching the backdoor, the attacker or virus will immediately re-infect the restored system!`,
        content_ar: `عند وقوع حادث أمني، تتبع المؤسسة مساراً منظماً يتكون من **ست مراحل مرتبة تسلسلياً**:

| رقم واسم المرحلة | الإجراءات الرئيسية في هذه المرحلة | مثال عملي وتطبيقي |
|---|---|---|
| **① التحضير والتعيين (Preparation)** | وضع خطط الطوارئ وتشكيل فرق الاستجابة وإنشاء النسخ الاحتياطية مسبقاً. | إعداد سياسات النسخ الاحتياطي وتحديد مسؤوليات الفريق قبل وقوع أي حادث. |
| **② الاكتشاف (Detection)** | اكتشاف وتأكيد وقوع حادث أمني حقيقي عبر أنظمة المراقبة والإنذار. | إطلاق جرس إنذار عند ملاحظة محاولات متكررة لاختراق خادم الشركة. |
| **③ الاحتواء (Containment)** | حصر نطاق الضرر وعزل الجزء المتأثر حتى لا ينتشر الأثر لباقي الأجهزة. | **فصل الحاسوب المصاب عن الشبكة فوراً** لمنع انتقال الفيروس لباقي الحواسيب. |
| **④ الاستئصال وإزالة التهديد (Eradication)** | القضاء التام على مسببات الحادث وسد الثغرات المستغلة. | حذف البرمجيات الخبيثة وتطهير النظام وإغلاق المنافذ المفتوحة. |
| **⑤ الاستعادة (Recovery)** | إعادة تشغيل الأنظمة والخدمات إلى وضعها الطبيعي والآمن. | استرجاع البيانات النظيفة من النسخ الاحتياطية الموثوقة والتأكد من استقرار الخدمة. |
| **⑥ منع التكرار والدروس المستفادة (Prevention of Recurrence)** | تحليل الأسباب وتوثيق الدروس وتحديث الضوابط لمنع تكرار الحادث. | توثيق كيفية حدوث الاختراق، وتدريب الموظفين، وتشديد سياسات كلمات المرور وجدار الحماية. |

**لماذا الترتيب التسلسلي حاسم؟**
- **الاحتواء يجب أن يسبق الاستئصال:** لأن عزل الجهاز المصاب يوقف انتشار العدوى لباقي الشبكة فوراً بينما يتم البحث عن سبب المشكلة.
- **الاستئصال يجب أن يسبق الاستعادة:** لأنك إذا استعدت النظام من النسخة الاحتياطية قبل حذف الفيروس وسد الثغرة، فسيصاب النظام النظيف مجدداً فور استرجاعه!`,
      },
      {
        heading_en: "3. The Concept of Risk Assessment",
        heading_ar: "3. مفهوم تقييم المخاطر وتحديد الأولويات",
        content_en: `An organization cannot eliminate all risks simultaneously because financial and human resources are finite. Therefore, organizations prioritize risks systematically using **Risk Assessment**.

**The Risk Sizing Formula:**
$$\text{Risk Size} = \text{Impact} \times \text{Likelihood}$$

1. **Impact:** How much financial, operational, or legal damage occurs if the risk actually materializes.
2. **Likelihood:** How probable it is that the security threat will actually occur.

**The Risk Evaluation Matrix:**

| | **Likelihood: Low (1)** | **Likelihood: Medium (2)** | **Likelihood: High (3)** |
|---|---|---|---|
| **Impact: Large (3)** | Medium Priority (3) | High Priority (6) | **TOP PRIORITY (9) — Address First!** |
| **Impact: Medium (2)** | Low Priority (2) | Medium Priority (4) | High Priority (6) |
| **Impact: Small (1)** | Lowest Priority (1) | Low Priority (2) | Medium Priority (3) |

**Decision Rule:** Risks scoring highest in both **Impact and Likelihood** receive top budget and immediate mitigation. Teams systematically work downward from the top-priority quadrant.`,
        content_ar: `لا تستطيع أي مؤسسة معالجة كافة المخاطر الأمنية في وقت واحد، لأن الموارد البشرية والمالية محدودة. لذلك، تعتمد المؤسسات أسلوباً علمياً لتحديد الأولويات يُعرف بـ **تقييم المخاطر (Risk Assessment)**.

**معادلة حساب حجم الخطر:**
$$\text{حجم الخطر} = \text{التأثير} \times \text{الاحتمالية}$$

1. **التأثير (Impact):** مقدار وحجم الضرر أو الخسارة التي تقع في حال تحقق الخطر فعلياً.
2. **الاحتمالية (Likelihood):** مدى احتمال أو نسبة تكرار وقوع هذا الخطر في الواقع.

**مصفوفة تقييم المخاطر وتحديد الأولويات:**

| | **احتمالية منخفضة (1)** | **احتمالية متوسطة (2)** | **احتمالية مرتفعة (3)** |
|---|---|---|---|
| **تأثير كبير (3)** | أولوية متوسطة (3) | أولوية عالية (6) | **الأولوية القصوى (9) — تُعالج أولاً!** |
| **تأثير متوسط (2)** | أولوية منخفضة (2) | أولوية متوسطة (4) | أولوية عالية (6) |
| **تأثير صغير (1)** | أدنى أولوية (1) | أولوية منخفضة (2) | أولوية متوسطة (3) |

**قاعدة القرار المهنية:** المخاطر التي تجمع بين **تأثير كبير واحتمالية مرتفعة** تُمنح الأولوية القصوى وتُوجَّه إليها الجهود والميزانيات فوراً قبل غيرها.`,
      },
    ],
    pause_and_think: [
      {
        q_en: "Why must containment come before eradication in the six-stage incident response?",
        q_ar: "لماذا يجب أن تسبق مرحلة الاحتواء مرحلة الاستئصال في الاستجابة للحوادث المكونة من 6 مراحل؟",
        remember_en: "Remember: The 6 stages of incident response must strictly follow chronological order: Preparation → Detection/Analysis → Containment → Eradication → Recovery → Post-Incident Activity.",
        remember_ar: "تذكّر: مراحل الاستجابة الست للحوادث السيبرانية يجب أن تُنفذ بترتيبها الزمني الصارم: الإعداد ← الاكتشاف ← الاحتواء ← الاستئصال ← الاستعادة ← الدروس المستفادة.",
        be_careful_en: "Be careful: Never rush into eradication before containment! If you try to clean infected files without isolating devices from the network, malware will spread to other nodes.",
        be_careful_ar: "انتبه: إياك أن تبدأ بالاستئصال قبل الاحتواء! إذا حاولت تنظيف الملفات قبل عزل الأجهزة المصابة عن الشبكة، فسيقوم المهاجم بنشر الإصابة لباقي أجهزة المؤسسة فوراً.",
        a_en: "Because containment isolates infected machines to prevent the attack from spreading across the organization. Attempting eradication first without isolation allows malware to propagate freely while under remediation.",
        a_ar: "لأن الاحتواء يعزل الأنظمة المصابة فوراً ويمنع انتشار الهجوم لباقي الشبكة. لو بدأنا بالاستئصال دون عزل، لتحرك المهاجم وأصاب أجهزة أخرى قبل القضاء عليه.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain why the six stages of incident response must be carried out in order, using recovery and eradication as an example. Refer to: what happens if the cause is not removed.",
        q_ar: "اشرح لماذا يجب تنفيذ المراحل الست للاستجابة للحوادث بالترتيب، مستعيناً بمرحلتي الاستعادة والاستئصال كمثال. استند إلى: ماذا يحدث إذا لم يتم إزالة السبب أولاً.",
        type: "WRITTEN",
      },
      {
        q_en: "Which of the following is NOT an appropriate example of a security incident? A) Data was encrypted by a ransomware infection, B) Customer information was leaked through unauthorized access, C) A software update was performed to add new features, D) A web service became unavailable due to a server attack.",
        q_ar: "أي من الخيارات التالية لا يمثل مثالاً على حادث أمني؟ أ) تشفير البيانات بواسطة برمجية فدية خبيثة، ب) تسريب بيانات العملاء عبر وصول غير مصرح به، ج) إجراء تحديث للبرنامج لإضافة ميزات جديدة، د) توقف خدمة ويب بسبب هجوم على الخادم.",
        type: "MCQ",
      },
    ],
  },

  // ==================== UNIT 3: WEB APPLICATIONS ====================
  {
    id: "3-1",
    unit: 3,
    lesson_number: "3-1",
    title_en: "The Overall Structure of Web Applications",
    title_ar: "البنية العامة لتطبيقات الويب",
    learning_objectives_en: [
      "Explain what a web application is and describe the roles of its three tiers: frontend, backend, and database.",
      "Trace how the three tiers cooperate to turn a user's action into a result, using familiar services as examples.",
    ],
    learning_objectives_ar: [
      "شرح مفهوم تطبيق الويب ووصف وظائف طبقاته الثلاث: الواجهة الأمامية، والواجهة الخلفية، وقاعدة البيانات.",
      "تتبع كيفية تعاون الطبقات الثلاث لتحويل إجراء المستخدم إلى نتيجة، مع ذكر أمثلة على خدمات مألوفة كالمتجر والفيديو وشبكات التواصل.",
    ],
    key_terms: [
      {
        term_en: "Web Application",
        term_ar: "تطبيق الويب",
        def_en: "An application used through a web browser with no dedicated software to install.",
        def_ar: "برنامج يتم تشغيله والوصول إليه واستخدامه عبر متصفح الويب دون الحاجة لتثبيت برامج مخصصة محلياً.",
      },
      {
        term_en: "Frontend",
        term_ar: "الواجهة الأمامية",
        def_en: "The screen component that users see directly. It runs on the browser and accepts user input.",
        def_ar: "الجزء المرئي الذي يراه المستخدم مباشرة على المتصفح ويستقبل مدخلاته وإجراءاته ونقرات الأزرار.",
      },
      {
        term_en: "Backend",
        term_ar: "الواجهة الخلفية",
        def_en: "The server-side processing that users do not see. It processes data and makes decisions.",
        def_ar: "خادم المعالجة الخفي الذي لا يراه المستخدم، مسؤول عن معالجة البيانات واتخاذ القرارات والمصادقة والتحقق.",
      },
      {
        term_en: "Database",
        term_ar: "قاعدة البيانات",
        def_en: "A system that organizes, stores, and manages data permanently and retrieves it upon request.",
        def_ar: "نظام ينظم ويخزن البيانات وسجلات المستخدمين بشكل دائم ومؤمن ويسترجعها عند طلب الواجهة الخلفية.",
      },
      {
        term_en: "Three-Tier Architecture",
        term_ar: "الهيكل ثلاثي الطبقات",
        def_en: "A software architecture comprising three cooperating layers: presentation, business logic, and data storage.",
        def_ar: "بنية برمجية تتكون من ثلاث طبقات رئيسة متعاونة: العرض (أمامية)، والمعالجة (خلفية)، والتخزين (قاعدة بيانات).",
      },
    ],
    sections: [
      {
        heading_en: "1. What is a Web Application?",
        heading_ar: "1. مفهوم تطبيق الويب ومقارنته بالتطبيقات المكتبية",
        content_en: "A web application is software accessed through a web browser (e.g. YouTube, Amazon, Google Maps, Gmail) without installing dedicated local programs. Traditional desktop software requires local installation.",
        content_ar: "تطبيق الويب هو برنامج يعمل داخل متصفح الإنترنت دون الحاجة لتثبيت برامج على الجهاز (مثل: يوتيوب، أمازون، خرائط جوجل، جيميل)، بينما التطبيقات المكتبية كالمشغل والآلة الحاسبة تحتاج لتثبيت محلي.",
      },
      {
        heading_en: "2. The Three Tiers of a Web Application",
        heading_ar: "2. الطبقات الثلاث لتطبيقات الويب وأدوارها",
        content_en: "Frontend (presentation & user input capture) + Backend (server processing, logic, authentication & payments) + Database (permanent data persistence & query retrieval).",
        content_ar: "الواجهة الأمامية (عرض الشاشات وجمع المدخلات) + الواجهة الخلفية (المعالجة والقرارات والمصادقة والدفع) + قاعدة البيانات (التخزين الدائم واسترجاع السجلات).",
      },
      {
        heading_en: "3. The Flow of How the Three Tiers Cooperate",
        heading_ar: "3. دورة تدفق الطلب المعتمدة في 6 خطوات",
        content_en: "1. User enters keywords in frontend -> 2. Frontend dispatches request to backend -> 3. Backend queries database -> 4. Database returns records -> 5. Backend formats response -> 6. Frontend displays result.",
        content_ar: "1. يدخل المستخدم كلمة البحث في الأمامية -> 2. ترسل الأمامية الطلب للخلفية -> 3. تستعلم الخلفية من قاعدة البيانات -> 4. تعيد قاعدة البيانات السجلات للخلفية -> 5. تنظم الخلفية النتائج -> 6. تعرض الأمامية النتائج للمستخدم.",
      },
    ],
    pause_and_think: [
      {
        q_en: "When you type in a search box and see results, which tier collected your input, and which tier found the answer?",
        q_ar: "عندما تكتب في مربع البحث وترى النتائج، أي طبقة جمعت مدخلاتك، وأي طبقة عثرت على الإجابة؟",
        remember_en: "Remember: The frontend collects inputs; the backend queries; the database stores and retrieves the records.",
        remember_ar: "تذكّر: الواجهة الأمامية تجمع المدخلات، الواجهة الخلفية تعالج وتستعلم، وقاعدة البيانات تبحث وتسترجع السجلات.",
        be_careful_en: "Be careful: The frontend never queries the database directly; it must always communicate through the backend.",
        be_careful_ar: "انتبه: الواجهة الأمامية لا تتصل بقاعدة البيانات مباشرة لأسباب أمنية، بل تمر دائماً عبر الواجهة الخلفية.",
        a_en: "The frontend collected the input via the browser, while the backend and database searched and retrieved the answer.",
        a_ar: "الواجهة الأمامية جمعت المدخلات عبر شاشة المتصفح، بينما الواجهة الخلفية وقاعدة البيانات بحثتا واسترجعتا النتيجة.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain the roles of the three tiers of a web application and trace their cooperation when searching for a product in an online store.",
        q_ar: "اشرح وظائف الطبقات الثلاث لتطبيق الويب وتتبع كيفية تعاونها عند البحث عن منتج في متجر إلكتروني.",
        type: "WRITTEN",
      },
      {
        q_en: "Which tier is responsible for aggregating view counts and selecting recommended videos in a video sharing site? A) Frontend, B) Backend, C) Database, D) Network.",
        q_ar: "أي طبقة مسؤولة عن تجميع عدد المشاهدات واختيار الفيديوهات المقترحة في موقع مشاركة الفيديو؟ أ) الواجهة الأمامية، ب) الواجهة الخلفية، ج) قاعدة البيانات، د) شبكة الاتصال.",
        type: "MCQ",
      },
    ],
  },
  {
    id: "3-2",
    unit: 3,
    lesson_number: "3-2",
    title_en: "Web Application Communication Methods",
    title_ar: "طرق اتصال تطبيقات الويب",
    learning_objectives_en: [
      "Understand the Client-Server architecture and trace the complete Request-Response lifecycle.",
      "Distinguish between HTTP and HTTPS, identifying the critical security role of TLS encryption.",
      "Compare the HTTP methods GET and POST, selecting the correct method for retrieval vs. state mutation/security.",
      "Interpret standard HTTP status codes (200 OK, 404 Not Found, 500 Internal Server Error) to diagnose web issues.",
      "Explain how Application Programming Interfaces (APIs) and JSON enable structured, asynchronous data interchange.",
    ],
    learning_objectives_ar: [
      "فهم نموذج العميل والخادم (Client-Server) وتتبع دورة الطلب والاستجابة الكاملة في الويب.",
      "التمييز بين بروتوكول HTTP العادي وبروتوكول HTTPS الآمن وتوضيح الدور الحيوي لتشفير TLS.",
      "المقارنة بين طريقتي الاتصال GET وPOST واختيار الطريقة المناسبة للبحث مقابل إرسال النماذج والبيانات الحساسة.",
      "تفسير دلالات رموز الحالة الأساسية (200 نجاح، 404 غير موجود، 500 خطأ خادم) لتشخيص أخطاء الاتصال.",
      "شرح كيفية استخدام واجهات برمجة التطبيقات (API) وصيغة JSON لتبادل البيانات المهيكلة بسلاسة بين الأنظمة.",
    ],
    key_terms: [
      {
        term_en: "Client",
        term_ar: "العميل",
        def_en: "The device or browser program that initiates requests to fetch resources or submit actions.",
        def_ar: "البرنامج أو الجهاز (مثل متصفح الويب) الذي يبادر بإرسال الطلبات للحصول على الموارد أو تنفيذ العمليات.",
      },
      {
        term_en: "Server",
        term_ar: "الخادم",
        def_en: "A computer that continuously listens for incoming requests, executes business logic, and returns responses.",
        def_ar: "حاسوب متصل بالشبكة يستمع باستمرار للطلبات الواردة ويعالج منطق التطبيق ويعيد الاستجابات المناسبة.",
      },
      {
        term_en: "Request-Response Cycle",
        term_ar: "دورة الطلب والاستجابة",
        def_en: "The standardized exchange where every user action triggers a Request from the client and terminates with a Response from the server.",
        def_ar: "التبادل المعياري في الويب حيث يبدأ كل إجراء بطلب (Request) من العميل وينتهي باستجابة (Response) من الخادم.",
      },
      {
        term_en: "HTTP vs HTTPS",
        term_ar: "بروتوكول HTTP مقابل HTTPS",
        def_en: "HTTP transmits plain text; HTTPS layers TLS encryption to safeguard data privacy and integrity against interception.",
        def_ar: "بروتوكول HTTP ينقل البيانات كنص عادي مكشوف، بينما يضيف HTTPS طبقة تشفير أمني TLS لحماية البيانات من التجسس.",
      },
      {
        term_en: "GET Method",
        term_ar: "طريقة GET",
        def_en: "An HTTP method used to retrieve data from a server; parameters are appended visibly to the URL.",
        def_ar: "طريقة اتصال مخصصة لطلب واسترجاع الموارد من الخادم دون تعديلها، وتُمرر بياناتها علناً في شريط عنوان المتصفح (URL).",
      },
      {
        term_en: "POST Method",
        term_ar: "طريقة POST",
        def_en: "An HTTP method used to send data securely enclosed within the request body to create or mutate server state.",
        def_ar: "طريقة اتصال مخصصة لإرسال البيانات داخل جسم الطلب (Body) مخفية عن الرابط لإنشاء أو تعديل السجلات وحماية البيانات الحساسة.",
      },
      {
        term_en: "Status Codes",
        term_ar: "رموز الحالة",
        def_en: "Three-digit numeric codes returned by servers: 200 (OK/Success), 404 (Not Found), 500 (Internal Server Error).",
        def_ar: "أرقام ثلاثية قياسية يعيدها الخادم مع كل استجابة لبيان نتيجة الطلب: 200 (نجاح)، 404 (المورد غير موجود)، 500 (خطأ خادم داخلي).",
      },
      {
        term_en: "API (Application Programming Interface)",
        term_ar: "واجهة برمجة التطبيقات",
        def_en: "A set of protocols and rules that allow diverse applications and services to communicate and exchange data seamlessly.",
        def_ar: "مجموعة قواعد وبروتوكولات معيارية تسمح للبرامج والتطبيقات المختلفة بالتواصل وتبادل البيانات دون كشف تفاصيل الكود الداخلي.",
      },
      {
        term_en: "JSON (JavaScript Object Notation)",
        term_ar: "صيغة JSON",
        def_en: "A lightweight, human-readable data format organizing structured data into key-value pairs and arrays.",
        def_ar: "صيغة نصية خفيفة الوزن وسهلة القراءة لتنظيم البيانات المهيكلة على شكل أزواج (مفتاح: قيمة) ومصفوفات، وتعد المعيار الأول لتبادل بيانات الويب.",
      },
    ],
    sections: [
      {
        heading_en: "1. The Client-Server Model and Request-Response Cycle",
        heading_ar: "1. نموذج العميل والخادم ودورة الطلب والاستجابة المعتمدة",
        content_en: "Web communication relies on two distinct roles: The Client (the browser requesting resources) and The Server (the host listening, processing, and responding). Every web transaction follows a three-step cycle: 1) Client initiates HTTP Request, 2) Server executes logic and queries database, 3) Server returns HTTP Response with status code and payload.",
        content_ar: "يقوم اتصال الويب بالكامل على طرفين رئيسين: العميل (Client - جهاز ومتصفح المستخدم الذي يطلب البيانات) والخادم (Server - الحاسوب المركزي الذي يستمع ويعالج وينفذ منطق الأعمال). تدور العملية في دورة من 3 خطوات: 1) يرسل العميل طلب (HTTP Request)، 2) يستقبل الخادم الطلب ويعالجه، 3) يعيد الخادم استجابة (HTTP Response) تحتوي على رمز حالة وبيانات.",
        key_points: [
          "العميل هو المبادر دائماً بإرسال الطلبات (Request-driven architecture)",
          "الخادم يستمع على منافذ الشبكة ولا يبادر بإرسال محتوى دون طلب مسبق",
          "نقطة تفتيش وسؤال تحقق: ما دور العميل وما دور الخادم في تطبيقات الويب؟ (العميل يرسل الطلب والخادم يعالج ويرد بالاستجابة)",
        ],
        examples: [
          "فتح موقع إخباري: متصفحك (عميل) يطلب صفحة المقال، وخادم الجريدة (خادم) يجهز المقال ويعيده لمتصفحك لعرضه.",
        ],
      },
      {
        heading_en: "2. HTTP vs. HTTPS and the TLS Security Shield",
        heading_ar: "2. بروتوكول HTTP مقابل بروتوكول HTTPS ودرع تشفير TLS",
        content_en: "HTTP (HyperText Transfer Protocol) transfers data as clear, unencrypted text. If intercepted on a public network, passwords and credit cards can be sniffed. HTTPS (HTTP Secure) wraps communication in TLS (Transport Layer Security) encryption, converting all transferred packets into unbreakable ciphertext.",
        content_ar: "بروتوكول HTTP ينقل البيانات كنص عادي مفتوح (Plain Text)؛ فإذا اعترض مخترق حزم البيانات على شبكة واي فاي عامة، يمكنه قراءة كلمات المرور والبيانات فوراً. بينما يضيف بروتوكول HTTPS طبقة تشفير أمني TLS تحول البيانات إلى شيفرة معقدة يستحيل قراءتها أو التلاعب بها أثناء انتقالها عبر الإنترنت.",
        key_points: [
          "حرف 'S' في HTTPS يرمز إلى كلمة Secure (آمن)",
          "تشفير TLS يضمن سريّة البيانات وسلامتها والتحقق من هوية الخادم",
          "نقطة تفتيش وسؤال تحقق: لماذا يعتبر HTTPS إلزامياً في صفحات تسجيل الدخول والتسوق؟ (لأنه يشفر كلمات المرور وبيانات البطاقات ويمنع التجسس)",
        ],
        examples: [
          "تسجيل الدخول في البنك: عبر HTTPS، لا يرى أي طرف على الشبكة سوى رموز مشفرة عشوائية غير مفهومة.",
        ],
      },
      {
        heading_en: "3. Communication Methods: GET vs. POST In Depth",
        heading_ar: "3. طرق الاتصال: مقارنة دقيقة بين GET و POST في الامتحانات",
        content_en: "GET is designed solely for data retrieval. Parameters are visible in the URL, can be bookmarked and cached, but MUST NOT be used for sensitive secrets. POST sends data hidden within the HTTP Request Body, supports large files, modifies server state, and is mandatory for logins, registrations, and transactions.",
        content_ar: "طريقة GET مخصصة لطلب وقراءة البيانات؛ تظهر بياناتها علناً في شريط العنوان (URL) ويمكن حفظها في المفضلة وتخزينها مؤقتاً، ولكن يمنع استخدامها مع كلمات المرور. بينما طريقة POST ترسل البيانات مخفية داخل جسم الطلب (Request Body)، وتُستخدم لإنشاء وتعديل البيانات وتسجيل الدخول والدفع الإلكتروني لضمان الأمان التام.",
        key_points: [
          "طريقة GET: تظهر في الرابط + مناسبة للبحث والتصفح + غير آمنة للمعلومات الحساسة",
          "طريقة POST: مخفية في جسم الطلب + مناسبة للنماذج وتسجيل الدخول والدفع + آمنة وسرية",
          "نقطة تفتيش وسؤال تحقق: أيهما أفضل للبحث في المتجر، وأيهما لتسجيل الدخول؟ (GET للبحث لتسهيل مشاركة الرابط، وPOST لتسجيل الدخول لحماية كلمة المرور)",
        ],
        examples: [
          "البحث عن حذاء رياضي: رابط GET مثل: /search?q=running-shoes",
          "إتمام الشراء والدفع: طلب POST يحمل بيانات بطاقة الائتمان والعنوان مخفية في جسم الطلب المشفر.",
        ],
      },
      {
        heading_en: "4. HTTP Status Codes: 200, 404, and 500 Diagnostics",
        heading_ar: "4. رموز استجابة الحالة (Status Codes) وتشخيص المشكلات",
        content_en: "Every server response begins with a three-digit status code. Code 200 (OK) indicates fulfillment success. Code 404 (Not Found) indicates a client-side error where the requested page or route does not exist. Code 500 (Internal Server Error) indicates an unexpected backend crash or database disruption despite a valid client request.",
        content_ar: "كل استجابة يعيدها الخادم تبدأ برمز رقمي ثلاثي يوضح مصير الطلب. الرمز 200 (OK) يعني نجاح العملية بالكامل. الرمز 404 (Not Found) يعني خطأ من جانب العميل بأن الرابط غير موجود أو تم حذفه. الرمز 500 (Internal Server Error) يعني أن الخادم تعطل برمجياً أو انقطع اتصاله بقاعدة البيانات أثناء التنفيذ.",
        key_points: [
          "رمز 200: نجاح الطلب وإعادة المحتوى السليم (Success)",
          "رمز 404: خطأ عميل - المورد أو الرابط غير موجود (Client Error)",
          "رمز 500: خطأ خادم - تعطل داخلي في كود المعالجة أو قاعدة البيانات (Server Error)",
          "نقطة تفتيش وسؤال تحقق: ماذا تفعل إذا رأيت رمز 404 وماذا إذا رأيت 500؟ (في 404 تتأكد من صحة الرابط، وفي 500 المشكلة من مبرمج الموقع وسيرفراته)",
        ],
        examples: [
          "تصفح صفحة محذوفة: يظهر للمستخدم صفحة 404 Not Found.",
          "عطل مفاجئ أثناء الدفع بسبب سقوط قاعدة البيانات: يرجع الخادم رمز 500 Internal Server Error.",
        ],
      },
      {
        heading_en: "5. APIs and JSON: The Modern Web Data Fabric",
        heading_ar: "5. واجهات برمجة التطبيقات (API) وصيغة تبادل البيانات (JSON)",
        content_en: "An API (Application Programming Interface) defines standardized endpoints through which frontends and backend services communicate. JSON (JavaScript Object Notation) is the lightweight, universal text format organizing data into key-value pairs. Together, they enable single-page applications to update content dynamically without full page refreshes.",
        content_ar: "واجهة برمجة التطبيقات (API) هي الوسيلة القياسية التي تمكن التطبيقات من تبادل البيانات والخدمات بسلاسة وأمان. وتستخدم صيغة JSON كنص خفيف الوزن ومنظم في أزواج (مفتاح: قيمة) ومصفوفات، مما يسمح للواجهة الأمامية بطلب بيانات وتحديث أجزاء من الشاشة فوراً دون إعادة تحميل كامل الصفحة.",
        key_points: [
          "الـ API يوفر قواعد معيارية ونقاط نهاية (Endpoints) لطلب الخدمات",
          "صيغة JSON خفيفة الوزن وسهلة القراءة للإنسان ومدعومة تلقائياً في المتصفحات",
          "نقطة تفتيش وسؤال تحقق: ما الفائدة الجوهرية للـ API وصيغة JSON؟ (تحديث أجزاء الصفحة بسرعة وسلاسة وتبادل البيانات بين الأنظمة المختلفة)",
        ],
        examples: [
          "تطبيق الطقس في هاتفك يتصل عبر API بمحطة الأرصاد ليستلم درجات الحرارة بصيغة JSON مثل: {\"city\": \"Cairo\", \"temp\": 28}.",
        ],
      },
    ],
    pause_and_think: [
      {
        q_en: "If a user submits their password using a GET request over plain HTTP on coffee shop Wi-Fi, what two major security vulnerabilities have occurred?",
        q_ar: "إذا أرسل مستخدم كلمة مروره باستخدام طلب GET عبر بروتوكول HTTP عادي على شبكة مقهى عامة، فما الثغرتان الأمنيتان الكبيرتان اللتان حدثتا؟",
        remember_en: "Remember: GET exposes parameters openly in the URL bar, and HTTP does not encrypt packet contents.",
        remember_ar: "تذكّر: طريقة GET تظهر البيانات علناً في شريط العنوان، وبروتوكول HTTP ينقل البيانات مكشوفة دون تشفير.",
        be_careful_en: "Be careful: Always pair HTTPS (TLS encryption) with the POST method for all credentials and sensitive operations.",
        be_careful_ar: "انتبه: يجب دائماً استخدام بروتوكول HTTPS المشفر مع طريقة POST لإخفاء وحماية كلمات المرور والبيانات الحساسة.",
        a_en: "1) GET revealed the password in the URL bar and browser history. 2) Plain HTTP transmitted the password as unencrypted plain text accessible to network sniffers.",
        a_ar: "1) طريقة GET جعلت كلمة المرور ظاهرة في شريط العنوان وسجل التصفح. 2) بروتوكول HTTP غير المشفر جعل كلمة المرور مكشوفة لأي شخص يتجسس على الشبكة.",
      },
      {
        q_en: "When a webpage shows a 500 Internal Server Error, whose responsibility is it to resolve the problem: the end-user or the backend engineering team?",
        q_ar: "عندما تظهر صفحة خطأ 500 Internal Server Error، على عاتق من تقع مسؤولية حل المشكلة: المستخدم النهائي أم فريق مهندسي الواجهة الخلفية؟",
        remember_en: "Remember: 4xx errors are client errors (like 404 mistyped URL); 5xx errors are server failures.",
        remember_ar: "تذكّر: أخطاء سلسلة 400 هي أخطاء من جانب العميل (مثل 404 لرابط خاطئ)، بينما أخطاء سلسلة 500 هي أعطال داخل الخادم نفسه.",
        be_careful_en: "Be careful: The user cannot fix a 500 error on their device; it requires fixing code or database connectivity on the server.",
        be_careful_ar: "انتبه: المستخدم لا يستطيع إصلاح خطأ 500 من جهازه؛ لأن المشكلة تتطلب فحص سجلات الخادم وإصلاح الكود البرمجي أو قاعدة البيانات.",
        a_en: "It is the backend engineering team's responsibility to inspect server logs, repair crashing code, or restore database connections.",
        a_ar: "هي مسؤولية فريق مهندسي الواجهة الخلفية لفحص سجلات أخطاء الخادم، وإصلاح الكود البرمجي المتعطل أو استعادة الاتصال بقاعدة البيانات.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Compare GET and POST methods regarding data location, security, and suitable use cases. (Ministry Assessment Model B)",
        q_ar: "ميز بين استخدام طريقة GET وطريقة POST، وحدد مواقف مناسبة لكل منهما. (كتاب التقييمات نموذج B)",
        type: "WRITTEN",
      },
      {
        q_en: "Which status code indicates an Internal Server Error? A) 200, B) 404, C) 500, D) 302.",
        q_ar: "أي من رموز الحالة التالية يُشير إلى خطأ داخلي في الخادم؟ أ) 200، ب) 404، ج) 500، د) 302.",
        type: "MCQ",
      },
      {
        q_en: "Explain why HTTPS is more secure than HTTP, and clarify the role of TLS encryption in protecting network communication. (Ministry Assessment p53)",
        q_ar: "لماذا يُعتبر بروتوكول HTTPS أكثر أماناً من HTTP؟ واشرح دور تشفير TLS في حماية الاتصال عبر الشبكة. (تقييمات الوزارة ص 53)",
        type: "WRITTEN",
      },
      {
        q_en: "Which format is widely used for structured data exchange between web applications and APIs? A) HTML, B) CSS, C) JSON, D) SQL.",
        q_ar: "أي من التالي يُعتبر صيغة شائعة لتبادل البيانات المهيكلة بين التطبيقات والـ API؟ أ) HTML، ب) CSS، ج) JSON، د) SQL.",
        type: "MCQ",
      },
    ],
  },
  {
    id: "3-3",
    unit: 3,
    lesson_number: "3-3",
    title_en: "Fundamentals of Frontend Technology",
    title_ar: "أساسيات تقنية الواجهة الأمامية",
    learning_objectives_en: [
      "Understand the cooperative roles of HTML, CSS, and JavaScript using the house construction analogy.",
      "Employ Semantic HTML elements (<header>, <nav>, <main>, <footer>) to structure clean, accessible pages.",
      "Explain the impact of semantic markup on accessibility (screen readers) and search engine optimization (SEO).",
      "Master the fundamentals of Responsive Web Design and the Mobile-First design strategy.",
      "Evaluate modern frontend frameworks and libraries (React, Vue, Next.js) and recognize when to use component-based tools.",
    ],
    learning_objectives_ar: [
      "فهم الأدوار المتكاملة للغات الواجهة الأمامية الثلاث (HTML وCSS وJavaScript) بالاعتماد على تشبيه بناء المنزل.",
      "تطبيق واستخدام عناصر لغة HTML الدلالية (<header> و<nav> و<main> و<footer>) لتنظيم صفحات واضحة ومعيارية.",
      "توضيح الأثر الجوهري للوسوم الدلالية في دعم إمكانية الوصول لقارئات الشاشة وتحسين ترتيب محركات البحث (SEO).",
      "إتقان مبادئ التصميم المتجاوب (Responsive Design) واستراتيجية نهج الأولوية للجوال (Mobile-First).",
      "المقارنة بين مكتبات وأطر عمل الواجهة الأمامية الحديثة (React وVue وNext.js) وإدراك فوائد البرمجة القائمة على المكونات.",
    ],
    key_terms: [
      {
        term_en: "HTML (HyperText Markup Language)",
        term_ar: "لغة توصيف النص الفائق (HTML)",
        def_en: "The standard markup language defining web page structure, text hierarchy, headings, forms, and core content.",
        def_ar: "لغة التوصيف القياسية المسؤولة عن بناء الهيكل الأساسي لصفحة الويب وتحديد العناوين والفقرات والجداول والمحتوى.",
      },
      {
        term_en: "CSS (Cascading Style Sheets)",
        term_ar: "صفحات الأنماط الانسيابية (CSS)",
        def_en: "The style sheet language used to format visual appearance, layout, typography, colors, and responsive adaptation.",
        def_ar: "لغة التنسيق المسؤولة عن التحكم في المظهر البصري والجمالي لصفحة الويب، بما يشمل الألوان والخطوط والمسافات والتخطيط.",
      },
      {
        term_en: "JavaScript (JS)",
        term_ar: "لغة جافاسكريبت (JavaScript)",
        def_en: "The programming language adding dynamic behavior, user interactivity, animation, and real-time updates without page reloads.",
        def_ar: "لغة البرمجة التي تمنح صفحة الويب الحيوية والتفاعلية، وتستجيب لنقرات المستخدم وتحدث البيانات فورياً دون إعادة تحميل الصفحة.",
      },
      {
        term_en: "Semantic HTML",
        term_ar: "لغة HTML الدلالية",
        def_en: "Using HTML tags that explicitly describe the meaning of content (e.g. <header>, <nav>, <main>, <footer>) rather than generic dividers.",
        def_ar: "استخدام وسوم HTML ذات معنى وصفي صريح يوضح دور المحتوى وطبيعته بدلاً من استخدام حاويات عامة غير معبرة.",
      },
      {
        term_en: "Accessibility (a11y) & Screen Readers",
        term_ar: "إمكانية الوصول وقارئات الشاشة",
        def_en: "Designing web pages so that people with visual and motor disabilities can navigate effortlessly using assistive tools.",
        def_ar: "تصميم صفحات الويب بأسلوب يمكن الأشخاص ذوي الإعاقة (خاصة البصرية) من تصفحها بسهولة عبر برامج قراءة الشاشة.",
      },
      {
        term_en: "SEO (Search Engine Optimization)",
        term_ar: "تحسين محركات البحث (SEO)",
        def_en: "Structuring web content so search engines (like Google) can accurately parse, index, and rank pages favorably.",
        def_ar: "هيكلة محتوى صفحة الويب بمعايير نظيفة تساعد محركات البحث (مثل جوجل) على فهمه وفهرسته ورفعه في نتائج البحث الأولى.",
      },
      {
        term_en: "Responsive Web Design",
        term_ar: "التصميم المتجاوب",
        def_en: "An approach to web design making pages automatically adapt their layout to fit all screen sizes (phones, tablets, PCs).",
        def_ar: "أسلوب تصميم يجعل عناصر وتخطيط صفحة الويب تتكيف وتتغير تلقائياً لتناسب مقاسات الشاشات المختلفة بمرونة وسلاسة.",
      },
      {
        term_en: "Mobile-First Design",
        term_ar: "نهج الأولوية للجوال",
        def_en: "Designing for small mobile screen viewports first, then progressively layering complex layouts for larger displays.",
        def_ar: "استراتيجية تبدأ بتصميم وبرمجة الموقع لشاشات الهواتف المحمولة أولاً، ثم التوسع تدريجياً وإضافة التنسيقات للشاشات الأكبر.",
      },
      {
        term_en: "React",
        term_ar: "مكتبة React",
        def_en: "A popular JavaScript library focused on building interactive user interfaces with reusable, modular components.",
        def_ar: "مكتبة جافاسكريبت شهيرة مخصصة لبناء واجهات المستخدم التفاعلية من خلال مكونات برمجية مجزأة وقابلة لإعادة الاستخدام.",
      },
      {
        term_en: "Next.js",
        term_ar: "إطار عمل Next.js",
        def_en: "A comprehensive production framework built on React providing built-in file-system routing and Server-Side Rendering (SSR).",
        def_ar: "إطار عمل متكامل وتجاري مبني فوق مكتبة React يوفر نظام توجيه تلقائي للصفحات ويدعم العرض في الخادم لتحقيق أقصى سرعة وأفضل SEO.",
      },
    ],
    sections: [
      {
        heading_en: "1. The Frontend Trio and the Building Construction Analogy",
        heading_ar: "1. ثلاثي الواجهة الأمامية وتشبيه بناء المنزل المعياري",
        content_en: "Every web page is built by three cooperative technologies: HTML (Structure - the concrete skeleton and walls), CSS (Aesthetics - paints, tiles, and interior styling), and JavaScript (Interactivity - electrical wiring, automatic doors, and elevators). Without HTML there is no document, without CSS it is plain and unstyled, and without JS it is completely static.",
        content_ar: "تتكون واجهة أي موقع ويب من تعاون ثلاث لغات رئيسة: لغة HTML (الهيكل - الأعمدة الخرسانية والجدران والأساسات)، ولغة CSS (التشطيب والمظهر - الدهانات والديكورات والألوان)، ولغة JavaScript (الحركة والذكاء - تمديدات الكهرباء والمصاعد والأبواب الأوتوماتيكية). بدون HTML لا يوجد هيكل، وبدون CSS تكون الصفحة باهتة، وبدون JS تكون الصفحة صامتة وجامدة.",
        key_points: [
          "HTML = الهيكل والمحتوى الأساسي (Structure)",
          "CSS = التنسيق البصري والمظهر والخطوط والألوان (Styling)",
          "JavaScript = السلوك التفاعلي والحركة والتحقق الفوري (Interactivity)",
          "نقطة تفتيش وسؤال تحقق: ما دور كل تقنية من التقنيات الثلاث في صفحة الويب؟ (HTML للهيكل، CSS للمظهر، وJavaScript للتفاعل)",
        ],
        examples: [
          "زر 'شراء الآن': HTML تنشئ عنصر الزر، CSS تجعله باللون الأخضر الجذاب وبحواف دائرية، وJavaScript تنفذ عملية الشراء فور النقر عليه.",
        ],
      },
      {
        heading_en: "2. Semantic HTML: Clean Meaningful Architecture",
        heading_ar: "2. لغة HTML الدلالية (Semantic HTML) وأهميتها في التنظيم",
        content_en: "Semantic HTML means using purposeful tags that explain the exact role of content. Instead of generic unexpressive tags, we employ: <header> for page/section introductory headers, <nav> for navigation links, <main> for unique primary document content, and <footer> for bottom credits and policies.",
        content_ar: "تعني لغة HTML الدلالية استخدام وسوم لها معنى وصفي دقيق يوضح دور المحتوى بدلاً من الأكواد العامة. وأهم وسومها المعتمدة في المنهج: <header> لرأس الصفحة وشعارها، <nav> لقوائم روابط التنقل، <main> لاحتواء المادة الرئيسة المستقلة للصفحة، و<footer> لتذييل الصفحة وحقوق النشر وسياسات الموقع.",
        key_points: [
          "الوسم <header>: يحتوي على شعار الموقع واسم المقال وعنوانه الرئيس",
          "الوسم <nav>: مخصص لروابط وقوائم الانتقال والتصفح بين أقسام وصفحات الموقع",
          "الوسم <main>: مخصص للمحتوى الرئيس الفريد للمقال أو الصفحة (لا يتكرر في نفس المستند)",
          "الوسم <footer>: يحتوي على أسفل الصفحة وحقوق النشر ووسائل التواصل",
          "نقطة تفتيش وسؤال تحقق: اذكر عنصرين دلاليين ووظيفة كل منهما؟ (<nav> لقوائم التنقل، و<main> للمحتوى الرئيس)",
        ],
        examples: [
          "قائمة روابط المتجر (الرئيسية | المنتجات | العروض | تواصل معنا) يجب حصرها داخل وسم <nav>.",
        ],
      },
      {
        heading_en: "3. Accessibility (Screen Readers) and Search Engine Optimization (SEO)",
        heading_ar: "3. إمكانية الوصول لقارئات الشاشة وتحسين محركات البحث (SEO)",
        content_en: "Semantic HTML provides two tremendous advantages: 1) Accessibility (a11y): Assistive screen readers for visually impaired users parse semantic anchors, allowing users to jump directly to <main> content. 2) SEO: Search crawlers (e.g. Googlebot) prioritize semantic sections, enabling superior content categorization, rich preview snippets, and higher search rankings.",
        content_ar: "تقدم لغة HTML الدلالية فائدتين استراتيجيتين كبيرتين: 1) إمكانية الوصول (Accessibility): برامج قراءة الشاشة للمكفوفين تعتمد على الوسوم الدلالية لتمكين المستخدم من التنقل السريع والقفز مباشرة للمحتوى الرئيس <main> دون إضاعة الوقت. 2) تحسين محركات البحث (SEO): عناكب البحث مثل Google تفهم بنية المقال بدقة وتستخرج مقتطفات جذابة مما يرفع ترتيب الموقع في نتائج البحث الأولى.",
        key_points: [
          "قارئات الشاشة (Screen Readers) تستخدم الوسوم الدلالية كعلامات استدلال للمكفوفين",
          "محركات البحث (SEO) تمنح المواقع ذات البنية الدلالية النظيفة أفضلية تصنيف وفهرسة",
          "نقطة تفتيش وسؤال تحقق: كيف تخدم العناصر الدلالية محركات البحث؟ (تساعدها على فهم أهمية ومكان المحتوى الرئيس وفهرسته بدقة)",
        ],
        examples: [
          "شخص فاقد للبصر يستخدم قارئ الشاشة للقفز فوراً إلى <main> ولبدء سماع نص المقال مباشرة دون قراءة 50 رابط قائمة علوية.",
        ],
      },
      {
        heading_en: "4. Responsive Web Design and Mobile-First Strategy",
        heading_ar: "4. التصميم المتجاوب (Responsive Design) واستراتيجية الأولوية للجوال",
        content_en: "Responsive Web Design ensures that a web application automatically resizes, hides, or reformats content to deliver an optimal experience on mobile phones, tablets, and wide monitors. The 'Mobile-First' approach dictates designing for the constraints of smaller mobile screens first, focusing on core value, and progressively enhancing layout for larger screens.",
        content_ar: "التصميم المتجاوب يجعل الموقع يتكيف ويتغير تلقائياً ليلائم كل مقاس شاشة من الهاتف الصغير إلى شاشة الحاسوب العملاقة دون الحاجة للتكبير اليدوي المزعج. واستراتيجية 'نهج الأولوية للجوال' (Mobile-First) تبدأ بتصميم الواجهة للهاتف أولاً للتركيز على المحتوى والوظائف الأكثر أهمية، ثم التوسع تدريجياً للشاشات الأكبر.",
        key_points: [
          "التصميم المتجاوب يمنع التمرير الأفقي ويجعل الخطوط والأزرار مناسبة للمس",
          "نهج الأولوية للجوال يجبر المطور على التخلص من الحشو والتركيز على جوهر التطبيق",
          "الهواتف تمثل النسبة العظمى من تصفح الإنترنت عالمياً في الوقت الراهن",
          "نقطة تفتيش وسؤال تحقق: ما المقصود بنهج الأولوية للجوال ولماذا يُعد خياراً ذكياً؟ (التصميم للهاتف أولاً لضمان سرعة التحميل والتركيز على المحتوى الأهم)",
        ],
        examples: [
          "عرض قائمة المنتجات: على الهاتف تظهر المنتجات في عمود واحد عمودي، وعلى الحاسوب تفتح في شبكة من 4 أعمدة أفقية تلقائياً.",
        ],
      },
      {
        heading_en: "5. Modern Frontend Frameworks: React, Vue, and Next.js",
        heading_ar: "5. أطر العمل والمكتبات الحديثة: React وVue وNext.js",
        content_en: "Modern web applications avoid writing repetitive vanilla code by using component-driven tools. React is a UI library built on reusable modular components. Vue is a flexible progressive framework that is easy to adopt incrementally. Next.js is a full-featured production framework built on top of React providing built-in routing, server-side rendering (SSR), and maximum SEO performance.",
        content_ar: "تعتمد تطبيقات الويب الحديثة على أطر العمل والمكتبات لبناء الواجهات بنظام المكونات القابلة لإعادة الاستخدام (Reusable Components) وتسريع التطوير وصيانة المشاريع الكبيرة. مكتبة React تركز على واجهة المستخدم، وإطار Vue يتميز بمرونته وتطبيقه التدريجي، وإطار Next.js يوفر منصة متكاملة مبنية على React وتدعم التوجيه التلقائي والعرض في الخادم (SSR) لسرعة فائقة ونتائج بحث متقدمة.",
        key_points: [
          "أطر العمل توفر الوقت وتسمح بإعادة استخدام المكونات البرمجية بسهولة",
          "مكتبة React: متخصصة في واجهة المستخدم التفاعلية والمكونات",
          "إطار عمل Vue: إطار تدريجي مرن وسهل البدء والتطبيق",
          "إطار عمل Next.js: إطار متكامل مبني على React يوفر التوجيه (Routing) والعرض في الخادم (SSR)",
          "نقطة تفتيش وسؤال تحقق: ما الفرق بين مكتبة React وإطار عمل Next.js؟ (React مكتبة لواجهات المستخدم، بينما Next.js إطار متكامل مبني عليها يوفر التوجيه وSSR)",
        ],
        examples: [
          "مكون 'بطاقة المنتج': يكتب المبرمج كود البطاقة مرة واحدة في React، ثم يعاد استخدامها لعرض مئات المنتجات المختلفة بتعديل البيانات فقط.",
        ],
      },
    ],
    pause_and_think: [
      {
        q_en: "If a developer replaces all semantic tags (<header>, <nav>, <main>, <footer>) with plain non-semantic <div> tags, what will break or degrade?",
        q_ar: "إذا استبدل مبرمج جميع الوسوم الدلالية (<header> و<nav> و<main> و<footer>) بوسوم <div> عادية غير دلالية، فما الذي سيتضرر في الموقع؟",
        remember_en: "Remember: Visually, CSS can make both look identical, but assistive tools and search engines read the underlying HTML semantics.",
        remember_ar: "تذكّر: بصرياً قد تبدو الصفحة متطابقة بواسطة CSS، لكن قارئات الشاشة وعناكب محركات البحث تعتمد بالكامل على دلالة الأكواد.",
        be_careful_en: "Be careful: Losing semantic tags severely damages accessibility for visually impaired users and drops Google search ranking.",
        be_careful_ar: "انتبه: فقدان الوسوم الدلالية يضر بشكل مباشر بإمكانية وصول فاقدي البصر ويخفض ترتيب ظهور الموقع في محركات البحث (SEO).",
        a_en: "Screen readers won't be able to provide section jump shortcuts to visually impaired users, and search engines won't properly index the page hierarchy, hurting SEO rankings.",
        a_ar: "ستفقد برامج قراءة الشاشة القدرة على توجيه المكفوفين للأقسام المهمة، وستعجز عناكب محركات البحث عن تمييز المحتوى الرئيس مما يقلل ترتيب الموقع في نتائج البحث.",
      },
      {
        q_en: "Why is designing for desktop first and then shrinking down for mobile usually more difficult than the 'Mobile-First' approach?",
        q_ar: "لماذا يُعتبر تصميم الموقع للحاسوب أولاً ثم تصغيره للهاتف أكثر صعوبة وتعقيداً من نهج 'الأولوية للجوال' (Mobile-First)؟",
        remember_en: "Remember: It is far easier to start with essential core elements and add layers than to cram a bloated layout into a tiny screen.",
        remember_ar: "تذكّر: من الأسهل دائماً البدء بالمحتوى الجوهري والأساسي ثم إضافة تفاصيل للشاشات الأوسع، بدلاً من حشر صفحات ضخمة في شاشة صغيرة.",
        be_careful_en: "Be careful: Desktop-first designs frequently result in cluttered mobile experiences and heavy data payloads.",
        be_careful_ar: "انتبه: التصميم المكتبي أولاً غالباً ما ينتج عنه صفحات هاتف مزدحمة وبطيئة وصعبة التصفح باللمس.",
        a_en: "Starting with desktop creates bloated, multi-column designs that are difficult to prune down, whereas Mobile-First forces developers to prioritize critical features and ensure lightweight, fast mobile performance first.",
        a_ar: "لأن البدء بالحاسوب يؤدي لتكديس ميزات وأعمدة كثيرة يصعب بعد ذلك حذفها أو ترتيبها في شاشة الهاتف الضيقة، بينما البدء بالهاتف يضمن سرعة التطبيق وتركيزه على الأهم.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Explain the roles of HTML, CSS, and JavaScript in building a web page and how they work together, using the house construction analogy. (Ministry Assessment p58 & p60)",
        q_ar: "اشرح دور كل من HTML وCSS وJavaScript في بناء صفحة الويب وكيف تعمل معاً، مستعيناً بتشبيه بناء المنزل. (تقييمات الوزارة ص 58 وص 60)",
        type: "WRITTEN",
      },
      {
        q_en: "Which HTML semantic tag is specifically designated to enclose navigation menus and links? A) <header>, B) <nav>, C) <main>, D) <footer>.",
        q_ar: "أي من وسوم HTML الدلالية مخصص لحصر قوائم وروابط التنقل في الموقع؟ أ) <header>، ب) <nav>، ج) <main>، د) <footer>.",
        type: "MCQ",
      },
      {
        q_en: "Why is Semantic HTML important for Accessibility and Search Engine Optimization (SEO)? Name two semantic elements and their roles. (Ministry Assessment p58 & p61)",
        q_ar: "لماذا تُعتبر لغة HTML الدلالية مهمة لإمكانية الوصول وتحسين محركات البحث (SEO)؟ واذكر عنصرين دلاليين ووظيفتهما. (تقييمات الوزارة ص 58 وص 61)",
        type: "WRITTEN",
      },
      {
        q_en: "Which full-stack web framework is built on top of React and provides built-in routing and Server-Side Rendering (SSR)? A) Vue, B) CSS Grid, C) Next.js, D) JSON.",
        q_ar: "ما هو إطار العمل المتكامل المبني على مكتبة React ويوفر نظام التوجيه التلقائي والعرض في الخادم (SSR)؟ أ) Vue، ب) CSS Grid، ج) Next.js، د) JSON.",
        type: "MCQ",
      },
    ],
  },
  // ==================== UNIT 4 ====================
  {
    id: "4-1",
    unit: 4,
    lesson_number: "4-1",
    title_en: "Web and Media Design: Media Types & Roles",
    title_ar: "تصميم الويب والوسائط: أنواع الوسائط وأدوارها",
    learning_objectives_en: [
      "Identify the 5 core web media types: Text, Images, Video, Audio, and Animation.",
      "Compare the strengths, limitations, and ideal use cases of each medium.",
      "Select balanced media combinations that preserve speed, clarity, and accessibility.",
    ],
    learning_objectives_ar: [
      "تحديد أنواع الوسائط الخمسة الأساسية في الويب: النص، الصور، الفيديو، الصوت، والرسوم المتحركة.",
      "المقارنة بين مميزات وقيود وحالات الاستخدام المثالية لكل وسيط.",
      "اختيار مزيج وسائط متوازن يحافظ على سرعة التحميل والوضوح وإمكانية الوصول.",
    ],
    key_terms: [
      {
        term_en: "Multimedia Mix",
        term_ar: "مزيج الوسائط المتعددة",
        def_en: "Combining Text, Images, Video, Audio, and Animation purposefully according to goal, audience, and bandwidth.",
        def_ar: "الجمع الهادف بين النص والصور والفيديو والصوت والرسوم المتحركة حسب الهدف والجمهور وسرعة التحميل.",
      },
      {
        term_en: "Accessibility",
        term_ar: "إمكانية الوصول",
        def_en: "Ensuring media stays usable for everyone, including alt text for images and captions/transcripts for audio & video.",
        def_ar: "ضمان قابلية استخدام الوسائط للجميع عبر النص البديل للصور والتفريغ أو الترجمة للصوت والفيديو.",
      },
    ],
    sections: [
      {
        heading_en: "The 5 Core Web Media Types",
        heading_ar: "أنواع الوسائط الخمسة الأساسية في الويب",
        content_en: "Text delivers precision and credibility; Images create instant visual impact; Video shows real step-by-step action; Audio adds emotion and hands-free guidance; Animation explains abstract changes over time.",
        content_ar: "النص يقدم الدقة والموثوقية؛ الصور تصنع انطباعاً بصرياً فورياً؛ الفيديو يشرح الخطوات الحقيقية؛ الصوت يضيف المشاعر والتوجيه؛ والرسوم المتحركة تبسط المفاهيم المجردة.",
      },
    ],
    pause_and_think: [
      {
        q_en: "Why shouldn't every page auto-play large 4K videos?",
        q_ar: "لماذا لا يجب تشغيل فيديوهات 4K تلقائياً في كل صفحة؟",
        a_en: "It slows down loading, drains mobile data, and distracts users.",
        a_ar: "لأنه يبطئ التحميل ويستهلك باقة الإنترنت ويشتت انتباه المستخدم.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Which medium carries the highest precision and smallest file size while remaining searchable? A) Video, B) Text, C) Audio, D) Animation.",
        q_ar: "أي وسيط ينقل أعلى دقة بأصغر حجم ملف ويسهل البحث فيه؟ أ) الفيديو، ب) النص، ج) الصوت، د) الرسوم المتحركة.",
        type: "MCQ",
      },
    ],
  },
  {
    id: "4-2",
    unit: 4,
    lesson_number: "4-2",
    title_en: "User-Centered Design (UCD) & CRAP Principles",
    title_ar: "التصميم المتمركز حول المستخدم (UCD) ومبادئ CRAP",
    learning_objectives_en: [
      "Apply User-Centered Design (UCD) using Personas and grayscale Wireframes.",
      "Apply the 4 CRAP principles: Contrast, Repetition, Alignment, and Proximity.",
      "Design inclusive interfaces following Accessibility standards.",
    ],
    learning_objectives_ar: [
      "تطبيق التصميم المتمركز حول المستخدم (UCD) باستخدام الشخصيات (Persona) والمخطط الهيكلي (Wireframe).",
      "تطبيق مبادئ CRAP الأربعة: التباين، التكرار، المحاذاة، والتقارب.",
      "تصميم واجهات شاملة تراعي معايير إمكانية الوصول (Accessibility).",
    ],
    key_terms: [
      {
        term_en: "Persona",
        term_ar: "شخصية المستخدم (Persona)",
        def_en: "A research-based archetype representing target users, their goals, and their pain points.",
        def_ar: "نموذج افتراضي قائم على البحث يمثل المستخدم المستهدف وأهدافه وتحدياته.",
      },
      {
        term_en: "CRAP Principles",
        term_ar: "مبادئ CRAP",
        def_en: "Contrast, Repetition, Alignment, and Proximity — four pillars for clear visual hierarchy.",
        def_ar: "التباين والتكرار والمحاذاة والتقارب — أربع ركائز لوضوح وتنظيم واجهة الويب.",
      },
    ],
    sections: [
      {
        heading_en: "From Persona to Wireframe to CRAP",
        heading_ar: "من الشخصية إلى المخطط الهيكلي إلى CRAP",
        content_en: "Start with who the user is (Persona), organize layout blocks in grayscale (Wireframe: Header, Nav, Main, Footer), then polish clarity with Contrast, Repetition, Alignment, and Proximity.",
        content_ar: "ابدأ بفهم المستخدم (Persona)، ثم رتب البنية بالأبيض والأسود (Wireframe)، ثم اضبط الوضوح عبر التباين والتكرار والمحاذاة والتقارب.",
      },
    ],
    pause_and_think: [
      {
        q_en: "Why are wireframes usually drawn without final colors?",
        q_ar: "لماذا تُرسم المخططات الهيكلية بدون ألوان نهائية؟",
        a_en: "To focus on structure and information priority without visual distraction.",
        a_ar: "للتركيز على ترتيب العناصر وأولويات المعلومات دون تشتيت بالألوان.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Grouping a form label next to its own input box demonstrates which CRAP principle? A) Contrast, B) Repetition, C) Alignment, D) Proximity.",
        q_ar: "تقريب عنوان حقل الإدخال من مربعه الخاص يطبق أي مبدأ من CRAP؟ أ) التباين، ب) التكرار، ج) المحاذاة، د) التقارب.",
        type: "MCQ",
      },
    ],
  },
  {
    id: "4-3",
    unit: 4,
    lesson_number: "4-3",
    title_en: "Analytics & Evaluation: Data-Driven Design",
    title_ar: "التحليل والتقييم: التصميم القائم على البيانات",
    learning_objectives_en: [
      "Distinguish Quantitative metrics (Page Views, Users, Bounce Rate, CVR) from Qualitative methods.",
      "Calculate Conversion Rate (CVR) accurately.",
      "Explain Usability Testing and Heuristic Evaluation and interpret metrics in context.",
    ],
    learning_objectives_ar: [
      "التمييز بين المؤشرات الكمية (الصفحات المشاهدة، المستخدمون، معدل الارتداد، معدل التحويل) والطرق النوعية.",
      "حساب معدل التحويل (CVR) بدقة.",
      "شرح اختبار قابلية الاستخدام والتقييم الإرشادي وتفسير الأرقام حسب سياق الصفحة وأداة القياس.",
    ],
    key_terms: [
      {
        term_en: "Conversion Rate (CVR)",
        term_ar: "معدل التحويل (CVR)",
        def_en: "(Number of conversions / Total visits) × 100 — measures how effectively visitors complete a goal.",
        def_ar: "(عدد التحويلات ÷ إجمالي الزيارات) × 100 — يقيس نسبة الزوار الذين أتموا الهدف المطلوب.",
      },
      {
        term_en: "Bounce Rate",
        term_ar: "معدل الارتداد",
        def_en: "Percentage of sessions where the user leaves after viewing only one page.",
        def_ar: "نسبة الجلسات التي يغادر فيها المستخدم بعد مشاهدة صفحة واحدة فقط.",
      },
    ],
    sections: [
      {
        heading_en: "Numbers + Why = Full Evaluation",
        heading_ar: "الأرقام + السبب = التقييم الكامل",
        content_en: "Quantitative analytics reveal what happens and where users drop off; qualitative Usability Testing and Heuristic Evaluation explain why.",
        content_ar: "التحليلات الكمية تكشف ماذا يحدث وأين يتعثر الزوار، بينما اختبار قابلية الاستخدام والتقييم الإرشادي يفسران السبب.",
      },
    ],
    pause_and_think: [
      {
        q_en: "Why should you check an analytics tool's exact formula for Bounce Rate?",
        q_ar: "لماذا يجب مراجعة تعريف أداة التحليل لمعدل الارتداد؟",
        a_en: "Different analytics tools calculate metrics slightly differently, and page goals matter.",
        a_ar: "لأن طرق الحساب تختلف بين الأدوات ويجب ربط الرقم بهدف الصفحة.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "If 2,000 visits produce 40 purchases, what is CVR? A) 0.2%, B) 2%, C) 20%, D) 5%.",
        q_ar: "إذا أنتجت 2000 زيارة 40 عملية شراء، فما معدل التحويل CVR؟ أ) 0.2%، ب) 2%، ج) 20%، د) 5%.",
        type: "MCQ",
      },
    ],
  },
  {
    id: "4-4",
    unit: 4,
    lesson_number: "4-4",
    title_en: "Continuous Improvement: PDCA, Design Thinking & A/B Testing",
    title_ar: "التحسين المستمر: PDCA والتفكير التصميمي واختبار A/B",
    learning_objectives_en: [
      "Apply the 4-step PDCA cycle (Plan, Do, Check, Act) to ongoing website optimization.",
      "Follow the 5 non-linear phases of Design Thinking (Empathize, Define, Ideate, Prototype, Test).",
      "Design valid A/B tests by changing one element at a time and waiting for sufficient data.",
    ],
    learning_objectives_ar: [
      "تطبيق دورة PDCA ذات الخطوات الأربع (خطط، نفذ، تحقق، تصرف) في التحسين المستمر.",
      "تتبع المراحل الخمس غير الخطية للتفكير التصميمي (تعاطف، تعريف، أفكار، نموذج أولي، اختبار).",
      "تصميم اختبارات A/B صحيحة بتغيير عنصر واحد فقط وانتظار بيانات كافية.",
    ],
    key_terms: [
      {
        term_en: "PDCA Cycle",
        term_ar: "دورة PDCA",
        def_en: "Plan → Do → Check → Act: continuous iterative quality improvement loop.",
        def_ar: "خطط ← نفذ ← تحقق ← تصرف: حلقة متكررة للتحسين المستمر.",
      },
      {
        term_en: "A/B Testing",
        term_ar: "اختبار A/B",
        def_en: "Comparing two versions (A and B) with only ONE element changed using live user data.",
        def_ar: "مقارنة نسختين (A و B) بتغيير عنصر واحد فقط بالاعتماد على بيانات حقيقية.",
      },
    ],
    sections: [
      {
        heading_en: "PDCA + Design Thinking + A/B Testing",
        heading_ar: "تكامل PDCA والتفكير التصميمي واختبار A/B",
        content_en: "Websites are never truly finished at launch. PDCA drives steady iteration, Design Thinking uncovers user-centered solutions, and A/B Testing proves which single change performs better.",
        content_ar: "الموقع لا ينتهي عند الإطلاق؛ دورة PDCA تدير التحسين المستمر، والتفكير التصميمي يبتكر حلولاً متمحورة حول المستخدم، واختبار A/B يحسم الأفضل بالأرقام.",
      },
    ],
    pause_and_think: [
      {
        q_en: "Why must an A/B test change only one element at a time?",
        q_ar: "لماذا يجب تغيير عنصر واحد فقط في اختبار A/B؟",
        a_en: "Otherwise you cannot tell which change caused the difference in performance.",
        a_ar: "وإلا فلن نتمكن من معرفة أي تغيير تسبب في فرق الأداء.",
      },
    ],
    exam_style_questions: [
      {
        q_en: "Which Design Thinking phase builds quick low-cost drafts to test ideas early? A) Empathize, B) Define, C) Prototype, D) Act.",
        q_ar: "أي مرحلة في التفكير التصميمي تبني نماذج سريعة منخفضة التكلفة لاختبار الأفكار مبكراً؟ أ) التعاطف، ب) التعريف، ج) النماذج الأولية، د) تصرف.",
        type: "MCQ",
      },
    ],
  },
];

// ==================== ALL QUIZ QUESTIONS ====================
// Sourced from: Programming-ArtificialIntelligence-Ar-EB-Assessments-1.pdf
// Covers: Unit 1 (Lessons 1-1 through 1-4) — All performance tasks & weekly assessments

export interface QuizQuestion {
  id: string;
  lesson: string;
  unit: string;
  type: "MCQ" | "WRITTEN";
  difficulty: "EASY" | "MEDIUM" | "HARD";
  source: "CLASSROOM" | "HOMEWORK" | "WEEKLY_ASSESSMENT";
  question_en: string;
  question_ar: string;
  option_a_en?: string;
  option_a_ar?: string;
  option_b_en?: string;
  option_b_ar?: string;
  option_c_en?: string;
  option_c_ar?: string;
  option_d_en?: string;
  option_d_ar?: string;
  correct_option?: "A" | "B" | "C" | "D";
  ideal_answer_en?: string;
  ideal_answer_ar?: string;
  explanation_en?: string;
  explanation_ar?: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...OFFICIAL_ASSESSMENTS_UNIT2,
  // ==== LESSON 1-1: Development of IT — Classroom Tasks ====
  {
    id: "q1-1-c1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "CLASSROOM",
    question_en: "Which of the following represents the technology or main event associated with the 1970s and 1980s?",
    question_ar: "أي من الخيارات التالية يمثل التقنية أو الحدث الرئيسي المرتبط بفترة السبعينيات والثمانينيات من القرن الماضي؟",
    option_a_en: "Emergence of smartphones",
    option_a_ar: "ظهور الهواتف الذكية",
    option_b_en: "Spread of personal computers (PCs)",
    option_b_ar: "انتشار الحواسيب الشخصية (PCs)",
    option_c_en: "Spread of cloud computing",
    option_c_ar: "انتشار الحوسبة السحابية",
    option_d_en: "Commercialization of the Internet and emergence of the Web",
    option_d_ar: "إتاحة الإنترنت للاستخدام التجاري وظهور الويب",
    correct_option: "B",
    explanation_en: "In the 1970s-80s, personal computers (PCs) spread, marking the beginning of personal computer use.",
    explanation_ar: "في السبعينيات والثمانينيات، انتشرت الحواسيب الشخصية (PCs)، مما أطلق بداية الاستخدام الشخصي للحاسوب.",
  },
  {
    id: "q1-1-c2",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "CLASSROOM",
    question_en: "What is the empirical observation that describes a historical trend of doubling the number of transistors in integrated circuits approximately every two years?",
    question_ar: "ما هي الملاحظة التجريبية التي تصف اتجاهاً تاريخياً لازدياد عدد الترانزستورات في الدوائر المتكاملة بمعدل يقارب الضعف كل عامين؟",
    option_a_en: "Cloud Computing",
    option_a_ar: "الحوسبة السحابية",
    option_b_en: "Moore's Law",
    option_b_ar: "قانون مور",
    option_c_en: "Edge Computing",
    option_c_ar: "الحوسبة الطرفية",
    option_d_en: "Quantum Superposition",
    option_d_ar: "التراكب الكمي",
    correct_option: "B",
    explanation_en: "Moore's Law is the empirical observation that the number of transistors on an integrated circuit doubles approximately every two years.",
    explanation_ar: "قانون مور هو الملاحظة التجريبية بأن عدد الترانزستورات في الدائرة المتكاملة يتضاعف تقريبًا كل عامين.",
  },
  {
    id: "q1-1-c3",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "CLASSROOM",
    question_en: "What is the technology that processes data on the device itself instantly instead of sending it to the cloud to avoid delay in decision making?",
    question_ar: "ما هي التقنية التي تقضي بمعالجة البيانات على الجهاز نفسه فوراً بدلاً من إرسالها إلى السحابة لتجنب التأخير في اتخاذ القرار؟",
    option_a_en: "Cloud Computing",
    option_a_ar: "الحوسبة السحابية",
    option_b_en: "Quantum Computing",
    option_b_ar: "الحوسبة الكمومية",
    option_c_en: "Edge Computing",
    option_c_ar: "الحوسبة الطرفية",
    option_d_en: "Social Networking",
    option_d_ar: "شبكات التواصل الاجتماعي",
    correct_option: "C",
    explanation_en: "Edge Computing processes data on the device itself instantly, crucial for applications like autonomous driving where milliseconds matter.",
    explanation_ar: "تعالج الحوسبة الطرفية البيانات على الجهاز نفسه فوراً، وهو أمر بالغ الأهمية لتطبيقات مثل القيادة الذاتية حيث تهم الميلي ثانية.",
  },
  {
    id: "q1-1-c4",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "CLASSROOM",
    question_en: "Which of the following is the accurate concept of Augmented Reality (AR)?",
    question_ar: "أي من الخيارات الآتية يمثل المفهوم الدقيق لتقنية الواقع المعزز (AR)؟",
    option_a_en: "Technology that places the user inside a fully computer-generated virtual environment",
    option_a_ar: "تقنية تضع المستخدم داخل بيئة افتراضية مولدة حاسوبياً بالكامل",
    option_b_en: "Technology that adds digital elements or information to a scene from the real world",
    option_b_ar: "تقنية تضيف عناصر أو معلومات رقمية إلى مشهد من العالم الحقيقي",
    option_c_en: "A computing approach that uses quantum mechanics properties to process information",
    option_c_ar: "نهج حوسبي يستخدم خصائص ميكانيكا الكم لمعالجة المعلومات",
    option_d_en: "A system for making cashless payments using QR codes",
    option_d_ar: "نظام لإجراء المدفوعات بالنقود الإلكترونية ورموز QR",
    correct_option: "B",
    explanation_en: "AR (Augmented Reality) adds digital information on top of real-world images. It overlays digital content on the physical world, unlike VR which creates a fully virtual environment.",
    explanation_ar: "الواقع المعزز (AR) يضيف معلومات رقمية فوق صور العالم الحقيقي. يُراكب المحتوى الرقمي على العالم المادي، على عكس الواقع الافتراضي الذي يخلق بيئة افتراضية كاملة.",
  },
  // ==== LESSON 1-1: Homework Tasks ====
  {
    id: "q1-1-h1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "HOMEWORK",
    question_en: "What is the term referring to a work pattern where a person performs their tasks from home or another remote location using the Internet?",
    question_ar: "ما هو المصطلح الذي يشير إلى نمط عمل يؤدي فيه الشخص مهامه من المنزل أو من موقع آخر بعيد باستخدام الإنترنت؟",
    option_a_en: "Online Learning",
    option_a_ar: "التعلم عبر الإنترنت",
    option_b_en: "E-commerce",
    option_b_ar: "التجارة الإلكترونية",
    option_c_en: "Remote Work",
    option_c_ar: "العمل عن بعد",
    option_d_en: "Cashless Payment",
    option_d_ar: "الدفع غير النقدي",
    correct_option: "C",
    explanation_en: "Remote Work is the working style where tasks are performed from home or other remote locations using the Internet.",
    explanation_ar: "العمل عن بُعد هو أسلوب العمل الذي تُؤدى فيه المهام من المنزل أو مواقع أخرى بعيدة باستخدام الإنترنت.",
  },
  {
    id: "q1-1-h2",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "HOMEWORK",
    question_en: "What is meant by Social Networking Services (SNS)?",
    question_ar: "ما المقصود بخدمة شبكات التواصل الاجتماعي (SNS)؟",
    option_a_en: "Platforms that allow users to communicate and publish and share content quickly",
    option_a_ar: "منصات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته بسرعة",
    option_b_en: "Selling goods and services and buying them via the Internet",
    option_b_ar: "بيع السلع والخدمات وشرائها عبر الإنترنت",
    option_c_en: "Paying for goods or services by non-cash means",
    option_c_ar: "دفع قيمة السلع أو الخدمات بوسائل غير نقدية",
    option_d_en: "A learning pattern in which lessons are delivered via the Internet",
    option_d_ar: "نمط تعليمي تُقدم فيه الدروس عبر الإنترنت",
    correct_option: "A",
    explanation_en: "SNS (Social Networking Services) are platforms that allow users to connect, communicate, and share content rapidly.",
    explanation_ar: "شبكات التواصل الاجتماعي (SNS) هي منصات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته بسرعة.",
  },
  // ==== LESSON 1-1: Weekly Assessments — Period 2 ====
  {
    id: "q1-1-w2-c1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "How does edge computing contribute to enhancing safety and speed of decision-making in autonomous driving without the need to send data to the cloud?",
    question_ar: "وضح كيف تساهم الحوسبة الطرفية في تعزيز الأمان وسرعة اتخاذ القرار في تقنية القيادة الذاتية دون الحاجة لإرسال البيانات إلى السحابة.",
    option_a_en: "By storing all data permanently in central servers for later retrieval",
    option_a_ar: "بتخزين جميع البيانات بشكل دائم في خوادم مركزية لاسترجاعها لاحقاً",
    option_b_en: "By processing data instantly on the vehicle itself, eliminating network latency",
    option_b_ar: "بمعالجة البيانات فورياً على المركبة نفسها، مما يلغي تأخير الشبكة",
    option_c_en: "By sending data to quantum computers for faster processing",
    option_c_ar: "بإرسال البيانات إلى حواسيب كمومية لمعالجة أسرع",
    option_d_en: "By using social networking to communicate between vehicles",
    option_d_ar: "باستخدام شبكات التواصل الاجتماعي للتواصل بين المركبات",
    correct_option: "B",
    explanation_en: "Edge computing processes data instantly on the vehicle itself. A delay of even 0.1 seconds in autonomous driving could cause an accident, so cloud processing is too slow.",
    explanation_ar: "تعالج الحوسبة الطرفية البيانات فورياً على المركبة نفسها. تأخير 0.1 ثانية في القيادة الذاتية قد يتسبب في حادث، لذا معالجة السحابة تكون بطيئة جداً.",
  },
  // ==== LESSON 1-1: Weekly Assessments — Model A ====
  {
    id: "q1-1-wa1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "In which time period did the Internet become available for commercial use and did the Web appear, which expanded global access to information?",
    question_ar: "في أي فترة زمنية بدأت تتيح الإنترنت للاستخدام التجاري وظهر الويب مما توسع معه الوصول العالمي إلى المعلومات؟",
    option_a_en: "The 1940s and 1960s",
    option_a_ar: "الأربعينيات والستينيات",
    option_b_en: "The 1990s",
    option_b_ar: "التسعينيات",
    option_c_en: "The 1970s and 1980s",
    option_c_ar: "السبعينيات والثمانينيات",
    option_d_en: "From the second decade of the millennium onward",
    option_d_ar: "من العقد الثاني من الألفية فصاعداً",
    correct_option: "B",
    explanation_en: "In the 1990s, the Internet was commercialized and the Web emerged, advancing globalization of information and the spread of email.",
    explanation_ar: "في التسعينيات، تُوجّح الإنترنت للاستخدام التجاري وظهر الويب، مما أدى إلى عولمة المعلومات وانتشار البريد الإلكتروني.",
  },
  {
    id: "q1-1-wa2",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What technology uses AI to help drive a vehicle using cameras and sensors to perceive the environment and make decisions?",
    question_ar: "ما هي التقنية التي تستخدم الذكاء الاصطناعي للمساعدة على قيادة المركبة باستخدام الكاميرات والمستشعرات لإدراك المحيط واتخاذ القرار؟",
    option_a_en: "Cloud Computing",
    option_a_ar: "الحوسبة السحابية",
    option_b_en: "Autonomous Driving",
    option_b_ar: "القيادة الذاتية",
    option_c_en: "Virtual Reality",
    option_c_ar: "الواقع الافتراضي",
    option_d_en: "Quantum Computing",
    option_d_ar: "الحوسبة الكمومية",
    correct_option: "B",
    explanation_en: "Autonomous Driving uses AI, cameras, and sensors to drive a vehicle without human operation.",
    explanation_ar: "القيادة الذاتية تستخدم الذكاء الاصطناعي والكاميرات والمستشعرات لقيادة المركبة دون تدخل بشري.",
  },
  {
    id: "q1-1-wa3",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What is the term for the IT delivered as a service over the Internet to support big data analysis and AI?",
    question_ar: "ما المصطلح الذي يعبّر عن تكنولوجيا المعلومات المقدمة كخدمة عبر الإنترنت لدعم تحليل البيانات الضخمة والذكاء الاصطناعي؟",
    option_a_en: "Cloud Computing",
    option_a_ar: "الحوسبة السحابية",
    option_b_en: "Edge Computing",
    option_b_ar: "الحوسبة الطرفية",
    option_c_en: "Classical bit",
    option_c_ar: "البت الكلاسيكي",
    option_d_en: "Quantum Superposition",
    option_d_ar: "التراكب الكمي",
    correct_option: "A",
    explanation_en: "Cloud computing delivers IT as a service over the Internet, enabling large-scale data analysis and AI applications.",
    explanation_ar: "الحوسبة السحابية تُقدّم تكنولوجيا المعلومات كخدمة عبر الإنترنت، مما يُتيح تحليل البيانات الضخمة وتطبيقات الذكاء الاصطناعي.",
  },
  {
    id: "q1-1-wa4",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Which of the following is the correct description of the concept of Virtual Reality (VR)?",
    question_ar: "أي من الآتي يُعد الوصف الصحيح لمفهوم الواقع الافتراضي (VR)؟",
    option_a_en: "A technology that adds digital information over images from the real world",
    option_a_ar: "تقنية تضيف معلومات رقمية فوق صور من العالم الحقيقي",
    option_b_en: "A technology that places the user inside a computer-generated virtual environment",
    option_b_ar: "تقنية تضع المستخدم داخل بيئة افتراضية مولدة حاسوبياً",
    option_c_en: "A technology for processing data on the device itself instantly without the cloud",
    option_c_ar: "تقنية لمعالجة البيانات على الجهاز نفسه فوراً دون السحابة",
    option_d_en: "A system for making cashless payments using QR codes",
    option_d_ar: "نظام لإجراء المدفوعات بالنقود الإلكترونية ورموز QR",
    correct_option: "B",
    explanation_en: "VR (Virtual Reality) places the user inside a fully computer-generated virtual environment, completely replacing the real world.",
    explanation_ar: "الواقع الافتراضي (VR) يضع المستخدم داخل بيئة افتراضية مولدة حاسوبياً بالكامل، مما يستبدل العالم الحقيقي كلياً.",
  },
  // ==== LESSON 1-1: Model B Weekly Assessment ====
  {
    id: "q1-1-wb1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "The time period that witnessed the emergence of smartphones and rapid spread of mobile Internet is:",
    question_ar: "الفترة الزمنية التي شهدت ظهور الهواتف الذكية وانتشار الإنترنت عبر الهواتف المحمولة بسرعة هي:",
    option_a_en: "The 1970s and 1960s",
    option_a_ar: "السبعينيات والستينيات",
    option_b_en: "The first decade of the millennium (2000s)",
    option_b_ar: "العقد الأول من الألفية (الألفينيات)",
    option_c_en: "The 1990s",
    option_c_ar: "التسعينيات",
    option_d_en: "The 1940s of the twentieth century",
    option_d_ar: "الأربعينيات من القرن العشرين",
    correct_option: "B",
    explanation_en: "In the 2000s (first decade of the millennium), smartphones like the iPhone emerged, leading to the explosive spread of mobile Internet.",
    explanation_ar: "في العقد الأول من الألفية (الألفينيات)، ظهرت الهواتف الذكية مثل iPhone، مما أدى إلى الانتشار الهائل للإنترنت المحمول.",
  },
  {
    id: "q1-1-wb2",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "A technology that adds digital elements or information to a scene from the real world is known as:",
    question_ar: "تقنية تضيف عناصر أو معلومات رقمية إلى مشهد من العالم الحقيقي تُعرف باسم:",
    option_a_en: "Virtual Reality (VR)",
    option_a_ar: "الواقع الافتراضي (VR)",
    option_b_en: "Autonomous Driving",
    option_b_ar: "القيادة الذاتية",
    option_c_en: "Augmented Reality (AR)",
    option_c_ar: "الواقع المعزز (AR)",
    option_d_en: "Quantum Computing",
    option_d_ar: "الحوسبة الكمومية",
    correct_option: "C",
    explanation_en: "Augmented Reality (AR) adds digital information on top of the real world, unlike VR which completely replaces it.",
    explanation_ar: "الواقع المعزز (AR) يضيف معلومات رقمية فوق العالم الحقيقي، على عكس الواقع الافتراضي الذي يستبدله كلياً.",
  },
  {
    id: "q1-1-wb3",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Which of the following accurately describes what Moore's Law does?",
    question_ar: "أي الملاحظات الآتية تصف بدقة ما يفعله قانون مور؟",
    option_a_en: "The number of transistors in an integrated circuit roughly doubles about every two years",
    option_a_ar: "تضاعف عدد الترانزستورات في الدائرة المتكاملة تقريبًا كل عامين",
    option_b_en: "The number of transistors remains constant and never changes over time",
    option_b_ar: "ثبات عدد الترانزستورات وعدم تغيرها عبر الزمن نهائياً",
    option_c_en: "Energy consumption in traditional computers doubles annually",
    option_c_ar: "زيادة استهلاك الطاقة في الحواسيب التقليدية بمقدار الضعف سنوياً",
    option_d_en: "Computing and data processing capabilities decrease over the years",
    option_d_ar: "انخفاض قدرات الحوسبة ومعالجة البيانات مع مرور السنوات",
    correct_option: "A",
    explanation_en: "Moore's Law states that the number of transistors on an integrated circuit doubles approximately every two years, leading to dramatic improvements in computing power.",
    explanation_ar: "ينص قانون مور على أن عدد الترانزستورات في الدائرة المتكاملة يتضاعف تقريبًا كل عامين، مما أدى إلى تحسينات هائلة في قدرة الحوسبة.",
  },
  {
    id: "q1-1-wb4",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "An educational and training style in which lessons and study materials are delivered exclusively or partially via the Internet is:",
    question_ar: "نمط تعليمي وتدريبي تُقدم فيه الدروس والمواد التعليمية حصراً أو جزئياً عبر شبكة الإنترنت هو:",
    option_a_en: "E-commerce",
    option_a_ar: "التجارة الإلكترونية",
    option_b_en: "Remote Work",
    option_b_ar: "العمل عن بعد",
    option_c_en: "Online Learning",
    option_c_ar: "التعلم عبر الإنترنت",
    option_d_en: "Cashless Payment",
    option_d_ar: "الدفع غير النقدي",
    correct_option: "C",
    explanation_en: "Online Learning is the educational style where lessons and study materials are delivered via the Internet.",
    explanation_ar: "التعلم عبر الإنترنت هو أسلوب تعليمي تُقدَّم فيه الدروس والمواد الدراسية عبر الإنترنت.",
  },
  // ==== LESSON 1-1: Model C Weekly Assessment ====
  {
    id: "q1-1-wc1",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Electronic computers began to appear and were used mainly for military purposes and scientific calculations using vacuum tubes in the period:",
    question_ar: "بدأت الحواسيب الإلكترونية في الظهور واستُخدمت أساساً للأغراض العسكرية والحسابات العلمية مثل حاسوب ENIAC باستخدام الصمامات (المفرغة) في فترة:",
    option_a_en: "The 1940s",
    option_a_ar: "الأربعينيات",
    option_b_en: "The 1970s",
    option_b_ar: "السبعينيات",
    option_c_en: "The 1990s",
    option_c_ar: "التسعينيات",
    option_d_en: "The first decade of the millennium",
    option_d_ar: "العقد الأول من الألفية",
    correct_option: "A",
    explanation_en: "In the 1940s-60s, the first computers like ENIAC appeared, using vacuum tubes, mainly for military and scientific computation.",
    explanation_ar: "في الأربعينيات-الستينيات، ظهرت أولى الحواسيب مثل ENIAC، باستخدام الصمامات المفرغة، وكانت تُستخدم أساساً في الحسابات العسكرية والعلمية.",
  },
  {
    id: "q1-1-wc2",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "A computing principle or approach that uses quantum mechanics properties to process information and may provide an advantage in specific categories of problems is:",
    question_ar: "مبدأ أو نهج حوسبي يستخدم خصائص ميكانيكا الكم لمعالجة المعلومات وقد يوفر تفوقًا في فئات محددة من المسائل هو:",
    option_a_en: "Edge Computing",
    option_a_ar: "الحوسبة الطرفية",
    option_b_en: "Quantum Computing",
    option_b_ar: "الحوسبة الكمومية",
    option_c_en: "Cashless Payment",
    option_c_ar: "الدفع غير النقدي",
    option_d_en: "Social Networking",
    option_d_ar: "شبكات التواصل الاجتماعي",
    correct_option: "B",
    explanation_en: "Quantum Computing uses quantum mechanics principles (like superposition and entanglement) to process information, potentially solving problems much faster than classical computers.",
    explanation_ar: "الحوسبة الكمومية تستخدم مبادئ ميكانيكا الكم (مثل التراكب والتشابك) لمعالجة المعلومات، مع إمكانية حل المشكلات بشكل أسرع بكثير من الحواسيب الكلاسيكية.",
  },
  {
    id: "q1-1-wc3",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Platforms that allow users to connect and publish and share content rapidly and are very effective in spreading information are:",
    question_ar: "منصات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته بسرعة وتُعد فعالة جداً في نشر المعلومات هي:",
    option_a_en: "Social Networking Services (SNS)",
    option_a_ar: "شبكات التواصل الاجتماعي (SNS)",
    option_b_en: "E-commerce",
    option_b_ar: "التجارة الإلكترونية",
    option_c_en: "Remote Work",
    option_c_ar: "العمل عن بعد",
    option_d_en: "Cloud Computing",
    option_d_ar: "الحوسبة السحابية",
    correct_option: "A",
    explanation_en: "SNS (Social Networking Services) are platforms that allow users to connect, publish, and share content rapidly. They are highly effective at spreading information.",
    explanation_ar: "شبكات التواصل الاجتماعي (SNS) منصات تتيح للمستخدمين التواصل ونشر المحتوى ومشاركته بسرعة. وهي فعالة جداً في نشر المعلومات.",
  },
  {
    id: "q1-1-wc4",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "A work style in which a person performs their tasks and functions from home or from another remote location using communication technologies and the Internet is called:",
    question_ar: "أسلوب عمل يؤدي فيه الشخص مهامه ووظائفه من المنزل أو من موقع آخر بعيد باستخدام تقنيات الاتصال والإنترنت يُسمى:",
    option_a_en: "Online Learning",
    option_a_ar: "التعلم عبر الإنترنت",
    option_b_en: "Remote Work",
    option_b_ar: "العمل عن بعد",
    option_c_en: "Autonomous Driving",
    option_c_ar: "القيادة الذاتية",
    option_d_en: "Edge Computing",
    option_d_ar: "الحوسبة الطرفية",
    correct_option: "B",
    explanation_en: "Remote Work is the working style where a person performs tasks from home or remote locations using the Internet.",
    explanation_ar: "العمل عن بُعد هو أسلوب العمل الذي يؤدي فيه الشخص مهامه من المنزل أو من مواقع بعيدة باستخدام الإنترنت.",
  },
  // ==== LESSON 1-1: Qubit question ====
  {
    id: "q1-1-qubit",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "HARD",
    source: "HOMEWORK",
    question_en: "What distinguishes the qubit from the 'classical bit' in quantum computing?",
    question_ar: "ما الذي يميز الكيوبت عن 'البت الكلاسيكي' في الحوسبة الكمومية؟",
    option_a_en: "It holds a specific state of 0 or 1 at all times",
    option_a_ar: "يحمل حالة محددة واحدة إما 0 أو 1 في كل وقت",
    option_b_en: "It uses the quantum superposition principle to be a mixture of 0 and 1 at the same time",
    option_b_ar: "يستخدم مبدأ التراكب الكمي ليكون مزيجًا من 0 و1 في نفس الوقت",
    option_c_en: "It relies only on traditional integrated circuits and stability of electric current",
    option_c_ar: "يعتمد فقط على الدوائر المتكاملة التقليدية وثبات التيار الكهربائي",
    option_d_en: "Its use is limited exclusively to simple calculations",
    option_d_ar: "يقتصر استخدامه حصرياً على الحسابات البسيطة",
    correct_option: "B",
    explanation_en: "A qubit uses quantum superposition — it can exist in a combination of 0 and 1 states simultaneously, unlike a classical bit which must be either 0 or 1.",
    explanation_ar: "الكيوبت يستخدم التراكب الكمي — يمكنه أن يوجد في مزيج من حالتي 0 و1 في آنٍ واحد، على عكس البت الكلاسيكي الذي يجب أن يكون إما 0 أو 1.",
  },
  {
    id: "q1-1-cashless",
    lesson: "1-1",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "HOMEWORK",
    question_en: "What is meant by the term 'Cashless Payment'?",
    question_ar: "ما المقصود بمصطلح الدفع غير النقدي (Cashless Payment)؟",
    option_a_en: "Selling goods and services and buying them from physical stores using paper money",
    option_a_ar: "بيع السلع والخدمات وشراؤها من المتاجر الفعلية باستخدام النقد الورقي",
    option_b_en: "Paying the value of goods or services by non-cash means such as cards, phone apps, or QR codes",
    option_b_ar: "دفع قيمة السلع أو الخدمات بوسائل غير نقدية مثل البطاقات أو تطبيقات الهاتف أو رموز QR",
    option_c_en: "Working from home using the Internet and email",
    option_c_ar: "العمل من المنزل باستخدام الإنترنت والبريد الإلكتروني",
    option_d_en: "Delivering lessons and educational materials via the Internet to users",
    option_d_ar: "تقديم الدروس والمواد التعليمية عبر الإنترنت للمستخدمين",
    correct_option: "B",
    explanation_en: "Cashless payment is paying for goods or services without using physical cash — using cards, mobile apps, QR codes, etc.",
    explanation_ar: "الدفع غير النقدي هو دفع قيمة السلع أو الخدمات دون استخدام النقد المادي — باستخدام البطاقات أو تطبيقات الهاتف أو رموز QR وغيرها.",
  },
  // ==== LESSON 1-2: How AI Works — Classroom Tasks ====
  {
    id: "q1-2-c1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "CLASSROOM",
    question_en: "Which of the following options represents the broad field that includes computer systems capable of performing tasks such as learning, predicting, and recognizing speech and images?",
    question_ar: "أي من الخيارات التالية يمثل المجال الواسع الذي يضم أنظمة حاسوبية تستطيع تنفيذ مهام مثل التعلم والتنبؤ والتعرف على الكلام والصور؟",
    option_a_en: "Deep Learning",
    option_a_ar: "التعلم العميق",
    option_b_en: "Artificial Intelligence",
    option_b_ar: "الذكاء الاصطناعي",
    option_c_en: "Machine Learning",
    option_c_ar: "تعلم الآلة",
    option_d_en: "Generative AI",
    option_d_ar: "الذكاء الاصطناعي التوليدي",
    correct_option: "B",
    explanation_en: "Artificial Intelligence (AI) is the broad field encompassing computer systems that can learn, reason, and perform intelligent human-like behaviors.",
    explanation_ar: "الذكاء الاصطناعي هو المجال الواسع الذي يشمل الأنظمة الحاسوبية التي يمكنها التعلم والاستدلال وتنفيذ سلوكيات ذكية مشابهة للإنسان.",
  },
  {
    id: "q1-2-c2",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "CLASSROOM",
    question_en: "What is Machine Learning from the perspective of the hierarchy of AI technologies?",
    question_ar: "ماذا يُعد التعلم الآلي (Machine Learning) من منظور تسلسل تقنيات الذكاء الاصطناعي؟",
    option_a_en: "A branch of AI in which models learn patterns from data",
    option_a_ar: "فرع من الذكاء الاصطناعي تتعلم فيه النماذج أنماطًا من البيانات",
    option_b_en: "A style that relies exclusively on non-connected neural networks",
    option_b_ar: "أسلوب يعتمد حصرياً على شبكات عصبية غير متصلة",
    option_c_en: "A system for generating images and videos exclusively without training data",
    option_c_ar: "نظام لتوليد الصور ومقاطع الفيديو حصرياً دون بيانات تدريب",
    option_d_en: "A set of rules programmed manually in a strict and fixed manner",
    option_d_ar: "مجموعة من القواعد المبرمجة يدوياً بشكل صارم وثابت",
    correct_option: "A",
    explanation_en: "Machine Learning is a branch of AI where models learn patterns from data to make predictions or classifications, rather than following explicitly programmed rules.",
    explanation_ar: "تعلم الآلة هو فرع من الذكاء الاصطناعي تتعلم فيه النماذج أنماطاً من البيانات لإجراء تنبؤات أو تصنيفات، بدلاً من اتباع قواعد مبرمجة بشكل صريح.",
  },
  // ==== LESSON 1-2: Homework ====
  {
    id: "q1-2-h1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "HOMEWORK",
    question_en: "What is the term that describes a style of machine learning that relies on multi-layered neural networks to learn complex representations and patterns?",
    question_ar: "ما هو المصطلح الذي يصف أسلوباً من أساليب التعلم الآلي يعتمد على شبكات عصبية متعددة الطبقات لتعلم تمثيلات وأنماط معقدة؟",
    option_a_en: "Machine Learning",
    option_a_ar: "تعلم الآلة",
    option_b_en: "Generative AI",
    option_b_ar: "الذكاء الاصطناعي التوليدي",
    option_c_en: "Deep Learning",
    option_c_ar: "التعلم العميق",
    option_d_en: "Spam filter",
    option_d_ar: "مرشح الرسائل المزعجة",
    correct_option: "C",
    explanation_en: "Deep Learning is the style of machine learning that uses multi-layered neural networks to learn complex representations from large-scale data.",
    explanation_ar: "التعلم العميق هو أسلوب تعلم الآلة الذي يستخدم الشبكات العصبية متعددة الطبقات لتعلم تمثيلات معقدة من البيانات الضخمة.",
  },
  {
    id: "q1-2-h2",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "HOMEWORK",
    question_en: "What is the primary function of Generative AI systems?",
    question_ar: "ما هي الوظيفة الأساسية لأنظمة الذكاء الاصطناعي التوليدي؟",
    option_a_en: "Programming explicit rules for old computers",
    option_a_ar: "برمجة القواعد الصريحة للحواسيب القديمة",
    option_b_en: "Creating new content such as texts, images, audio, and software",
    option_b_ar: "إنشاء محتوى جديد مثل النصوص والصور والصوت والبرمجيات",
    option_c_en: "Classifying spam messages only without generating content",
    option_c_ar: "تصنيف رسائل البريد المزعجة فقط دون توليد محتوى",
    option_d_en: "Running integrated circuits according to Moore's Law",
    option_d_ar: "تشغيل الدوائر المتكاملة وفق قانون مور",
    correct_option: "B",
    explanation_en: "Generative AI's primary function is to create new content — including text, images, audio, and programs — using deep learning.",
    explanation_ar: "الوظيفة الأساسية للذكاء الاصطناعي التوليدي هي إنشاء محتوى جديد — بما في ذلك النصوص والصور والصوت والبرامج — باستخدام التعلم العميق.",
  },
  // ==== LESSON 1-2: Weekly Assessment Model A ====
  {
    id: "q1-2-wa1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Which of the following techniques does the majority of modern generative AI systems rely on to create new content?",
    question_ar: "أي من التقنيات التالية تعتمد عليها غالبية أنظمة الذكاء الاصطناعي التوليدي الحديثة لإنشاء محتوى جديد؟",
    option_a_en: "Explicitly programmed rules",
    option_a_ar: "القواعد المبرمجة صراحة",
    option_b_en: "Deep learning models and neural networks",
    option_b_ar: "نماذج التعلم العميق والشبكات العصبية",
    option_c_en: "Edge computing and Moore's Law",
    option_c_ar: "الحوسبة الطرفية وقانون مور",
    option_d_en: "Classic fixed bits",
    option_d_ar: "البتات الكلاسيكية الثابتة",
    correct_option: "B",
    explanation_en: "Modern generative AI systems (like ChatGPT, DALL-E) are built on deep learning models and neural networks trained on large datasets.",
    explanation_ar: "أنظمة الذكاء الاصطناعي التوليدي الحديثة (مثل ChatGPT وDALL-E) مبنية على نماذج التعلم العميق والشبكات العصبية المدرّبة على مجموعات بيانات ضخمة.",
  },
  {
    id: "q1-2-wa2",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What is meant by 'hallucination' when generative AI produces text?",
    question_ar: "ماذا يُقصد بمصطلح الهلوسة عندما ينتج الذكاء الاصطناعي التوليدي نصاً؟",
    option_a_en: "Producing text that appears reasonable and logical but is factually incorrect",
    option_a_ar: "إنتاج نص يبدو معقولاً ومنطقياً لكنه غير صحيح واقعياً",
    option_b_en: "Complete stop of responding due to Internet interruption",
    option_b_ar: "التوقف التام عن الاستجابة بسبب انقطاع الإنترنت",
    option_c_en: "Generating accurate images that are 100% matching reality",
    option_c_ar: "توليد صور دقيقة بنسبة مئة بالمئة ومطابقة للواقع تماماً",
    option_d_en: "Classifying spam messages with extreme accuracy",
    option_d_ar: "تصنيف رسائل البريد المزعجة بدقة فائقة",
    correct_option: "A",
    explanation_en: "Hallucination in AI refers to when a generative AI produces content that seems plausible but is factually wrong. Always verify AI-generated information with reliable sources.",
    explanation_ar: "الهلوسة في الذكاء الاصطناعي تشير إلى عندما ينتج الذكاء الاصطناعي التوليدي محتوى يبدو معقولاً لكنه خاطئ واقعياً. يجب دائمًا التحقق من المعلومات المنتجة بالذكاء الاصطناعي من مصادر موثوقة.",
  },
  // ==== LESSON 1-2: Weekly Assessment Model B ====
  {
    id: "q1-2-wb1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Which of the following is a direct example of machine learning applications?",
    question_ar: "أي من الخيارات التالية يُعد مثالاً مباشراً على تطبيقات تعلم الآلة؟",
    option_a_en: "Spam filters and product recommendations",
    option_a_ar: "مرشحات الرسائل المزعجة وتوصيات المنتجات",
    option_b_en: "Generating artistic images and complex videos",
    option_b_ar: "توليد الصور ومقاطع الفيديو الفنية المعقدة",
    option_c_en: "Processing data on peripheral devices for cars",
    option_c_ar: "معالجة البيانات على الأجهزة الطرفية للسيارات",
    option_d_en: "Running integrated circuits according to Moore's Law",
    option_d_ar: "تشغيل الدوائر المتكاملة وفق قانون مور",
    correct_option: "A",
    explanation_en: "Spam filters and product recommendations are classic examples of machine learning — they learn patterns from data to make predictions.",
    explanation_ar: "مرشحات الرسائل المزعجة وتوصيات المنتجات أمثلة كلاسيكية على تعلم الآلة — تتعلم الأنماط من البيانات لإجراء تنبؤات.",
  },
  {
    id: "q1-2-wb2",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What is the accurate description of Generative AI (GenAI)?",
    question_ar: "ما هو الوصف الدقيق للذكاء الاصطناعي التوليدي (GenAI)؟",
    option_a_en: "A system limited to classifying spam and removing viruses",
    option_a_ar: "نظام يقتصر على تصنيف البريد المزعج وإزالة الفيروسات",
    option_b_en: "AI that uses deep learning to generate new data such as texts and images",
    option_b_ar: "ذكاء اصطناعي يستخدم التعلم العميق لتوليد بيانات جديدة مثل النصوص والصور",
    option_c_en: "A computing technology that uses quantum mechanics and parallel processing",
    option_c_ar: "تقنية حوسبية تستخدم ميكانيكا الكم والمعالجة المتوازية",
    option_d_en: "A simple neural network with only one input and output layer",
    option_d_ar: "شبكة عصبية بسيطة ذات طبقة إدخال وإخراج واحدة فقط",
    correct_option: "B",
    explanation_en: "Generative AI uses deep learning to generate new data like text, images, audio, and code — going beyond classification to actual content creation.",
    explanation_ar: "الذكاء الاصطناعي التوليدي يستخدم التعلم العميق لتوليد بيانات جديدة مثل النصوص والصور والصوت والكود — متجاوزاً التصنيف إلى إنشاء المحتوى الفعلي.",
  },
  {
    id: "q1-2-wb3",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What are the layers between the input layer and the output layer in an artificial neural network called?",
    question_ar: "ماذا تسمى الطبقات الواقعة بين طبقة الإدخال وطبقة الإخراج في الشبكة العصبية الاصطناعية؟",
    option_a_en: "Hidden layers",
    option_a_ar: "الطبقات المخفية",
    option_b_en: "Peripheral layers",
    option_b_ar: "الطبقات الطرفية",
    option_c_en: "Cloud layers",
    option_c_ar: "الطبقات السحابية",
    option_d_en: "Linear layers",
    option_d_ar: "الطبقات الخطية",
    correct_option: "A",
    explanation_en: "In a neural network, the layers between the input and output layers are called 'hidden layers.' These are where the network learns complex patterns from data.",
    explanation_ar: "في الشبكة العصبية، الطبقات بين طبقة الإدخال وطبقة الإخراج تُسمى 'الطبقات المخفية'. وهنا تتعلم الشبكة الأنماط المعقدة من البيانات.",
  },
  {
    id: "q1-2-wb4",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What should students do to avoid the risks of 'hallucination' when using generative AI in preparing their school reports?",
    question_ar: "ما الذي يجب على المتعلمين فعله لتجنب مخاطر 'الهلوسة' عند استخدام الذكاء الاصطناعي التوليدي في إعداد تقاريرهم المدرسية؟",
    option_a_en: "Rely completely on the outputs without any human review",
    option_a_ar: "الاعتماد المطلق على المخرجات دون أي مراجعة بشرية",
    option_b_en: "Verify outputs and their sources and compare them with reliable facts",
    option_b_ar: "التحقق من المخرجات ومصادرها ومقارنتها بالحقائق الموثوقة",
    option_c_en: "Avoid using phones and computers completely and permanently",
    option_c_ar: "تجنب استخدام الهواتف والحواسيب بشكل كامل ودائم",
    option_d_en: "Copy texts literally and submit them directly to the teacher",
    option_d_ar: "نسخ النصوص حرفياً وتسليمها للمدرس مباشرة",
    correct_option: "B",
    explanation_en: "To avoid hallucination risks, students should always verify AI outputs against reliable sources and not accept AI-generated content at face value.",
    explanation_ar: "لتجنب مخاطر الهلوسة، يجب على الطلاب دائماً التحقق من مخرجات الذكاء الاصطناعي من مصادر موثوقة وعدم قبول المحتوى المنتج بالذكاء الاصطناعي كما هو.",
  },
  // ==== LESSON 1-2: Weekly Assessment Model C ====
  {
    id: "q1-2-wc1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Most current AI systems are designed to perform:",
    question_ar: "معظم أنظمة الذكاء الاصطناعي الحالية تُصمم لأداء:",
    option_a_en: "A specific task or limited set of tasks (narrow AI)",
    option_a_ar: "مهمة محددة أو مجموعة محدودة من المهام (ضيق النطاق)",
    option_b_en: "Simulation of full human consciousness in all fields without restrictions",
    option_b_ar: "محاكاة الوعي البشري الكامل في جميع المجالات دون قيود",
    option_c_en: "Manual programming of old household electrical devices",
    option_c_ar: "برمجة الأجهزة الكهربائية المنزلية القديمة يدوياً",
    option_d_en: "Management of global military communication networks only",
    option_d_ar: "إدارة شبكات الاتصال العسكرية العالمية فقط",
    correct_option: "A",
    explanation_en: "Current AI is 'narrow AI' — designed for specific tasks. No AI system today has general human-level intelligence across all domains.",
    explanation_ar: "الذكاء الاصطناعي الحالي 'ضيق النطاق' — مصمم لمهام محددة. لا يوجد نظام ذكاء اصطناعي اليوم لديه ذكاء عام بمستوى بشري في جميع المجالات.",
  },
  {
    id: "q1-2-wc2",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "Which of the following options represents the most appropriate technology for complex image analysis tasks and advanced speech recognition?",
    question_ar: "أي من الخيارات الآتية يمثل التقنية الأنسب لمهام تحليل الصور المعقدة والتعرف المتقدم على الكلام؟",
    option_a_en: "Deep Learning based on multi-layered neural networks",
    option_a_ar: "التعلم العميق المعتمد على شبكات عصبية متعددة الطبقات",
    option_b_en: "Rules programmed manually in a fixed linear style",
    option_b_ar: "القواعد المبرمجة يدوياً بأسلوب خطي ثابت",
    option_c_en: "Traditional cloud computing without AI",
    option_c_ar: "الحوسبة السحابية التقليدية دون ذكاء اصطناعي",
    option_d_en: "E-commerce and cashless payment",
    option_d_ar: "التجارة الإلكترونية والدفع غير النقدي",
    correct_option: "A",
    explanation_en: "Deep Learning with multi-layered neural networks excels at complex tasks like image analysis and speech recognition, which simpler rule-based approaches cannot handle.",
    explanation_ar: "التعلم العميق بالشبكات العصبية متعددة الطبقات يتميز في المهام المعقدة مثل تحليل الصور والتعرف على الكلام، وهي مهام لا تستطيع الأساليب القائمة على القواعد البسيطة التعامل معها.",
  },
  {
    id: "q1-2-wc3",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "EASY",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What is the basic benefit of the speed provided by generative AI to students when preparing reports?",
    question_ar: "ما هي الفائدة الأساسية للسرعة التي يوفرها الذكاء الاصطناعي التوليدي للطالب عند إعداد التقارير؟",
    option_a_en: "Helping complete tasks quickly with the need to be alert to risks of inaccuracy",
    option_a_ar: "المساعدة في إنجاز المهام سريعاً مع ضرورة الانتباه لمخاطر عدم الصحة",
    option_b_en: "Guaranteeing the accuracy of all information 100% automatically",
    option_b_ar: "ضمان صحة جميع المعلومات بنسبة مئة بالمئة تلقائياً",
    option_c_en: "Completely replacing books and official school sources",
    option_c_ar: "الاستغناء التام عن الكتب والمصادر المدرسية الرسمية",
    option_d_en: "Preventing the hallucination phenomenon from ever occurring",
    option_d_ar: "منع حدوث ظاهرة الهلوسة نهائياً",
    correct_option: "A",
    explanation_en: "Generative AI can speed up task completion, but students must remain vigilant about accuracy since AI can produce plausible-sounding but incorrect information (hallucination).",
    explanation_ar: "يمكن للذكاء الاصطناعي التوليدي أن يُسرّع إنجاز المهام، لكن يجب على الطلاب البقاء يقظين بشأن الدقة نظرًا لأن الذكاء الاصطناعي يمكنه إنتاج معلومات تبدو معقولة لكنها خاطئة (الهلوسة).",
  },
  {
    id: "q1-2-wc4",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What is the correct procedure that should be followed when using generative AI tools in assignments and projects?",
    question_ar: "ما هو الإجراء السليم الذي ينبغي اتباعه عند استخدام أدوات الذكاء الاصطناعي التوليدي في الواجبات والمشاريع؟",
    option_a_en: "Always verify the accuracy of information and review original sources and references",
    option_a_ar: "التحقق الدائم من صحة المعلومات ومراجعة المصادر والمراجع الأصلية",
    option_b_en: "Consider everything screens produce as absolute scientific facts beyond question",
    option_b_ar: "اعتبار كل ما تنتجه الشاشات حقائق علمية مطلقة لا تقبل التشكيك",
    option_c_en: "Not writing any school research and relying entirely on AI",
    option_c_ar: "عدم كتابة أي أبحاث مدرسية والاعتماد على الذكاء الاصطناعي كلياً",
    option_d_en: "Sending AI outputs without reading or inspecting them",
    option_d_ar: "إرسال مخرجات الذكاء الاصطناعي دون قراءتها أو تفحصها",
    correct_option: "A",
    explanation_en: "The correct procedure is to always verify AI-generated information and check original sources — treating AI as a starting point, not a final authority.",
    explanation_ar: "الإجراء الصحيح هو التحقق دائمًا من المعلومات المنتجة بالذكاء الاصطناعي والرجوع إلى المصادر الأصلية — معاملة الذكاء الاصطناعي كنقطة بداية وليس سلطة نهائية.",
  },
  // ==== LESSON 1-2: Neural Network question ====
  {
    id: "q1-2-nn1",
    lesson: "1-2",
    unit: "1",
    type: "MCQ",
    difficulty: "MEDIUM",
    source: "WEEKLY_ASSESSMENT",
    question_en: "What are the basic components that make up the artificial neural network to learn complex patterns from data?",
    question_ar: "ما هي المكونات الأساسية التي تتكون منها الشبكة العصبية الاصطناعية لتعلم الأنماط المعقدة من البيانات؟",
    option_a_en: "Connected layers containing neuronal units whose weights change during training",
    option_a_ar: "طبقات متصلة تضم وحدات عصبونية تتغير أوزانها أثناء التدريب",
    option_b_en: "A set of vacuum tubes and simple electrical circuits",
    option_b_ar: "مجموعة من الصمامات المفرغة والدوائر الكهربائية البسيطة",
    option_c_en: "Fixed programming rules written with purely linear algorithms",
    option_c_ar: "قواعد برمجية ثابتة ومكتوبة بخوارزميات خطية بحتة",
    option_d_en: "Manual switches for regulating the flow of electric current in the processor",
    option_d_ar: "مفاتيح يدوية لتنظيم تدفق التيار الكهربائي في المعالج",
    correct_option: "A",
    explanation_en: "Artificial neural networks consist of connected layers of neurons (units) whose connection weights change (are adjusted) during the training process to learn patterns.",
    explanation_ar: "تتكون الشبكات العصبية الاصطناعية من طبقات متصلة من النيورونات (الوحدات) التي تتغير أوزان روابطها (تُضبط) أثناء عملية التدريب لتعلم الأنماط.",
  },
  // ==== WRITTEN QUESTIONS — LESSON 1-1 ====
  {
    id: "q1-1-w1",
    lesson: "1-1",
    unit: "1",
    type: "WRITTEN",
    difficulty: "MEDIUM",
    source: "CLASSROOM",
    question_en: "Explain the development of information technology in the period from the 1940s to the 1960s, clarifying its main use in that period.",
    question_ar: "اشرح تطور تكنولوجيا المعلومات في الفترة الممتدة من الأربعينيات إلى الستينيات موضحًا استخدامها الأساسي في تلك الفترة.",
    ideal_answer_en: "In the 1940s-60s, the first electronic computers appeared, such as ENIAC, which used vacuum tubes. These computers were enormous in size (filling entire rooms) and were mainly used for military and scientific computation — such as calculating ballistic missile trajectories, weather prediction, and census data processing. They were not accessible to the general public.",
    ideal_answer_ar: "في الأربعينيات-الستينيات، ظهرت أولى الحواسيب الإلكترونية مثل ENIAC، والتي استخدمت الصمامات المفرغة. كانت هذه الحواسيب ضخمة الحجم (تملأ غرفاً بأكملها) وكانت تُستخدم أساساً في الحسابات العسكرية والعلمية — مثل حساب مسارات الصواريخ الباليستية والتنبؤ بالطقس ومعالجة بيانات التعداد السكاني. ولم تكن في متناول عامة الناس.",
    explanation_en: "Focus on: ENIAC, vacuum tubes, military/scientific use, large physical size.",
    explanation_ar: "ركّز على: ENIAC، الصمامات المفرغة، الاستخدام العسكري/العلمي، الحجم المادي الكبير.",
  },
  {
    id: "q1-1-w2",
    lesson: "1-1",
    unit: "1",
    type: "WRITTEN",
    difficulty: "MEDIUM",
    source: "CLASSROOM",
    question_en: "Clarify what is meant by Moore's Law and whether it is considered a fixed physical law. Explain your answer.",
    question_ar: "وضّح المقصود بـ قانون مور وهل يُعد قانوناً فيزيائياً ثابتاً؟ فسّر إجابتك.",
    ideal_answer_en: "Moore's Law is the empirical observation (not a physical law) that the number of transistors on an integrated circuit doubles approximately every two years. It is NOT a fixed physical law — it is a historical trend/observation. In recent years it has been approaching a physical limit due to quantum tunneling effects and leakage current as circuits become extremely small. New approaches like parallel processing and quantum computing are being explored to continue improving performance.",
    ideal_answer_ar: "قانون مور هو ملاحظة تجريبية (وليس قانوناً فيزيائياً) تفيد بأن عدد الترانزستورات في الدائرة المتكاملة يتضاعف تقريبًا كل عامين. وهو ليس قانوناً فيزيائياً ثابتاً — بل هو اتجاه/ملاحظة تاريخية. في السنوات الأخيرة بات يقترب من حد فيزيائي بسبب تأثيرات النفق الكمومي وتيارات التسرب مع صغر الدوائر الشديد. يجري استكشاف مناهج جديدة مثل المعالجة المتوازية والحوسبة الكمومية لمواصلة تحسين الأداء.",
    explanation_en: "Key points: empirical observation, not physical law, approaching physical limit, quantum tunneling, new approaches.",
    explanation_ar: "النقاط الرئيسية: ملاحظة تجريبية، ليس قانوناً فيزيائياً، يقترب من الحد الفيزيائي، النفق الكمومي، مناهج جديدة.",
  },
  {
    id: "q1-1-w3",
    lesson: "1-1",
    unit: "1",
    type: "WRITTEN",
    difficulty: "MEDIUM",
    source: "HOMEWORK",
    question_en: "Mention three social changes resulting from information technology.",
    question_ar: "اذكر ثلاثة تغييرات اجتماعية ناتجة عن تكنولوجيا المعلومات.",
    ideal_answer_en: "1. SNS (Social Networking Services): Platforms like Facebook and Twitter allow users to connect, communicate, and share information rapidly worldwide.\n2. E-commerce: Online platforms like Amazon allow buying and selling goods without physical stores.\n3. Remote Work: People can now work from home using the Internet, changing traditional office-based work culture.",
    ideal_answer_ar: "1. شبكات التواصل الاجتماعي (SNS): منصات مثل فيسبوك وتويتر تتيح للمستخدمين التواصل ومشاركة المعلومات بسرعة حول العالم.\n2. التجارة الإلكترونية: منصات إلكترونية مثل أمازون تتيح شراء وبيع البضائع دون متاجر مادية.\n3. العمل عن بُعد: أصبح بإمكان الناس العمل من المنزل باستخدام الإنترنت، مما غيّر ثقافة العمل المكتبي التقليدي.",
    explanation_en: "Can include any three of: SNS, e-commerce, remote work, online learning, cashless payment.",
    explanation_ar: "يمكن ذكر أي ثلاثة من: شبكات التواصل الاجتماعي، التجارة الإلكترونية، العمل عن بُعد، التعلم الإلكتروني، الدفع غير النقدي.",
  },
  {
    id: "q1-1-w4",
    lesson: "1-1",
    unit: "1",
    type: "WRITTEN",
    difficulty: "HARD",
    source: "CLASSROOM",
    question_en: "Clarify the characteristics and uses of the three notable emerging technologies mentioned in the lesson (autonomous driving, augmented/virtual reality, and quantum computing).",
    question_ar: "وضّح خصائص واستخدامات التقنيات الناشئة الثلاث البارزة المذكورة في الدرس (القيادة الذاتية، الواقع المعزز/الافتراضي، والحوسبة الكمومية).",
    ideal_answer_en: "1. Autonomous Driving: Uses AI, cameras, and sensors to drive a vehicle without human operation. Uses edge computing for instant on-board data processing to avoid dangerous delays.\n\n2. AR (Augmented Reality): Adds digital information on top of real-world images. Example: furniture placement apps, navigation overlays.\n   VR (Virtual Reality): Immerses the user in a fully computer-generated virtual environment. Example: gaming, training simulations.\n\n3. Quantum Computing: Uses quantum mechanics principles (superposition, entanglement) to process information. Qubits can be 0 and 1 simultaneously, potentially solving complex problems much faster than classical computers.",
    ideal_answer_ar: "1. القيادة الذاتية: تستخدم الذكاء الاصطناعي والكاميرات والمستشعرات لقيادة المركبة دون تدخل بشري. تستخدم الحوسبة الطرفية لمعالجة البيانات فورياً على متن المركبة لتجنب التأخيرات الخطيرة.\n\n2. الواقع المعزز (AR): يضيف معلومات رقمية فوق صور العالم الحقيقي. مثال: تطبيقات وضع الأثاث، تراكب الملاحة.\n   الواقع الافتراضي (VR): يُغمر المستخدم في بيئة افتراضية مولدة حاسوبياً بالكامل. مثال: الألعاب، محاكاة التدريب.\n\n3. الحوسبة الكمومية: تستخدم مبادئ ميكانيكا الكم (التراكب، التشابك) لمعالجة المعلومات. يمكن للكيوبت أن يكون 0 و1 في آنٍ واحد، مما يُتيح حل المشكلات المعقدة بشكل أسرع بكثير من الحواسيب الكلاسيكية.",
    explanation_en: "Score full marks by covering all three technologies with characteristics AND uses/examples for each.",
    explanation_ar: "احصل على الدرجة الكاملة بتغطية التقنيات الثلاث مع الخصائص والاستخدامات/الأمثلة لكل منها.",
  },
  // ==== LESSON 1-2 WRITTEN ====
  {
    id: "q1-2-w1",
    lesson: "1-2",
    unit: "1",
    type: "WRITTEN",
    difficulty: "HARD",
    source: "CLASSROOM",
    question_en: "Define Artificial Intelligence and clarify in three points the difference between machine learning, deep learning, and generative AI.",
    question_ar: "عرّف مفهوم الذكاء الاصطناعي، موضحًا في ثلاث نقاط الفرق بين التعلم الآلي والتعلم العميق والذكاء الاصطناعي التوليدي.",
    ideal_answer_en: "AI: A general term for technologies that reproduce intelligent human behavior on a computer, such as speech recognition, image recognition, and translation.\n\n1. Machine Learning: Learns patterns from data to make predictions and judgments (e.g., spam filters). Does not require explicit rule programming.\n\n2. Deep Learning: An advanced subset of machine learning using multi-layered neural networks. Requires large-scale data. Better at complex tasks like image analysis and speech synthesis.\n\n3. Generative AI: Uses deep learning to generate NEW data (text, images, audio, code). Example: ChatGPT, DALL-E. Risk: hallucination — may produce plausible but factually incorrect content.",
    ideal_answer_ar: "الذكاء الاصطناعي: مصطلح عام للتقنيات التي تُحاكي السلوك البشري الذكي على حاسوب، مثل التعرف على الكلام والصور والترجمة.\n\n1. تعلم الآلة: يتعلم الأنماط من البيانات لإجراء تنبؤات وأحكام (مثل مرشحات الرسائل المزعجة). لا يتطلب برمجة قواعد صريحة.\n\n2. التعلم العميق: مجموعة فرعية متقدمة من تعلم الآلة تستخدم الشبكات العصبية متعددة الطبقات. يتطلب بيانات ضخمة. أفضل في المهام المعقدة مثل تحليل الصور وتوليف الصوت.\n\n3. الذكاء الاصطناعي التوليدي: يستخدم التعلم العميق لتوليد بيانات جديدة (نصوص، صور، صوت، كود). مثال: ChatGPT، DALL-E. خطر: الهلوسة — قد ينتج محتوى يبدو معقولاً لكنه غير صحيح واقعياً.",
    explanation_en: "Key: AI definition + 3 clear distinctions between ML, DL, and GenAI with examples.",
    explanation_ar: "المفتاح: تعريف الذكاء الاصطناعي + 3 فروق واضحة بين تعلم الآلة والتعلم العميق والذكاء الاصطناعي التوليدي مع أمثلة.",
  },
  {
    id: "q1-2-w2",
    lesson: "1-2",
    unit: "1",
    type: "WRITTEN",
    difficulty: "MEDIUM",
    source: "CLASSROOM",
    question_en: "Explain how models in Machine Learning learn compared to traditional methods based on explicit rule programming.",
    question_ar: "اشرح كيف تتعلم النماذج في فرع التعلم الآلي مقارنة بالطرق التقليدية المعتمدة على البرمجة الصريحة للقواعد.",
    ideal_answer_en: "Traditional programming: A programmer writes explicit rules for every possible situation. Example: 'If email contains the word FREE, mark as spam.' This is rigid and cannot handle new patterns.\n\nMachine Learning: Instead of writing rules, you provide the model with thousands of examples of spam and non-spam emails. The model identifies patterns on its own and learns to classify new emails it has never seen before. As it processes more data, it improves its accuracy automatically.",
    ideal_answer_ar: "البرمجة التقليدية: يكتب المبرمج قواعد صريحة لكل موقف ممكن. مثال: 'إذا احتوى البريد الإلكتروني على كلمة مجاناً، صنّفه كبريد مزعج.' هذا صارم ولا يمكنه التعامل مع أنماط جديدة.\n\nتعلم الآلة: بدلاً من كتابة القواعد، تُزوّد النموذج بآلاف الأمثلة من رسائل البريد المزعجة وغير المزعجة. يُحدد النموذج الأنماط بنفسه ويتعلم تصنيف رسائل جديدة لم يرها من قبل. مع معالجة المزيد من البيانات، يُحسّن دقته تلقائياً.",
    explanation_en: "Key distinction: explicit rules vs learning from data/examples.",
    explanation_ar: "الفرق الرئيسي: القواعد الصريحة مقابل التعلم من البيانات/الأمثلة.",
  },
  ...OFFICIAL_WRITTEN_L1_L2,
  ...OFFICIAL_ASSESSMENTS_L3,
  ...OFFICIAL_ASSESSMENTS_L4,
  ...CHAPTER1_WORKSHOP_QUESTIONS,
];

// ============================================================
// Chapter 4 Master Revision — Ministry-Scoped Structured Content
// ============================================================

export interface SplitSide {
  badge_en: string;
  badge_ar: string;
  title_en: string;
  title_ar: string;
  arrowLabel_en: string;
  arrowLabel_ar: string;
  bullets_en: string[];
  bullets_ar: string[];
  examples_en: string;
  examples_ar: string;
  tone: 'slate' | 'sky' | 'indigo' | 'emerald' | 'teal' | 'amber' | 'rose';
}

export interface ComparisonBlock {
  title_en: string;
  title_ar: string;
  left: SplitSide;
  right: SplitSide;
}

export interface MatrixTable {
  title_en: string;
  title_ar: string;
  headers_en: string[];
  headers_ar: string[];
  rows: {
    cells_en: string[];
    cells_ar: string[];
    highlight?: boolean;
  }[];
}

export interface VisualGridItem {
  code: string;
  title_en: string;
  title_ar: string;
  desc_en: string;
  desc_ar: string;
  example_en: string;
  example_ar: string;
  color: 'sky' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'teal';
}

export interface RevisionQuestion {
  id: string;
  tag_en: string;
  tag_ar: string;
  q_en: string;
  q_ar: string;
  a_en: string;
  a_ar: string;
  why_en: string;
  why_ar: string;
}

export interface StageRevisionData {
  id: '4-1' | '4-2' | '4-3' | '4-4';
  badge: string;
  gradient: string;
  accentText: string;
  title_en: string;
  title_ar: string;
  anchor_en: string;
  anchor_ar: string;
  time_en: string;
  time_ar: string;
  sequenceSteps_en: string[];
  sequenceSteps_ar: string[];
  splitComparisons: ComparisonBlock[];
  tables: MatrixTable[];
  gridTitle_en?: string;
  gridTitle_ar?: string;
  gridItems?: VisualGridItem[];
  callout_en?: { title: string; body: string; tone: 'amber' | 'teal' | 'rose' };
  callout_ar?: { title: string; body: string; tone: 'amber' | 'teal' | 'rose' };
  questions: RevisionQuestion[];
}

export const CH4_MASTER_STAGES: StageRevisionData[] = [
  {
    id: '4-1',
    badge: '4-1',
    gradient: 'from-sky-600 to-cyan-700',
    accentText: 'text-sky-700',
    title_en: 'Media Types & Characteristics',
    title_ar: 'أنواع الوسائط وخصائصها',
    anchor_en: 'REACH — Pick the right channel & combine media by purpose',
    anchor_ar: 'الوصول — اختر الوسيلة المناسبة وادمج الوسائط حسب الغرض',
    time_en: '10 min',
    time_ar: '10 دقائق',
    sequenceSteps_en: [
      'One-Way vs. Two-Way Communication',
      'Compare the 5 Media Types',
      'Website: 5 Strengths vs. 3 Constraints',
      'Purpose-Driven Cross-Media Mix',
    ],
    sequenceSteps_ar: [
      'الاتصال أحادي الاتجاه مقابل ثنائي الاتجاه',
      'مقارنة الوسائط الخمسة',
      'الموقع: 5 نقاط قوة مقابل 3 قيود',
      'استراتيجية الدمج حسب الغرض',
    ],
    splitComparisons: [
      {
        title_en: 'Communication Direction: One-Way vs. Two-Way',
        title_ar: 'اتجاه الاتصال: أحادي الاتجاه مقابل ثنائي الاتجاه',
        left: {
          badge_en: 'ONE-WAY',
          badge_ar: 'أحادي الاتجاه',
          title_en: 'Traditional Broadcast & Print',
          title_ar: 'البث التقليدي والمطبوع',
          arrowLabel_en: 'Sender ──────▶ Receiver',
          arrowLabel_ar: 'المرسِل ◀────── المستقبِل',
          bullets_en: [
            'Information travels in one direction only.',
            'Audience receives the message without direct reply inside the medium.',
            'Media: TV, Radio, Newspaper.',
          ],
          bullets_ar: [
            'تنتقل المعلومة في اتجاه واحد فقط من المرسل للمتلقي.',
            'لا يستطيع المتلقي الرد أو إرسال بيانات عبر نفس الوسيلة.',
            'الوسائط: التلفزيون، الراديو، الصحيفة.',
          ],
          examples_en: 'Example: Watching an evening news broadcast or reading a printed newspaper.',
          examples_ar: 'مثال: مشاهدة نشرة الأخبار في التلفزيون أو قراءة صحيفة مطبوعة.',
          tone: 'slate',
        },
        right: {
          badge_en: 'TWO-WAY',
          badge_ar: 'ثنائي الاتجاه',
          title_en: 'Interactive Digital Media',
          title_ar: 'الوسائط الرقمية التفاعلية',
          arrowLabel_en: 'Sender ◀────▶ Receiver',
          arrowLabel_ar: 'المرسِل ◀────▶ المستقبِل',
          bullets_en: [
            'Users can respond, interact, and share back.',
            'Supports registration forms, comments, inquiries, and reposts.',
            'Media: Website, SNS (Social Networking Services).',
          ],
          bullets_ar: [
            'يستطيع المستخدم الاستجابة والتفاعل والمشاركة.',
            'يدعم نماذج التسجيل، التعليقات، الاستفسارات، وإعادة النشر.',
            'الوسائط: الموقع الإلكتروني، منصات التواصل (SNS).',
          ],
          examples_en: 'Example: Filling an online school form on a website or commenting/sharing on SNS.',
          examples_ar: 'مثال: ملء استمارة تسجيل على موقع المدرسة أو التعليق والمشاركة على SNS.',
          tone: 'sky',
        },
      },
      {
        title_en: 'Website Deep Dive: 5 Strengths vs. 3 Constraints',
        title_ar: 'الموقع الإلكتروني: نقاط القوة الخمس مقابل القيود الثلاثة',
        left: {
          badge_en: '5 STRENGTHS',
          badge_ar: '5 نقاط قوة',
          title_en: 'Why Organizations Rely on Websites',
          title_ar: 'لماذا تعتمد المؤسسات على المواقع الإلكترونية؟',
          arrowLabel_en: 'Rich · Updated · Global · Interactive · No-Install',
          arrowLabel_ar: 'متنوع · متجدد · عالمي · تفاعلي · بلا تثبيت',
          bullets_en: [
            '1. Diverse Media: Combines text, images, video, audio & animation.',
            '2. Anytime Updates: Edit or publish new info immediately.',
            '3. Global Reach: Accessible from anywhere in the world.',
            '4. Two-Way Interaction: Forms, bookings, surveys, inquiries.',
            '5. Browser-Only: Works directly in any browser with no app install.',
          ],
          bullets_ar: [
            '1. تنوع الوسائط: يجمع النص والصورة والفيديو والصوت والحركة.',
            '2. التحديث في أي وقت: تعديل ونشر المعلومات فوراً.',
            '3. الوصول العالمي: متاح من أي مكان في العالم.',
            '4. تفاعل ثنائي الاتجاه: نماذج تسجيل واستفسارات.',
            '5. المتصفح فقط: يعمل مباشرة دون تثبيت تطبيق.',
          ],
          examples_en: 'Best for: Detailed structured guides, official portals, and online registration.',
          examples_ar: 'الأنسب لـ: الأدلة المفصلة المنظمة، البوابات الرسمية، والتسجيل الإلكتروني.',
          tone: 'emerald',
        },
        right: {
          badge_en: '3 CONSTRAINTS',
          badge_ar: '3 قيود',
          title_en: 'Limitations You Must Plan For',
          title_ar: 'قيود يجب مراعاتها عند التصميم',
          arrowLabel_en: 'Internet · Passive Pull · Device Variance',
          arrowLabel_ar: 'إنترنت · وسيلة سلبية · تفاوت الأجهزة',
          bullets_en: [
            '1. Requires Internet: Cannot be opened offline (unlike printed newspapers).',
            '2. Passive Medium: Users must actively search for or visit the site.',
            '3. Device & Network Variance: Layout and speed differ across phones, PCs, and slow connections.',
          ],
          bullets_ar: [
            '1. يتطلب اتصالاً بالإنترنت: لا يعمل بلا إنترنت (عكس الصحيفة المطبوعة).',
            '2. وسيلة سلبية: يجب أن يبحث المستخدم عنها أو يدخل رابطها بنفسه.',
            '3. تفاوت العرض والسرعة: يختلف الشكل وسرعة التحميل حسب الجهاز وسرعة الإنترنت.',
          ],
          examples_en: 'Fix: Pair with SNS/TV to attract visitors, and compress media for mobile speed.',
          examples_ar: 'الحل: الدمج مع SNS/التلفزيون لجذب الزوار، وضغط الوسائط لسرعة الهاتف.',
          tone: 'rose',
        },
      },
    ],
    tables: [
      {
        title_en: 'The Five Ministry Media Types Comparison (Textbook p. 76)',
        title_ar: 'جدول مقارنة الوسائط الخمس المعتمدة (كتاب الوزارة ص 76)',
        headers_en: ['Medium', 'Format', 'Direction', 'Key Strength', 'Key Limitation'],
        headers_ar: ['الوسيلة', 'طبيعة المحتوى', 'الاتجاه', 'أبرز نقطة قوة', 'أبرز قيد'],
        rows: [
          {
            cells_en: ['TV', 'Video + Audio', 'One-Way', 'Mass reach & strong emotional impact', 'High cost; fixed broadcast times'],
            cells_ar: ['التلفزيون', 'فيديو + صوت', 'أحادي', 'انتشار جماهيري وتأثير بصري قوي', 'تكلفة عالية ومواعيد بث ثابتة'],
          },
          {
            cells_en: ['Radio', 'Audio only', 'One-Way', 'Listen hands-free while moving/working', 'No visuals; easy to miss details'],
            cells_ar: ['الراديو', 'صوت فقط', 'أحادي', 'الاستماع أثناء التنقل والعمل', 'بلا صور؛ يصعب مراجعة التفاصيل'],
          },
          {
            cells_en: ['Newspaper', 'Text + Static Images', 'One-Way', 'Tangible print; works offline anytime', 'Slow updates; no interaction'],
            cells_ar: ['الصحيفة', 'نص + صور ثابتة', 'أحادي', 'أثر مادي ملموس وتُقرأ بلا إنترنت', 'تحديث بطيء وبلا تفاعل'],
          },
          {
            cells_en: ['Website', 'All 5 media formats', 'Two-Way', 'Deep organized info & browser access', 'Passive (must be visited); needs Internet'],
            cells_ar: ['الموقع الإلكتروني', 'كل الوسائط', 'ثنائي', 'معلومات عميقة منظمة عبر المتصفح', 'وسيلة سلبية وتتطلب إنترنت'],
            highlight: true,
          },
          {
            cells_en: ['SNS', 'Short posts, media, shares', 'Two-Way', 'Rapid viral sharing & instant feedback', 'Short post lifespan; limited layout control'],
            cells_ar: ['منصات التواصل (SNS)', 'منشورات ومشاركات', 'ثنائي', 'انتشار سريع وتفاعل فوري', 'عمر قصير للمنشور وتحكم محدود بالتصميم'],
          },
        ],
      },
    ],
    callout_en: {
      title: 'Cross-Media Rule (Combining Media by Purpose)',
      body: 'Never force one medium to do everything. Use TV or SNS to grab attention quickly, Newspaper for offline physical retention, and the Website as the central hub for full details and two-way forms.',
      tone: 'teal',
    },
    callout_ar: {
      title: 'قاعدة الدمج بين الوسائط حسب الغرض',
      body: 'لا تعتمد على وسيلة واحدة لكل شيء: استخدم التلفزيون أو SNS لجذب الانتباه السريع، والصحيفة للأثر المادي بلا إنترنت، والموقع الإلكتروني كمركز أساسي للتفاصيل الكاملة ونماذج التسجيل.',
      tone: 'teal',
    },
    questions: [
      {
        id: 'rev-41-1',
        tag_en: 'Concept Check',
        tag_ar: 'تحديد مفهوم',
        q_en: 'Which medium remains physically printed and can be read without an Internet connection?',
        q_ar: 'ما الوسيلة التي تبقى موجودة مادياً وتُقرأ دون اتصال بالإنترنت؟',
        a_en: 'Newspaper (الصحيفة المطبوعة).',
        a_ar: 'الصحيفة المطبوعة (Newspaper).',
        why_en: 'Websites and SNS require Internet; TV and Radio depend on live/streamed broadcast, while Newspapers stay physically tangible offline.',
        why_ar: 'المواقع و SNS تحتاج إنترنت، والتلفزيون والراديو بثاً، بينما الصحيفة تبقى مطبوعة مادياً وتُقرأ بلا إنترنت.',
      },
      {
        id: 'rev-41-2',
        tag_en: 'Comparison Trap',
        tag_ar: 'مقارنة وزارية',
        q_en: 'Compare TV and Radio in terms of senses used, situation, and communication direction.',
        q_ar: 'قارن بين التلفزيون والراديو من حيث الحواس المستخدمة، ظروف الاستخدام، واتجاه الاتصال.',
        a_en: 'TV uses sight + hearing (video + audio); Radio uses hearing only (audio, ideal while driving/working); BOTH are one-way.',
        a_ar: 'التلفزيون يستخدم السمع والبصر (فيديو + صوت)؛ الراديو يستخدم السمع فقط (مناسب أثناء القيادة والعمل)؛ وكلاهما أحادي الاتجاه.',
        why_en: 'Exam trap: students sometimes forget that Radio is also one-way, or miss its "hands-free while moving" advantage.',
        why_ar: 'فخ امتحاني: ينسى البعض أن الراديو أحادي الاتجاه أيضاً أو يغفل ميزة الاستماع أثناء التنقل.',
      },
      {
        id: 'rev-41-3',
        tag_en: 'Applied Cross-Media',
        tag_ar: 'تطبيق الدمج',
        q_en: 'A school wants to announce an open day widely to parents and let them register online. Which media mix fits best?',
        q_ar: 'تريد مدرسة الإعلان عن يوم مفتوح لأولياء الأمور وإتاحة التسجيل الإلكتروني. ما مزيج الوسائط الأنسب؟',
        a_en: 'Announce via SNS for rapid reach + link to the School Website for the full schedule and two-way registration form.',
        a_ar: 'النشر عبر SNS للوصول السريع + وضع رابط الموقع الإلكتروني لعرض الجدول الكامل ونموذج التسجيل ثنائي الاتجاه.',
        why_en: 'A website is passive on its own, so SNS brings traffic while the Website handles structured info and registration.',
        why_ar: 'الموقع وسيلة سلبية بمفرده، لذا تجلب SNS الزوار ويتولى الموقع التفاصيل والتسجيل.',
      },
    ],
  },
  {
    id: '4-2',
    badge: '4-2',
    gradient: 'from-indigo-600 to-violet-700',
    accentText: 'text-indigo-700',
    title_en: 'UCD, Wireframe & CRAP Principles',
    title_ar: 'التصميم المتمركز حول المستخدم ومبادئ CRAP',
    anchor_en: 'CLARITY — Persona → Wireframe → CRAP → Usability & Accessibility',
    anchor_ar: 'الوضوح — الشخصية ← المخطط الهيكلي ← CRAP ← قابلية الاستخدام وإمكانية الوصول',
    time_en: '12 min',
    time_ar: '12 دقيقة',
    sequenceSteps_en: [
      '1. Persona (Who is the user?)',
      '2. Wireframe (Grayscale layout & 4 regions)',
      '3. CRAP (Visual clarity & RTL/LTR)',
      '4. UCD Goals (Usability & Accessibility)',
    ],
    sequenceSteps_ar: [
      '1. الشخصية Persona (من المستخدم؟)',
      '2. المخطط الهيكلي Wireframe (بلا ألوان)',
      '3. مبادئ CRAP (الوضوح ومحاذاة RTL)',
      '4. أهداف UCD (قابلية الاستخدام وإمكانية الوصول)',
    ],
    splitComparisons: [
      {
        title_en: 'Planning Before Polishing: Persona vs. Wireframe',
        title_ar: 'التخطيط قبل التجميل: شخصية المستخدم مقابل المخطط الهيكلي',
        left: {
          badge_en: 'STEP 1: PERSONA',
          badge_ar: 'الخطوة 1: Persona',
          title_en: 'Who Are We Designing For?',
          title_ar: 'لمن نصمم الموقع؟',
          arrowLabel_en: 'Research-Based User Model',
          arrowLabel_ar: 'نموذج مستخدم قائم على البحث',
          bullets_en: [
            'Defines target user age, device, goals, and pain points.',
            'Built from real user understanding—not guesswork.',
            'Prevents designers from designing only for their own taste.',
          ],
          bullets_ar: [
            'يحدد عمر المستخدم، جهازه، أهدافه، والصعوبات التي يواجهها.',
            'يُبنى على فهم فعلي للمستخدمين وليس تخميناً.',
            'يمنع المصمم من التصميم وفق ذوقه الشخصي فقط.',
          ],
          examples_en: 'Example: "Busy parent checking exam grades quickly on a smartphone."',
          examples_ar: 'مثال: «ولي أمر مشغول يراجع درجات ابنه سريعاً من الهاتف».',
          tone: 'indigo',
        },
        right: {
          badge_en: 'STEP 2: WIREFRAME',
          badge_ar: 'الخطوة 2: Wireframe',
          title_en: 'Where Does Every Element Go?',
          title_ar: 'أين يوضع كل عنصر وأولويته؟',
          arrowLabel_en: 'Black · White · Gray Skeleton',
          arrowLabel_ar: 'هيكل بالأبيض والأسود والرمادي',
          bullets_en: [
            'Intentionally drawn WITHOUT final colors or decorative fonts.',
            'Locks information priority and page flow early.',
            '4 Regions: Header (logo/title), Navigation (links), Main Content (core task), Footer (contact/copyright).',
          ],
          bullets_ar: [
            'يُرسم عمداً بدون ألوان نهائية أو زخارف لعدم التشتيت.',
            'يحدد أولوية المعلومات وتدفق الصفحة مبكراً.',
            '4 مناطق: الرأس (Header)، القائمة (Navigation)، المحتوى الرئيسي (Main)، التذييل (Footer).',
          ],
          examples_en: 'Example: Placing the grade summary at the very top of Main Content.',
          examples_ar: 'مثال: وضع ملخص الدرجات في أعلى المحتوى الرئيسي قبل أي تفاصيل ثانوية.',
          tone: 'slate',
        },
      },
      {
        title_en: 'Two Pillars of User-Centered Design (UCD)',
        title_ar: 'ركيزتا التصميم المتمركز حول المستخدم (UCD)',
        left: {
          badge_en: 'USABILITY',
          badge_ar: 'قابلية الاستخدام',
          title_en: 'Easy, Fast & Error-Free',
          title_ar: 'سهولة وسرعة إنجاز المهمة',
          arrowLabel_en: 'Efficiency & Clarity',
          arrowLabel_ar: 'الكفاءة والوضوح',
          bullets_en: [
            'Users find what they need quickly without confusion.',
            'Clear navigation labels and logical button placement.',
            'Minimizes steps and user frustration.',
          ],
          bullets_ar: [
            'يصل المستخدم لهدفه بسرعة دون حيرة أو تشتت.',
            'تسميات قوائم واضحة وأماكن منطقية للأزرار.',
            'تقليل الخطوات والأخطاء أثناء الاستخدام.',
          ],
          examples_en: 'Example: A student finds "Download Schedule" in 1 click from the homepage.',
          examples_ar: 'مثال: يصل الطالب لزر «تحميل الجدول» بنقرة واحدة من الرئيسية.',
          tone: 'teal',
        },
        right: {
          badge_en: 'ACCESSIBILITY',
          badge_ar: 'إمكانية الوصول',
          title_en: 'Usable by Everyone',
          title_ar: 'متاح للجميع بلا استثناء',
          arrowLabel_en: 'Inclusive for All Abilities',
          arrowLabel_ar: 'شمولية لجميع القدرات والأعمار',
          bullets_en: [
            'Includes elderly users, people with low vision, and users with impairments.',
            'Requires strong color contrast and readable/scalable fonts.',
            'Uses Alt Text on images and clear headings for screen readers.',
          ],
          bullets_ar: [
            'يشمل كبار السن وضعاف البصر وذوي الاحتياجات الخاصة.',
            'يتطلب تبايناً لونياً قوياً وخطوطاً واضحة قابلة للتكبير.',
            'يستخدم النص البديل (Alt Text) للصور وعناوين واضحة لقارئات الشاشة.',
          ],
          examples_en: 'Trap: Light-gray text on a white button breaks Accessibility AND Contrast!',
          examples_ar: 'انتبه: النص الرمادي الفاتح على خلفية بيضاء يخرق إمكانية الوصول والتباين معاً!',
          tone: 'amber',
        },
      },
    ],
    tables: [],
    gridTitle_en: 'CRAP Design Principles (4 Visual Rules for Instant Clarity)',
    gridTitle_ar: 'مبادئ التصميم الأربعة CRAP (للوضوح الفوري)',
    gridItems: [
      {
        code: 'C',
        title_en: 'Contrast (التباين)',
        title_ar: 'التباين (Contrast)',
        desc_en: 'Make key elements (CTA buttons, main titles) stand out using size, weight, or color difference.',
        desc_ar: 'تمييز العناصر المهمة (أزرار الإجراء، العناوين) بالحجم أو السُمك أو اختلاف اللون.',
        example_en: 'Bold dark-teal "Register" button on a clean light background.',
        example_ar: 'زر «تسجيل» بلون داكن واضح على خلفية فاتحة.',
        color: 'sky',
      },
      {
        code: 'R',
        title_en: 'Repetition (التكرار)',
        title_ar: 'التكرار (Repetition)',
        desc_en: 'Reuse consistent colors, fonts, icons, and button styles across pages so users recognize patterns.',
        desc_ar: 'توحيد الألوان والخطوط وأنماط الأزرار عبر الصفحات لبناء هوية متماسكة.',
        example_en: 'All primary buttons share the same shape, color, and corner radius.',
        example_ar: 'كل الأزرار الرئيسية بنفس الشكل واللون في جميع الصفحات.',
        color: 'indigo',
      },
      {
        code: 'A',
        title_en: 'Alignment (المحاذاة)',
        title_ar: 'المحاذاة (Alignment)',
        desc_en: 'Align items on clean straight axes. Arabic (RTL) aligns Right; English (LTR) aligns Left.',
        desc_ar: 'ترتيب العناصر على خط بصري مستقيم. العربية تُحاذى لليمين (RTL) والإنجليزية لليسار (LTR).',
        example_en: 'Form labels and input boxes lined up along a single vertical edge.',
        example_ar: 'محاذاة تسميات الحقول ومربعات الإدخال على خط واحد.',
        color: 'emerald',
      },
      {
        code: 'P',
        title_en: 'Proximity (التقارب)',
        title_ar: 'التقارب (Proximity)',
        desc_en: 'Group related items closely together and separate unrelated groups with whitespace.',
        desc_ar: 'تجميع العناصر المرتبطة معاً وفصل المجموعات المختلفة بمساحات بيضاء.',
        example_en: 'Each field label sits right next to its own input box, not the previous one.',
        example_ar: 'عنوان كل حقل ملاصق لمربعه الخاص وليس للحقل السابق.',
        color: 'amber',
      },
    ],
    questions: [
      {
        id: 'rev-42-1',
        tag_en: 'Spot the Violation',
        tag_ar: 'اكتشف المخالفة',
        q_en: 'On a signup form, each field label sits closer to the previous box than to its own input box. Which CRAP principle was broken?',
        q_ar: 'في نموذج تسجيل، يظهر عنوان الحقل أقرب إلى المربع السابق من مربعه الخاص. أي مبدأ من CRAP تم انتهاكه؟',
        a_en: 'Proximity (التقارب).',
        a_ar: 'التقارب (Proximity).',
        why_en: 'Proximity requires placing related items (a label + its own input) close together and adding space between separate fields.',
        why_ar: 'التقارب يوجب تجميع كل عنوان مع حقله الخاص وفصل الحقول عن بعضها بمسافة.',
      },
      {
        id: 'rev-42-2',
        tag_en: 'Dual Violation',
        tag_ar: 'مخالفة مزدوجة',
        q_en: 'Light-gray text on a white "Submit" button violates which two concepts?',
        q_ar: 'نص رمادي فاتح على خلفية بيضاء في زر «إرسال» ينتهك أي مفهومين معاً؟',
        a_en: 'Contrast (التباين) and Accessibility (إمكانية الوصول).',
        a_ar: 'التباين (Contrast) وإمكانية الوصول (Accessibility).',
        why_en: 'Low contrast hides the important CTA and makes it unreadable for low-vision and elderly users.',
        why_ar: 'ضعف التباين يُخفي الزر المهم ويمنع ضعاف البصر وكبار السن من قراءته.',
      },
      {
        id: 'rev-42-3',
        tag_en: 'Workflow Synthesis',
        tag_ar: 'تكامل الخطوات',
        q_en: 'Explain how Persona, Wireframe, and CRAP integrate into UCD.',
        q_ar: 'اشرح كيف يتكامل Persona و Wireframe و CRAP في التصميم المتمركز حول المستخدم (UCD).',
        a_en: '1) Persona clarifies who the user is & needs → 2) Wireframe fixes layout priority in grayscale → 3) CRAP applies visual clarity & consistency for Usability & Accessibility.',
        a_ar: '1) Persona تحدد من المستخدم واحتياجاته ← 2) Wireframe يحدد الأولويات بلا تشتيت لوني ← 3) CRAP تضيف الوضوح والتنظيم لتحقيق قابلية الاستخدام وإمكانية الوصول.',
        why_en: 'This 3-step chain ("Who → Where → Clarity") is a classic Ministry written question.',
        why_ar: 'هذا التسلسل (من ← أين ← الوضوح) من أشهر الأسئلة المقالية في الوزارة.',
      },
    ],
  },
  {
    id: '4-3',
    badge: '4-3',
    gradient: 'from-emerald-600 to-teal-700',
    accentText: 'text-emerald-700',
    title_en: 'Analytics & Website Evaluation',
    title_ar: 'التحليل وتقييم المواقع',
    anchor_en: 'EVIDENCE — Quantitative ("What/Where") + Qualitative ("Why")',
    anchor_ar: 'الدليل — البيانات الكمية («ماذا/أين») + البيانات النوعية («لماذا»)',
    time_en: '12 min',
    time_ar: '12 دقيقة',
    sequenceSteps_en: [
      'Quantitative Metrics (PV, Bounce Rate, CVR)',
      'Tool-Definition & Page-Goal Caution',
      'Qualitative Methods (Usability Testing & Interviews)',
      'Heuristic Evaluation (3 UI Perspectives)',
    ],
    sequenceSteps_ar: [
      'المؤشرات الكمية (PV، معدل الارتداد، CVR)',
      'الحذر في تعريف الأداة وهدف الصفحة',
      'الطرق النوعية (اختبار قابلية الاستخدام والمقابلات)',
      'التقييم الإرشادي (قواعد واجهة المستخدم الثلاث)',
    ],
    splitComparisons: [
      {
        title_en: 'Two Halves of Evaluation: Quantitative vs. Qualitative',
        title_ar: 'نصفي التقييم: البيانات الكمية مقابل البيانات النوعية',
        left: {
          badge_en: 'QUANTITATIVE',
          badge_ar: 'بيانات كمية',
          title_en: 'Numbers: "What" & "Where"',
          title_ar: 'الأرقام: «كم / أين تحدث المشكلة؟»',
          arrowLabel_en: 'Web Analytics Indicators',
          arrowLabel_ar: 'مؤشرات تحليلات الويب',
          bullets_en: [
            'Measured numerically by web analytics tools.',
            'Shows traffic volume, drop-off points, and goal completion.',
            '3 Core Ministry Indicators: PV, Bounce Rate, CVR.',
          ],
          bullets_ar: [
            'تُقاس رقمياً عبر أدوات تحليل الويب.',
            'تكشف حجم الزيارات، مواضع الخروج، ونسبة تحقق الأهداف.',
            'المؤشرات الثلاثة في المنهج: PV، معدل الارتداد، CVR.',
          ],
          examples_en: 'Reveals: "70% of visitors leave on Page 1" — but NOT why they left.',
          examples_ar: 'تكشف: «70% يغادرون بعد الصفحة الأولى» — لكنها لا تفسر السبب.',
          tone: 'emerald',
        },
        right: {
          badge_en: 'QUALITATIVE',
          badge_ar: 'بيانات نوعية',
          title_en: 'Human Feedback: "Why"',
          title_ar: 'الملاحظات: «لماذا يتصرف المستخدم هكذا؟»',
          arrowLabel_en: 'Users + UX Experts',
          arrowLabel_ar: 'مستخدمون حقيقيون + خبراء',
          bullets_en: [
            'Usability Testing: Observe real users completing real tasks.',
            'User Interviews / Surveys: Ask where they felt confused.',
            'Heuristic Evaluation: Experts check UI against 3 usability perspectives.',
          ],
          bullets_ar: [
            'اختبار قابلية الاستخدام: مراقبة مستخدمين حقيقيين أثناء تنفيذ مهام فعلية.',
            'المقابلات والاستبيانات: سؤال المستخدمين عن مواضع الحيرة.',
            'التقييم الإرشادي: فحص الخبراء للواجهة وفق قواعد إرشادية.',
          ],
          examples_en: 'Reveals: "Users left because the Register button was hidden below ads."',
          examples_ar: 'تكشف: «غادر الزوار لأن زر التسجيل كان مخفياً أسفل الإعلانات».',
          tone: 'indigo',
        },
      },
    ],
    tables: [
      {
        title_en: 'The 3 Web Analytics Indicators (Ministry Textbook p. 90)',
        title_ar: 'جدول مؤشرات تحليلات الويب الثلاثة (كتاب الوزارة ص 90)',
        headers_en: ['Indicator', 'Exact Meaning', 'What It Measures Practically'],
        headers_ar: ['المؤشر', 'المعنى الدقيق', 'ماذا يقيس عملياً؟'],
        rows: [
          {
            cells_en: ['PV (Page View)', 'Total number of times a page was viewed', 'Site exposure & how widely it is seen'],
            cells_ar: ['PV (مشاهدات الصفحة)', 'إجمالي عدد مرات عرض الصفحة', 'مدى انتشار الموقع وحجم تعرضه للزوار'],
          },
          {
            cells_en: ['Bounce Rate (معدل الارتداد)', 'Share of visits ending after viewing only 1st page', 'Whether content matched expectations & prompted continuation'],
            cells_ar: ['Bounce Rate (معدل الارتداد)', 'نسبة الزيارات التي غادرت بعد الصفحة الأولى فقط', 'هل طابق المحتوى التوقعات وحفّز للمتابعة؟'],
          },
          {
            cells_en: ['CVR (Conversion Rate)', 'Proportion of visits achieving a target action (buy/register)', 'Contribution to business results & profits'],
            cells_ar: ['CVR (معدل التحويل)', 'نسبة من حققوا الإجراء المستهدف (شراء/تسجيل)', 'مدى مساهمة الموقع في النتائج والأرباح'],
            highlight: true,
          },
        ],
      },
    ],
    gridTitle_en: 'Heuristic Evaluation: The 3 Official UI Perspectives',
    gridTitle_ar: 'التقييم الإرشادي (Heuristic Evaluation): منظورات واجهة المستخدم الثلاثة',
    gridItems: [
      {
        code: '1',
        title_en: 'Ease of Understanding',
        title_ar: 'سهولة الفهم والتنقل',
        desc_en: 'Can a first-time visitor immediately understand menus, labels, and where they are?',
        desc_ar: 'هل يفهم الزائر الجديد القوائم والعناوين ومكانه في الموقع فوراً؟',
        example_en: 'Clear top navigation labels instead of vague icons.',
        example_ar: 'عناوين قوائم واضحة بدلاً من أيقونات غامضة.',
        color: 'teal',
      },
      {
        code: '2',
        title_en: 'Visual Clarity & Consistency',
        title_ar: 'الوضوح البصري والاتساق',
        desc_en: 'Are fonts, colors, buttons, and layout consistent and readable across pages?',
        desc_ar: 'هل الخطوط والألوان والأزرار متناسقة وسهلة القراءة في كل الصفحات؟',
        example_en: 'Consistent button placement and strong contrast.',
        example_ar: 'توحيد أماكن الأزرار وتباين واضح للنصوص.',
        color: 'sky',
      },
      {
        code: '3',
        title_en: 'Error Prevention & Feedback',
        title_ar: 'منع الأخطاء ووضوح الاستجابة',
        desc_en: 'Does the UI prevent mistakes and show helpful messages when something goes wrong?',
        desc_ar: 'هل تمنع الواجهة الأخطاء وتعرض رسائل مفيدة عند حدوث خطأ؟',
        example_en: 'Clear red hint: "Please enter a valid email address."',
        example_ar: 'رسالة واضحة: «يرجى إدخال بريد إلكتروني صحيح».',
        color: 'indigo',
      },
    ],
    callout_en: {
      title: 'Bounce Rate Exam Caution (2 Rules)',
      body: '1) A high Bounce Rate is NOT always bad — on a "Contact Us" page, a visitor finds the phone number, calls, and leaves satisfied. 2) Always verify the analytics tool’s exact definition, as tools calculate metrics differently.',
      tone: 'amber',
    },
    callout_ar: {
      title: 'تنبيهان مهمان حول معدل الارتداد في الامتحان',
      body: '1) ارتفاع معدل الارتداد ليس سلبياً دائماً — في صفحة «اتصل بنا» يجد الزائر الرقم ويتصل ويغادر راضياً. 2) راجع دائماً تعريف أداة التحليل المستخدمة لأن طرق الحساب تختلف بين الأدوات.',
      tone: 'amber',
    },
    questions: [
      {
        id: 'rev-43-1',
        tag_en: 'Indicator Selection',
        tag_ar: 'اختيار المؤشر',
        q_en: 'Which web analytics indicator directly measures how much an e-commerce site contributes to business results and profits?',
        q_ar: 'أي مؤشر من تحليلات الويب يقيس مباشرةً مساهمة الموقع في النتائج والأرباح (إتمام الشراء أو التسجيل)؟',
        a_en: 'Conversion Rate (CVR — معدل التحويل).',
        a_ar: 'معدل التحويل (Conversion Rate — CVR).',
        why_en: 'PV measures views/exposure only; CVR measures completed target actions such as purchases or sign-ups.',
        why_ar: 'مؤشر PV يقيس مرات المشاهدة فقط، بينما CVR يقيس تحقق الهدف الفعلي كالشراء والتسجيل.',
      },
      {
        id: 'rev-43-2',
        tag_en: 'Combining Quant + Qual',
        tag_ar: 'دمج الكمي والنوعي',
        q_en: 'A school’s new site gets many visits, but most leave after page 1. Name 1 quantitative indicator that flags this, and 1 qualitative method to find the reason.',
        q_ar: 'موقع مدرسة يستقبل زيارات كثيرة لكن معظمها يغادر بعد الصفحة الأولى. اذكر مؤشراً كمياً يكشف ذلك وطريقة نوعية لمعرفة السبب.',
        a_en: 'Quantitative: High Bounce Rate. Qualitative: Usability Testing, user interviews, or Heuristic Evaluation.',
        a_ar: 'المؤشر الكمي: ارتفاع معدل الارتداد (Bounce Rate). الطريقة النوعية: اختبار قابلية الاستخدام أو المقابلات أو التقييم الإرشادي.',
        why_en: 'Quantitative data shows where the drop happens; qualitative methods uncover why.',
        why_ar: 'البيانات الكمية تحدد موضع الخلل، والنوعية تفسر سببه.',
      },
      {
        id: 'rev-43-3',
        tag_en: 'Method ID',
        tag_ar: 'تحديد الأسلوب',
        q_en: 'Why should designers avoid relying on personal opinion, and what method lets experts spot UI flaws quickly before heavy traffic?',
        q_ar: 'لماذا لا نعتمد على الآراء الشخصية للمصمم؟ وما الأسلوب الذي يفحص به الخبراء الواجهة مبكراً وفق قواعد معروفة؟',
        a_en: 'Designers already know the site and assume it is clear; Heuristic Evaluation lets experts inspect the UI against usability guidelines quickly.',
        a_ar: 'لأن المصمم يعرف الموقع مسبقاً وقد يظن أنه واضح؛ والتقييم الإرشادي (Heuristic Evaluation) يتيح للخبراء فحص الواجهة وفق قواعد سهولة الاستخدام بسرعة.',
        why_en: 'Heuristic Evaluation is fast and works even before gathering large user traffic.',
        why_ar: 'التقييم الإرشادي سريع ويفيد حتى قبل جمع زيارات كبيرة.',
      },
    ],
  },
  {
    id: '4-4',
    badge: '4-4',
    gradient: 'from-amber-600 to-orange-700',
    accentText: 'text-amber-700',
    title_en: 'Continuous Improvement',
    title_ar: 'التحسين المستمر',
    anchor_en: 'ITERATE — Websites never end at launch (PDCA · Design Thinking · A/B)',
    anchor_ar: 'التكرار — الموقع لا ينتهي عند الإطلاق (PDCA · التفكير التصميمي · A/B)',
    time_en: '10 min',
    time_ar: '10 دقائق',
    sequenceSteps_en: [
      'PDCA Cycle (4 Repeating Steps)',
      'Design Thinking (5 Non-Linear Modes)',
      'A/B Testing (2 Strict Rules)',
      'Choose the Right Tool for the Situation',
    ],
    sequenceSteps_ar: [
      'دورة PDCA (4 خطوات متكررة)',
      'التفكير التصميمي (5 مراحل غير خطية)',
      'اختبار A/B (شرطان صارمان)',
      'المقارنة واختيار الأداة المناسبة',
    ],
    splitComparisons: [
      {
        title_en: 'PDCA Cycle vs. A/B Testing: Framework vs. Experiment',
        title_ar: 'دورة PDCA مقابل اختبار A/B: الإطار العام مقابل التجربة',
        left: {
          badge_en: 'PDCA CYCLE',
          badge_ar: 'دورة PDCA',
          title_en: '4-Step Continuous Quality Loop',
          title_ar: 'حلقة إدارة التحسين المستمر (4 خطوات)',
          arrowLabel_en: 'Plan → Do → Check → Act ↻',
          arrowLabel_ar: 'خطط ← نفذ ← تحقق ← تصرف ↻',
          bullets_en: [
            'Plan: Define problem, goal, and improvement plan.',
            'Do: Implement the change on the site.',
            'Check: Measure actual metrics vs. the target goal.',
            'Act: Standardize if successful, or adjust and start a NEW cycle.',
          ],
          bullets_ar: [
            'Plan (خطط): تحديد المشكلة والهدف وخطة التحسين.',
            'Do (نفذ): تطبيق التعديل على الموقع.',
            'Check (تحقق): قياس النتائج الفعلية ومقارنتها بالهدف.',
            'Act (تصرف): اعتماد التحسين إذا نجح، أو التعديل لبدء دورة جديدة.',
          ],
          examples_en: 'Rule: PDCA NEVER finishes after one round—it repeats continuously.',
          examples_ar: 'قاعدة: دورة PDCA لا تنتهي بعد تنفيذ واحد بل تستمر في التكرار.',
          tone: 'amber',
        },
        right: {
          badge_en: 'A/B TESTING',
          badge_ar: 'اختبار A/B',
          title_en: 'Live Data Experiment (2 Rules)',
          title_ar: 'تجربة مقارنة بالبيانات الحقيقية (شرطان)',
          arrowLabel_en: 'Version A vs. Version B',
          arrowLabel_ar: 'النسخة A مقابل النسخة B',
          bullets_en: [
            'Splits real visitors between Version A (current) and Version B (modified).',
            'Rule 1: Change ONLY ONE element at a time (e.g., button color only).',
            'Rule 2: Collect sufficient data before declaring a winner.',
          ],
          bullets_ar: [
            'يوزع الزوار عشوائياً بين النسخة A (الحالية) والنسخة B (المعدلة).',
            'الشرط 1: تغيير عنصر واحد فقط في كل مرة (مثل لون الزر فقط).',
            'الشرط 2: الانتظار حتى جمع بيانات كافية قبل الحسم.',
          ],
          examples_en: 'Tip: A/B Testing often runs inside the Do & Check steps of PDCA!',
          examples_ar: 'معلومة: غالباً يُستخدم اختبار A/B داخل خطوتي Do و Check في دورة PDCA.',
          tone: 'teal',
        },
      },
    ],
    tables: [
      {
        title_en: 'Comparing the 3 Iterative Improvement Methods',
        title_ar: 'جدول المقارنة بين طرق التحسين التكراري الثلاث',
        headers_en: ['Method', 'Steps / Structure', 'Core Purpose', 'Key Exam Rule'],
        headers_ar: ['الأسلوب', 'المراحل / البنية', 'الغرض الأساسي', 'القاعدة الامتحانية'],
        rows: [
          {
            cells_en: ['PDCA Cycle', 'Plan → Do → Check → Act', 'Ongoing management of continuous improvement', 'Never finishes after 1 round; repeats'],
            cells_ar: ['دورة PDCA', 'خطط ← نفذ ← تحقق ← تصرف', 'إطار إدارة التحسين المستمر', 'لا تكتمل بعد مرة واحدة بل تتكرر'],
          },
          {
            cells_en: ['Design Thinking', 'Empathize → Define → Ideate → Prototype → Test', 'User-first problem discovery & creative solutions', 'Non-linear: Test insights loop back anytime'],
            cells_ar: ['التفكير التصميمي', 'تعاطف ← تعريف ← أفكار ← نموذج أولي ← اختبار', 'حل المشكلات من منظور المستخدم', 'غير خطي: يمكن العودة من الاختبار لأي مرحلة'],
            highlight: true,
          },
          {
            cells_en: ['A/B Testing', 'Compare Variant A vs. Variant B', 'Data-driven decision between 2 options', 'Change ONLY 1 element + wait for sufficient data'],
            cells_ar: ['اختبار A/B', 'مقارنة النسخة A و B', 'حسم الخيارات بالبيانات الفعلية', 'عنصر واحد فقط + بيانات كافية قبل القرار'],
          },
        ],
      },
    ],
    gridTitle_en: 'Design Thinking: The 5 Non-Linear Modes',
    gridTitle_ar: 'التفكير التصميمي: المراحل الخمس المرنة (غير الخطية)',
    gridItems: [
      {
        code: '1',
        title_en: 'Empathize (التعاطف)',
        title_ar: 'التعاطف (Empathize)',
        desc_en: 'Observe and listen to users deeply to understand their real struggles.',
        desc_ar: 'فهم المستخدم ومشاعره وتحدياته الحقيقية بالملاحظة والاستماع.',
        example_en: 'Watching students struggle to find homework links on mobile.',
        example_ar: 'ملاحظة صعوبة وصول الطلاب لروابط الواجبات على الهاتف.',
        color: 'sky',
      },
      {
        code: '2',
        title_en: 'Define (التعريف)',
        title_ar: 'التعريف (Define)',
        desc_en: 'Synthesize observations into a clear, user-centered problem statement.',
        desc_ar: 'صياغة المشكلة الحقيقية بدقة من منظور المستخدم.',
        example_en: '"Students miss assignments because links are buried 3 menus deep."',
        example_ar: '«يفوّت الطلاب الواجبات لأن الروابط مخفية داخل 3 قوائم فرعية».',
        color: 'indigo',
      },
      {
        code: '3',
        title_en: 'Ideate (توليد الأفكار)',
        title_ar: 'توليد الأفكار (Ideate)',
        desc_en: 'Brainstorm multiple creative solutions without judging too early.',
        desc_ar: 'طرح أفكار وحلول متنوعة ومبتكرة قبل التصفية.',
        example_en: 'Dashboard card, top alert bar, or sticky "Due Today" badge.',
        example_ar: 'بطاقة مهام بالرئيسية أو شريط تنبيه علوي.',
        color: 'teal',
      },
      {
        code: '4',
        title_en: 'Prototype (النماذج الأولية)',
        title_ar: 'النماذج الأولية (Prototype)',
        desc_en: 'Build a quick, low-cost draft to test the idea before expensive full coding.',
        desc_ar: 'بناء نسخة أولية سريعة ومنخفضة التكلفة لاختبار الفكرة مبكراً.',
        example_en: 'Clickable paper/wireframe mockup of the new homework card.',
        example_ar: 'نموذج هيكلي بسيط وسريع لبطاقة الواجبات الجديدة.',
        color: 'amber',
      },
      {
        code: '5',
        title_en: 'Test (الاختبار ↻)',
        title_ar: 'الاختبار (Test ↻)',
        desc_en: 'Test with real users; new insights can loop back to Empathize, Define, or Ideate.',
        desc_ar: 'اختبار النموذج مع المستخدمين؛ والنتائج قد تعيدنا لأي مرحلة سابقة.',
        example_en: 'Testing reveals users also want due-date sorting → loop back to Ideate.',
        example_ar: 'يكشف الاختبار حاجة لترتيب المواعيد ← العودة لتوليد الأفكار.',
        color: 'rose',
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
        why_en: 'These 3 True/False statements appear repeatedly in the Ministry Weekly Assessments.',
        why_ar: 'هذه العبارات الثلاث تتكرر بكثرة في التقييمات الأسبوعية للوزارة.',
      },
      {
        id: 'rev-44-2',
        tag_en: 'Experiment Flaw',
        tag_ar: 'خطأ منهجي',
        q_en: 'A designer changed button color, headline, and image in Variant B and stopped after 10 visitors. State 2 scientific errors.',
        q_ar: 'غيّر مصمم لون الزر والعنوان والصورة معاً في النسخة B وأوقف الاختبار بعد 10 زوار. ما الخطآن؟',
        a_en: '(1) Changed multiple elements at once (impossible to tell which caused the effect); (2) Decided prematurely without sufficient sample data.',
        a_ar: '(1) تغيير أكثر من عنصر يمنع معرفة السبب الحقيقي؛ (2) التسرع قبل جمع بيانات كافية.',
        why_en: 'Always isolate ONE variable and wait for statistical sample sufficiency.',
        why_ar: 'يجب عزل متغير واحد فقط والانتظار حتى تتوفر عينة بيانات كافية.',
      },
      {
        id: 'rev-44-3',
        tag_en: 'Applied PDCA + A/B',
        tag_ar: 'ربط 4-3 و 4-4',
        q_en: 'An online shop’s "Buy" button is rarely clicked. How do you improve it using PDCA and A/B testing?',
        q_ar: 'زر «الشراء» في متجر إلكتروني نادر النقر. كيف تحسّنه باستخدام PDCA واختبار A/B؟',
        a_en: 'Plan: lift Buy clicks/CVR → Do: run A/B test changing ONLY button color/contrast → Check: measure click rate & CVR after sufficient data → Act: adopt winner and iterate.',
        a_ar: 'Plan: رفع النقر/CVR ← Do: اختبار A/B بتغيير لون الزر فقط ← Check: قياس النقر و CVR بعد بيانات كافية ← Act: اعتماد الأفضل وتكرار الدورة.',
        why_en: 'This links Lesson 4-3 (CVR metric) directly with Lesson 4-4 (PDCA + A/B Testing).',
        why_ar: 'يربط هذا السؤال الدرس 4-3 (مؤشر CVR) مباشرة بالدرس 4-4 (PDCA واختبار A/B).',
      },
    ],
  },
];

export const CH4_EXAM_TRAPS = [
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

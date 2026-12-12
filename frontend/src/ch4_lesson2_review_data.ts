// ============================================================
// Chapter 4 · Lesson 2 — Visual Review Notes, Analogies & Exam Capsules
// الدرس 4-2: تصميم المعلومات وتجربة المستخدم للمواقع الإلكترونية
// Sources: Ministry Textbook EN pp. 81–87 & Ministry Assessments AR pp. 68–74
// ============================================================

import type { Ch4ReviewFlashcard } from './ch4_review_types';

export const CHAPTER4_L2_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[] = [
  {
    id: 'c4-l2-fc-01',
    cardNumber: 1,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'تحديد الجمهور',
    category_en: 'Target User',
    title_ar: 'شخصية المستخدم (Persona): البداية الحقيقية للتصميم',
    title_en: 'Persona: Concrete Target User Before Designing',
    summary_ar:
      'شخصية المستخدم (Persona) هي تمثيل لنوع أو نمط من المستخدمين المستهدفين كشخص محدد وملموس يستند قدر الإمكان إلى بحث أو بيانات عن أهدافهم واحتياجاتهم وسلوكهم وسياقهم.',
    summary_en:
      'A Persona is a typical user image of who will use the website, set up as a concrete person based on research/data about their age, occupation, purpose, and challenges.',
    blocks: [
      {
        tag_ar: 'مكونات الشخصية',
        tag_en: 'Persona Elements',
        title_ar: '1. ماذا نحدد في الـ Persona؟',
        title_en: '1. What Goes Into a Persona?',
        text_ar:
          '• العمر والمهنة (Age & Occupation)\n• الغرض من استخدام الموقع (Purpose)\n• السياق والتحديات والصعوبات (Context & Challenges)',
        text_en:
          '• Age & Occupation\n• Purpose for using the website\n• Context, challenges, and difficulties faced',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'مثال كتاب الوزارة',
        tag_en: 'Curriculum Example',
        title_ar: '2. مثال موظف الثلاثينيات',
        title_en: '2. Commuter Office Worker',
        text_ar:
          'شخص في الثلاثينيات من عمره، موظف مكتب، يريد مقارنة المنتجات على هاتفه الذكي أثناء المواصلات، ويريد الحصول على المعلومات في وقت قصير.',
        text_en:
          'A person in their 30s, an office worker, who wants to compare products on a smartphone during their commute and get info in a short time.',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'الفائدة للفريق',
        tag_en: 'Team Benefit',
        title_ar: '3. منع الانحراف والافتراضات',
        title_en: '3. Prevents Design Drift',
        text_ar:
          'تساعد فريق العمل على مناقشة احتياجات نمط محدد بدقة ("ماذا يحتاج هذا المستخدم؟") بدلاً من الاعتماد على الافتراضات الشخصية أو ذوق المصمم.',
        text_en:
          'Helps the team discuss a concrete user’s needs instead of relying on personal guesses or drifting toward creator preferences.',
        colorVariant: 'violet',
      },
    ],
    analogy_ar:
      'قبل أن تشتري هدية، تسأل: لمن الهدية؟ ما عمره؟ وماذا يحب؟ الـ Persona هي نفس الفكرة: ترسم صورة حقيقية للزائر حتى تصمم الموقع على مقاسه لا على مزاجك.',
    analogy_en:
      'Before buying a gift, you picture the exact person—their age, hobbies, and needs. A Persona does the same for a website so you build for the visitor, not yourself.',
    memoryHook_ar: 'مكونات الـ Persona الـ 4 (عـ - مـ - غـ - تـ): عمر + مهنة + غرض + تحديات (وليس سرعة الخادم!).',
    memoryHook_en: 'Persona = A-O-P-C (Age, Occupation, Purpose, Challenges — NEVER server speed!).',
    ifAsked_ar: 'إذا سألك: لماذا نعد Persona قبل التصميم؟ ← لتحديد احتياجات المستخدم بدقة ومنع انحراف التصميم للافتراضات الشخصية.',
    ifAsked_en: 'If asked: Why create a Persona? → To clarify what the user needs and keep design decisions from drifting.',
    examTraps_ar: [
      'فخ امتحاني شهير (تقييمات ص 70 وكتاب الوزارة ص 85): "أداء خادم الموقع وسرعة استجابته التقنية" لا يُعد من معلومات شخصية المستخدم (Persona)!',
    ],
    examTraps_en: [
      'Exam Trap (Textbook p. 85): "Performance of the website’s server" is NOT part of setting up a Persona!',
    ],
    goldenRule_ar: 'القاعدة الذهبية: شخصية المستخدم (Persona) تصف الإنسان واحتياجاته (عمر، مهنة، غرض، تحديات) — وليس أداء الخادم.',
    goldenRule_en: 'Golden Rule: A Persona describes the human user (age, occupation, purpose, challenges)—never server specs.',
    checkQuestion_ar: 'سؤال سريع: أي من التالي لا ينتمي لمعلومات Persona: أ) عمر المستخدم ومهنته، ب) أداء خادم الموقع، ج) التحديات التي يواجهها؟',
    checkQuestion_en: 'Quick Check: Which does NOT belong in a Persona: A) Age & job, B) Server performance, C) User challenges?',
    checkAnswer_ar: 'الإجابة: (ب) أداء خادم الموقع؛ لأنه خاص بالبنية التقنية وليس بوصف المستخدم المستهدف.',
    checkAnswer_en: 'Answer: (B) Server performance; that is a technical metric, not user profile data.',
  },
  {
    id: 'c4-l2-fc-02',
    cardNumber: 2,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'تخطيط الهيكل',
    category_en: 'Layout Blueprint',
    title_ar: 'المخطط الهيكلي (Wireframe): الهيكل قبل الألوان والزخارف',
    title_en: 'Wireframe: Structure & Priority Before Colors or Fonts',
    summary_ar:
      'المخطط الهيكلي (Wireframe) هو مسودة أو مخطط أولي لتخطيط صفحة الويب، يخلو من الألوان والخطوط الزخرفية، ويُنشأ لتحديد أماكن المعلومات وأولويتها.',
    summary_en:
      'A Wireframe is a rough layout blueprint of a web page without color or decoration, created to decide information placement and priority first.',
    blocks: [
      {
        tag_ar: 'ما يحتويه',
        tag_en: 'What It Shows',
        title_ar: 'أماكن العناصر وأولويتها فقط',
        title_en: 'Placement & Priority Only',
        text_ar:
          'يوضح أين يوضع الرأس (Header)، قائمة التنقل (Navigation)، المحتوى الرئيسي (Main Content)، الشريط الجانبي (Sidebar)، والتذييل (Footer) بتفاصيل بصرية قليلة.',
        text_en:
          'Shows where Header, Navigation, Main Content, Sidebar, and Footer go using minimal visual detail.',
        colorVariant: 'slate',
      },
      {
        tag_ar: 'سؤال امتحاني متكرر',
        tag_en: 'Key Exam Question',
        title_ar: 'لماذا نؤجل الألوان والخطوط؟',
        title_en: 'Why Delay Colors & Fonts?',
        text_ar:
          'لأنه إذا اختيرت الألوان والزخارف أولاً، تنحرف النقاشات نحو التفضيلات الشخصية في المظهر! تأجيلها يسهل اتفاق أصحاب المصلحة والفريق على بنية المعلومات أولاً.',
        text_en:
          'If colors/fonts are picked first, discussions drift toward personal visual preferences. Fixing structure first helps stakeholders reach agreement.',
        colorVariant: 'amber',
      },
    ],
    visualImage: {
      src: '/images/ch4/ch4_l2_persona_wireframe.svg',
      caption_ar: 'تسلسل التصميم: شخصية المستخدم ← المخطط الهيكلي (بدون ألوان) ← التصميم النهائي',
      caption_en: 'Workflow: Persona → Grayscale Wireframe → Final CRAP & UCD Design',
    },
    analogy_ar:
      'المخطط الهيكلي مثل الرسم الهندسي للشقة بالقلم الرصاص: تتفق مع المهندس أين المطبخ وأين الغرف أولاً، قبل أن تتجادلوا هل لون الحائط أزرق أم أخضر!',
    analogy_en:
      'A Wireframe is an architect’s pencil floor plan: you agree where the kitchen and bedrooms go BEFORE arguing over wall paint colors!',
    memoryHook_ar: 'Wireframe = رسم هندسي أبيض وأسود ← اتفاق الفريق على "أين" قبل "ما اللون".',
    memoryHook_en: 'Wireframe = Grayscale floor plan → Agree on WHERE before WHAT COLOR.',
    ifAsked_ar: 'إذا سألك: لماذا يتم إعداد Wireframe قبل اختيار الألوان؟ ← لمنع انحراف النقاش نحو الأذواق الشخصية للمظهر، وتسهيل اتفاق أصحاب المصلحة على ترتيب المعلومات.',
    ifAsked_en: 'If asked: Why build a Wireframe before choosing colors? → To prevent personal-taste debates and help stakeholders agree on information placement.',
    examTraps_ar: [
      'خطأ شائع: "المخطط الهيكلي هو التصميم النهائي المدمج بالألوان والصور عالية الدقة" ← خطأ! هو مخطط أولي بدون ألوان أو زخارف.',
    ],
    examTraps_en: [
      'Trap: "A wireframe is the final design with full colors and decorations" is FALSE—it intentionally omits colors and decoration.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: المخطط الهيكلي يحدد "أين توضع المعلومات وما أولويتها" بمعزل عن التصميم البصري لتسهيل الاتفاق.',
    goldenRule_en: 'Golden Rule: Wireframes fix information placement and priority separately from visual styling so stakeholders agree.',
    checkQuestion_ar: 'سؤال سريع: ما المشكلة التي تحدث إذا بدأ الفريق باختيار الألوان والخطوط قبل رسم الـ Wireframe؟',
    checkQuestion_en: 'Quick Check: What happens if a team picks colors and fonts before making a wireframe?',
    checkAnswer_ar: 'تنحرف المناقشات نحو التفضيلات الشخصية في المظهر، ويصعب الاتفاق على بنية ومواضع المعلومات.',
    checkAnswer_en: 'Discussions drift toward personal preferences in appearance, making it harder to agree on structure and priority.',
  },
  {
    id: 'c4-l2-fc-03',
    cardNumber: 3,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'مبادئ التصميم الأربعة',
    category_en: 'CRAP Overview',
    title_ar: 'مبادئ التصميم الأربعة (CRAP Principles) — الخريطة الكاملة',
    title_en: 'The Four Principles of Design (CRAP): Master Overview',
    summary_ar:
      'لكي تكون صفحة الويب واضحة وسهلة الفهم من أول نظرة، يطبق المصممون أربعة مبادئ تُختصر بالأحرف الإنجليزية CRAP: التباين، التكرار، المحاذاة، والتقارب.',
    summary_en:
      'To make a web page easy to view and understand at a glance, designers follow four principles known by the initials CRAP: Contrast, Repetition, Alignment, and Proximity.',
    blocks: [
      {
        tag_ar: 'C · التباين',
        tag_en: 'C · Contrast',
        title_ar: 'إبراز الأهم',
        title_en: 'Highlight Priority',
        text_ar: 'توضيح أولوية المعلومات وإبراز أهم العناصر فوراً.',
        text_en: 'Make priority clear and immediately highlight key elements.',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'R · التكرار',
        tag_en: 'R · Repetition',
        title_ar: 'توحيد الهوية',
        title_en: 'Create Consistency',
        text_ar: 'تكرار خصائص بصرية موحدة ليتنقل المستخدم دون تشتت.',
        text_en: 'Repeat visual traits for consistency so users never get lost.',
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'A · المحاذاة',
        tag_en: 'A · Alignment',
        title_ar: 'نظام على خط واحد',
        title_en: 'Order via Baseline',
        text_ar: 'محاذاة العناصر لخط أساس مشترك لمنح الشاشة نظاماً.',
        text_en: 'Align elements to a common baseline for visual order.',
        colorVariant: 'violet',
      },
      {
        tag_ar: 'P · التقارب',
        tag_en: 'P · Proximity',
        title_ar: 'تجميع المرتبط',
        title_en: 'Group Related Items',
        text_ar: 'وضع العناصر المرتبطة قريبة من بعضها لتُدرك كمجموعة واحدة.',
        text_en: 'Place related items close together so they read as one group.',
        colorVariant: 'emerald',
      },
    ],
    multiComparison: {
      title_ar: 'جدول مبادئ التصميم الأربعة CRAP (كتاب الوزارة ص 83)',
      title_en: 'CRAP Design Principles Table (Textbook p. 83)',
      headers_ar: ['المبدأ', 'الهدف (الوصف)', 'أمثلة وتقنيات تطبيقية'],
      headers_en: ['Principle', 'Purpose', 'Specific Techniques & Examples'],
      rows: [
        {
          cells_ar: ['التباين (Contrast)', 'توضيح الأولوية وإبراز الأهم فوراً', 'جعل العناوين كبيرة وعريضة؛ ألوان مميزة لأزرار مهمة كـ "الشراء"'],
          cells_en: ['Contrast', 'Clarify priority & highlight key items', 'Large bold headings; accent colors for key buttons (e.g., Purchase)'],
        },
        {
          cells_ar: ['التكرار (Repetition)', 'تحقيق الاتساق ومنع تشتت المستخدم', 'توحيد لون وحجم وخط العناوين بكل صفحة؛ مطابقة أيقونات النقاط'],
          cells_en: ['Repetition', 'Build consistency so users don’t get lost', 'Standardize heading color/size/font across pages; match bullet icons'],
        },
        {
          cells_ar: ['المحاذاة (Alignment)', 'منح الشاشة نظاماً عبر خط أساس مشترك', 'محاذاة حواف النص والصور بدقة؛ اتباع اتجاه اللغة (RTL للعربية)'],
          cells_en: ['Alignment', 'Give order via a common baseline', 'Align edges precisely; consistent center/left/RTL rule per language'],
        },
        {
          cells_ar: ['التقارب (Proximity)', 'إدراك العناصر المرتبطة كمجموعة واحدة', 'تجميع صورة المنتج واسمه وسعره معاً وترك هوامش مناسبة بين المجموعات'],
          cells_en: ['Proximity', 'Perceive related items as a single group', 'Group product photo, name, and price together; leave margins between groups'],
        },
      ],
    },
    visualImage: {
      src: '/images/ch4/ch4_l2_crap_principles.svg',
      caption_ar: 'مقارنة بصرية بين التصميم السيئ والجيد لمبادئ CRAP الأربعة',
      caption_en: 'Visual Bad vs. Good comparison of all 4 CRAP principles',
    },
    analogy_ar:
      'تخيل قائمة طعام في مطعم: التباين يجعل اسم الطبق الرئيسي كبيراً، التكرار يجعل كل عناوين الأقسام بنفس اللون، المحاذاة ترتب الأسعار في عمود واحد مستقيم، والتقارب يضع كل وصف وسعر تحت طبقه مباشرة!',
    analogy_en:
      'Think of a restaurant menu: Contrast makes main dishes bold, Repetition keeps section headers identical, Alignment lines up prices in one straight column, and Proximity keeps each price right next to its dish!',
    memoryHook_ar: 'CRAP: C=تباين (يبرز) | R=تكرار (يوحّد) | A=محاذاة (يرتّب) | P=تقارب (يجمّع).',
    memoryHook_en: 'CRAP: Contrast (Highlight) | Repetition (Unify) | Alignment (Order) | Proximity (Group).',
    ifAsked_ar: 'إذا سألك: ما الحروف المختصرة لمبادئ التصميم الأربعة؟ ← CRAP (Contrast, Repetition, Alignment, Proximity).',
    ifAsked_en: 'If asked: What initials represent the 4 design principles? → CRAP (Contrast, Repetition, Alignment, Proximity).',
    goldenRule_ar: 'القاعدة الذهبية: اسأل عن كل تعديل: هل يبرز (تباين)؟ أم يوحّد (تكرار)؟ أم يرتّب على خط (محاذاة)؟ أم يجمّع المرتبط (تقارب)؟',
    goldenRule_en: 'Golden Rule: For every design choice, ask: Does it highlight (Contrast), unify (Repetition), order (Alignment), or group (Proximity)?',
    checkQuestion_ar: 'سؤال سريع: أي مبدأ من مبادئ CRAP يعني «تجميع صور المنتجات وأسمائها وأسعارها قريبة من بعضها»؟',
    checkQuestion_en: 'Quick Check: Which CRAP principle groups product photos, names, and prices close together?',
    checkAnswer_ar: 'مبدأ التقارب (Proximity).',
    checkAnswer_en: 'Proximity.',
  },
  {
    id: 'c4-l2-fc-04',
    cardNumber: 4,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'تفصيل مبدأ التباين',
    category_en: 'CRAP: Contrast',
    title_ar: 'مبدأ التباين (Contrast): إبراز الأولويات وتسهيل القراءة',
    title_en: 'Contrast: Highlighting Important Elements Clearly',
    summary_ar:
      'التباين يجعل أولوية المعلومات واضحة من اللحظة الأولى عبر التفريق البصري بين العناوين والنصوص والأزرار المهمة، مع مراعاة سهولة القراءة وعدم الاعتماد على اللون وحده.',
    summary_en:
      'Contrast clarifies information priority immediately by differentiating headings, body text, and key action buttons—without relying on color alone.',
    blocks: [
      {
        tag_ar: 'كيف نطبقه؟',
        tag_en: 'Techniques',
        title_ar: 'الحجم والوزن واللون المميز',
        title_en: 'Size, Weight & Accent Color',
        text_ar:
          '• جعل العناوين كبيرة وعريضة (Bold) لتمييزها عن النص العادي.\n• استخدام ألوان مميزة لأزرار الإجراء المهمة (مثل زر «الشراء» أو «التسجيل»).',
        text_en:
          '• Make headings large and bold to stand out from body text.\n• Use accent colors for primary action buttons (e.g., Purchase).',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'مراعاة الوصول',
        tag_en: 'Accessibility Note',
        title_ar: 'لا تعتمد على اللون وحده!',
        title_en: 'Don’t Rely on Color Alone',
        text_ar:
          'لضمان سهولة القراءة لضعاف البصر ومصابي عمى الألوان، اجمع بين تباين الحجم/السمك/الرمز وتباين اللون الواضح بين النص والخلفية.',
        text_en:
          'For readability and users with low vision or color blindness, combine size/weight/icon cues with strong text-to-background contrast.',
        colorVariant: 'emerald',
      },
    ],
    analogy_ar:
      'التباين مثل قلم التظليل الأصفر في كتاب المراجعة: عينك تقفز تلقائياً للعنوان الكبير وزر الإجراء المهم بدلاً من الضياع في بحر من السطور المتشابهة.',
    analogy_en:
      'Contrast is like a yellow highlighter in your study notes: your eyes jump straight to the headline and main button instead of getting lost in identical lines.',
    memoryHook_ar: 'التباين = كبير وعريض + لون مميز للمهم (يُبرز الأولوية فوراً).',
    memoryHook_en: 'Contrast = Big & Bold + Accent CTA (shows priority at a glance).',
    ifAsked_ar: 'إذا سألك: ما الغرض من تطبيق مبدأ التباين؟ ← جعل العناوين واضحة وإبراز العناصر المهمة فوراً وتوضيح أولوية المعلومات.',
    ifAsked_en: 'If asked: What is the purpose of Contrast? → Make priority clear and immediately highlight the most important elements.',
    goldenRule_ar: 'القاعدة الذهبية: التباين لا يعني "ألواناً كثيرة عشوائية"، بل فرقاً واضحاً ومدروساً بين المهم والأقل أهمية.',
    goldenRule_en: 'Golden Rule: Contrast means purposeful visual difference between primary and secondary elements—not random colors.',
    checkQuestion_ar: 'سؤال سريع: عند جعل زر "اشترِ الآن" بلون بارز والعنوان بخط كبير عريض، أي مبدأ تطبّق؟',
    checkQuestion_en: 'Quick Check: Making a "Buy Now" button an accent color and headings large/bold applies which principle?',
    checkAnswer_ar: 'مبدأ التباين (Contrast).',
    checkAnswer_en: 'Contrast.',
  },
  {
    id: 'c4-l2-fc-05',
    cardNumber: 5,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'تفصيل التكرار والمحاذاة',
    category_en: 'CRAP: Repetition & Alignment',
    title_ar: 'التكرار (Repetition) والمحاذاة (Alignment — وقاعدة العربية RTL)',
    title_en: 'Repetition (Consistency) & Alignment (with Arabic RTL Rule)',
    summary_ar:
      'التكرار يمنح الموقع اتساقاً عبر كل الصفحات، والمحاذاة ترتب العناصر على خط أساس مشترك وفق شبكة التصميم واتجاه اللغة.',
    summary_en:
      'Repetition unifies styles across pages so users don’t get lost, while Alignment snaps elements to a common baseline matching the language direction.',
    blocks: [
      {
        tag_ar: 'R · التكرار',
        tag_en: 'R · Repetition',
        title_ar: 'توحيد العناوين والأيقونات',
        title_en: 'Unified Headings & Icons',
        text_ar:
          'توحيد لون وحجم ونوع الخط للعناوين في جميع الصفحات، ومطابقة تصميم أيقونات النقاط حتى يتنقل الزائر بسلاسة دون حيرة.',
        text_en:
          'Standardize heading color, size, and font across pages and match bullet icon styles so users navigate smoothly without getting lost.',
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'A · المحاذاة',
        tag_en: 'A · Alignment',
        title_ar: 'خط أساس مشترك + قاعدة العربية RTL',
        title_en: 'Common Baseline + Arabic RTL Rule',
        text_ar:
          'محاذاة حواف النص والصور بدقة. وفي واجهات اللغة العربية (Assessments ص 70 و74): يجب محاذاة النص الأساسي والعناصر من اليمين إلى اليسار (RTL) وفق شبكة تصميم متسقة.',
        text_en:
          'Align edges of text and images precisely to a common baseline. For Arabic interfaces, primary text and elements align Right-to-Left (RTL) consistently.',
        colorVariant: 'violet',
      },
    ],
    analogy_ar:
      'التكرار مثل زي المدرسة الموحد (تعرف فوراً أنك في نفس المدرسة في كل فصل)، والمحاذاة مثل طابور الصباح المستقيم (كل طالب على نفس الخط!).',
    analogy_en:
      'Repetition is like a school uniform (every page feels part of one site); Alignment is like a straight morning line (every item snaps to one clean edge).',
    memoryHook_ar: 'التكرار = نفس الخط واللون بكل صفحة | المحاذاة بالعربية = من اليمين لليسار (RTL) على خط واحد.',
    memoryHook_en: 'Repetition = Same style across pages | Alignment = Straight baseline (RTL for Arabic, LTR for English).',
    ifAsked_ar: 'إذا سألك: ما القاعدة الأساسية لمبدأ المحاذاة في واجهات اللغة العربية؟ ← محاذاة العناصر والنص الأساسي من اليمين إلى اليسار وفق شبكة تصميم متسقة.',
    ifAsked_en: 'If asked: How does Alignment apply to Arabic interfaces? → Align primary text and elements Right-to-Left (RTL) along a consistent grid.',
    examTraps_ar: [
      'تنبيه: "جعل العناوين متغيرة الألوان عشوائياً في كل صفحة" يناقض مبدأ التكرار (Repetition)!',
      'تنبيه: "محاذاة النص العربي من اليسار إلى اليمين حصراً" خطأ! العربي يُحاذى من اليمين إلى اليسار.',
    ],
    examTraps_en: [
      'Trap: Using random heading colors on each page breaks Repetition. Forcing Arabic text LTR breaks Alignment.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: التكرار يصنع الاتساق بين الصفحات، والمحاذاة تصنع النظام على خط أساس واحد حسب اتجاه اللغة.',
    goldenRule_en: 'Golden Rule: Repetition builds cross-page consistency; Alignment creates order along a language-appropriate baseline.',
    checkQuestion_ar: 'سؤال سريع: عند الانتقال بين صفحات موقع، لاحظت أن كل صفحة تستخدم لوناً وحجماً موحداً للعناوين الرئيسية؛ أي مبدأ هذا؟',
    checkQuestion_en: 'Quick Check: Seeing the same heading color and font size on every page of a site demonstrates which principle?',
    checkAnswer_ar: 'مبدأ التكرار (Repetition).',
    checkAnswer_en: 'Repetition.',
  },
  {
    id: 'c4-l2-fc-06',
    cardNumber: 6,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'تفصيل مبدأ التقارب',
    category_en: 'CRAP: Proximity',
    title_ar: 'مبدأ التقارب (Proximity): تجميع المرتبط وترك مسافات هادفة',
    title_en: 'Proximity: Grouping Related Items & Purposeful Margins',
    summary_ar:
      'ينص مبدأ التقارب على وضع المعلومات المرتبطة ببعضها متقاربة مكانياً وترك فراغات (هوامش) مناسبة بين المجموعات المختلفة ليدركها المستخدم كمجموعات واضحة من أول نظرة.',
    summary_en:
      'Proximity places related items close together with purposeful spacing (margins) between separate groups so users perceive each cluster as one unit at a glance.',
    blocks: [
      {
        tag_ar: 'القاعدة العملية',
        tag_en: 'How It Works',
        title_ar: 'قرّب المرتبط + باعد المختلف',
        title_en: 'Close Inside · Space Between',
        text_ar:
          'في متجر إلكتروني: نضع صورة المنتج + اسمه + سعره متقاربة في بطاقة واحدة، ونترك مسافة واضحة بين بطاقة هذا المنتج والمنتج التالي.',
        text_en:
          'In an online shop: keep product image + title + price close together inside one card, and leave clear margins between different product cards.',
        colorVariant: 'emerald',
      },
    ],
    analogy_ar:
      'في السوبرماركت تجد الأجبان بجانب بعضها في قسم، والمنظفات في قسم بعيد؛ لو اختلط كل شيء بمسافات متساوية لما فهمت أين تبدأ المجموعة وأين تنتهي!',
    analogy_en:
      'In a supermarket, dairy items sit together in one aisle and cleaning supplies in another. Equal spacing everywhere makes it impossible to tell what belongs together.',
    memoryHook_ar: 'التقارب (Proximity) = صورة + اسم + سعر لازقين في بعض، ومسافة بينهم وبين المنتج اللي جنبه.',
    memoryHook_en: 'Proximity = Product photo + name + price grouped tight, with breathing room between cards.',
    ifAsked_ar: 'إذا سألك: كيف يساعد التقارب (Proximity) المستخدم من أول نظرة؟ ← يجمع العناصر المرتبطة معاً ويفصلها بهوامش فيدركها المستخدم كمجموعة واحدة فوراً.',
    ifAsked_en: 'If asked: How does Proximity help at a glance? → It groups related info with clear margins so users perceive it as a single unit immediately.',
    goldenRule_ar: 'القاعدة الذهبية: القرب المكاني يخبر الدماغ أن هذه العناصر تنتمي لبعضها البعض.',
    goldenRule_en: 'Golden Rule: Visual closeness signals to the brain that items belong together.',
    checkQuestion_ar: 'سؤال سريع: إذا ظهر سعر المنتج قريباً جداً من صورة المنتج التالي وبعيداً عن اسمه، أي مبدأ تم كسره؟',
    checkQuestion_en: 'Quick Check: If a price sits closer to the next product’s photo than its own title, which principle is broken?',
    checkAnswer_ar: 'مبدأ التقارب (Proximity).',
    checkAnswer_en: 'Proximity.',
  },
  {
    id: 'c4-l2-fc-07',
    cardNumber: 7,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'فلسفة التصميم',
    category_en: 'UCD Approach',
    title_ar: 'التصميم المتمحور حول المستخدم (UCD): من الداخل إلى الخارج',
    title_en: 'User-Centered Design (UCD): Designing Around the User',
    summary_ar:
      'التصميم المتمحور حول المستخدم (UCD) هو نهج يصمم المواقع والخدمات من منظور المستخدم واحتياجاته وسياق استخدامه، لا من منظور راحة المصمم أو المطور.',
    summary_en:
      'User-Centered Design (UCD) designs websites from the user’s perspective—starting from what the user needs and the situation they use it in—rather than creator convenience.',
    blocks: [
      {
        tag_ar: 'نقطة البداية',
        tag_en: 'Starting Point',
        title_ar: '1. ماذا يحتاج المستخدم؟ وفي أي موقف؟',
        title_en: '1. User Needs & Context',
        text_ar:
          'إعداد الـ Persona هو تطبيق عملي مباشر لـ UCD؛ لأنه يبقي كل قرار تصميمي متوافقاً مع وجهة نظر المستخدم الحقيقي.',
        text_en:
          'Creating a Persona is a concrete way to practice UCD—keeping every design decision aligned with the real user’s perspective.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'التسلسل الذهبي',
        tag_en: 'Design Sequence',
        title_ar: '2. الترتيب المعتمد في الدرس',
        title_en: '2. Persona → Wireframe → CRAP → UCD',
        text_ar:
          'الخطوات المتكاملة: ① تحديد Persona (من؟) ← ② رسم Wireframe (أين؟) ← ③ تطبيق مبادئ CRAP (الوضوح) ← ④ المراجعة والتقييم المستمر من منظور UCD.',
        text_en:
          'Integrated steps: ① Persona (who) → ② Wireframe (where) → ③ CRAP (clarity) → ④ Continuous evaluation & alignment with UCD.',
        colorVariant: 'emerald',
      },
    ],
    comparison: {
      header1_ar: 'التصميم المتمحور حول المستخدم (UCD)',
      header1_en: 'User-Centered Design (UCD)',
      header2_ar: 'التصميم حسب ذوق المصمم/المطور',
      header2_en: 'Creator-Centered Design',
      rows: [
        {
          aspect_ar: 'نقطة الانطلاق',
          aspect_en: 'Starting Point',
          col1_ar: 'احتياجات المستخدم وسياق استخدامه الفعلي',
          col1_en: 'What the user needs & in what situation',
          col2_ar: 'ذوق المصمم الشخصي أو ما يسهل على المطور',
          col2_en: 'Creator’s personal taste or convenience',
        },
        {
          aspect_ar: 'النتيجة',
          aspect_en: 'Outcome',
          col1_ar: 'تحسين قابلية الاستخدام وإمكانية الوصول للجميع',
          col1_en: 'Higher usability & accessibility for diverse users',
          col2_ar: 'موقع قد يربك الزوار رغم إعجاب منشئه به',
          col2_en: 'May confuse real visitors despite pleasing the maker',
        },
      ],
    },
    analogy_ar:
      'مثل تصميم حذاء مريح للمشي: تصممه حسب شكل قدم المشتري واحتياجه، وليس حسب الشكل الذي يعجب صانع الأحذية فقط ولو كان مؤلماً!',
    analogy_en:
      'Like designing a walking shoe: you shape it around the walker’s foot and comfort, not just what looks cool to the shoemaker.',
    memoryHook_ar: 'UCD = المستخدم أولاً (User First): Persona (من) ← Wireframe (أين) ← CRAP (كيف يظهر بوضوح).',
    memoryHook_en: 'UCD = User First: Persona (Who) → Wireframe (Where) → CRAP (Clear).',
    ifAsked_ar: 'إذا سألك: ما المقصود بـ UCD؟ ← نهج تصميم يضع فهم المستخدمين واحتياجاتهم وسياق استخدامهم أساساً لقرارات التصميم بدلاً من راحة المنشئ.',
    ifAsked_en: 'If asked: Define UCD → Designing websites from the user’s needs and context rather than the creator’s convenience.',
    goldenRule_ar: 'القاعدة الذهبية: ما يبدو منطقياً للمصمم قد يربك الزائر — لذلك يبدأ التصميم الجيد من المستخدم دائماً.',
    goldenRule_en: 'Golden Rule: A site that makes sense to its creator can still confuse visitors—good design always starts from the user.',
    checkQuestion_ar: 'سؤال سريع: كيف يرتبط إعداد الـ Persona بنهج UCD؟',
    checkQuestion_en: 'Quick Check: How does setting up a Persona connect to UCD?',
    checkAnswer_ar: 'الـ Persona هي وسيلة عملية لتطبيق UCD؛ لأنها تجسّد المستخدم واحتياجاته فتظل قرارات التصميم متوافقة مع منظوره.',
    checkAnswer_en: 'Creating a Persona is a specific way to practice UCD by keeping decisions aligned with a concrete user’s needs.',
  },
  {
    id: 'c4-l2-fc-08',
    cardNumber: 8,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'أهداف UCD',
    category_en: 'UCD Goals',
    title_ar: 'قابلية الاستخدام (Usability) وإمكانية الوصول (Accessibility)',
    title_en: 'Usability vs. Accessibility: The Two Core Goals of UCD',
    summary_ar:
      'من أهم أهداف التصميم المتمحور حول المستخدم (UCD) تحسين عاملين متكاملين: قابلية الاستخدام (Usability) وإمكانية الوصول (Accessibility) لمختلف فئات الناس.',
    summary_en:
      'Two key goals of UCD are improving Usability (how easily users complete tasks) and Accessibility (usable by a wide range of people, including people with disabilities).',
    blocks: [
      {
        tag_ar: 'قابلية الاستخدام',
        tag_en: 'Usability',
        title_ar: 'سهولة وفاعلية إنجاز المهمة',
        title_en: 'Ease & Effectiveness',
        text_ar:
          'مدى سهولة وكفاءة استخدام الزائر للموقع وإنجاز مهمته المطلوبة (مثل العثور على درجات الطالب أو حجز موعد عيادة بسرعة ودون ارتباك).',
        text_en:
          'How easily and effectively users can operate the website and accomplish their goal without confusion.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'إمكانية الوصول',
        tag_en: 'Accessibility',
        title_ar: 'متاح للجميع بمن فيهم ذوو الإعاقة',
        title_en: 'Usable by Diverse People',
        text_ar:
          'تصميم المحتوى والواجهة بحيث يتمكن أكبر نطاق من الناس — بمن فيهم ضعاف البصر وكبار السن وذوو الاحتياجات الخاصة — من استخدام الموقع والتفاعل معه.',
        text_en:
          'Designing content and UI so a wide range of people—including elderly users, people with low vision, or disabilities—can use and interact with the site.',
        colorVariant: 'emerald',
      },
    ],
    comparison: {
      header1_ar: 'قابلية الاستخدام (Usability)',
      header1_en: 'Usability',
      header2_ar: 'إمكانية الوصول (Accessibility)',
      header2_en: 'Accessibility',
      rows: [
        {
          aspect_ar: 'المعنى الدقيق',
          aspect_en: 'Exact Meaning',
          col1_ar: 'مدى سهولة وفاعلية إنجاز المستخدم لمهمته',
          col1_en: 'How easily & effectively users complete tasks',
          col2_ar: 'إتاحة الاستخدام للجميع بمن فيهم ذوو الإعاقة',
          col2_en: 'Usable by a wide range of people incl. disabilities',
        },
        {
          aspect_ar: 'مثال تطبيقي',
          aspect_en: 'Example',
          col1_ar: 'ترتيب أهم المعلومات في الأعلى لإيجادها في ثوانٍ',
          col1_en: 'Putting top-needed info first so users find it fast',
          col2_ar: 'تباين عالٍ وخط واضح لضعاف البصر ودعم قارئات الشاشة',
          col2_en: 'High contrast & clear text for low vision / screen readers',
        },
      ],
    },
    analogy_ar:
      'في مبنى المدرسة: السلالم المريحة واللافتات الواضحة هي قابلية الاستخدام (Usability)، والمنحدر المخصص للكراسي المتحركة ولافتات برايل هي إمكانية الوصول (Accessibility)!',
    analogy_en:
      'In a school building: clear signs and smooth hallways are Usability; wheelchair ramps and Braille signs are Accessibility!',
    memoryHook_ar: 'Usability = سهولة للزائر (Easy to use) | Accessibility = متاح لذوي الإعاقة والجميع (Usable by all).',
    memoryHook_en: 'Usability = Easy to use | Accessibility = Usable by everyone (incl. disabilities).',
    ifAsked_ar: 'إذا سألك: فرّق بين قابلية الاستخدام وإمكانية الوصول ← قابلية الاستخدام: سهولة إنجاز المهمة؛ إمكانية الوصول: تمكين ذوي الإعاقة والفئات المختلفة من استخدام الموقع.',
    ifAsked_en: 'If asked: Distinguish Usability vs. Accessibility → Usability = ease of completing tasks; Accessibility = usable by people with disabilities & wide audiences.',
    goldenRule_ar: 'القاعدة الذهبية: تجاهل معايير إمكانية الوصول يحرم فئات مهمة (مثل ضعاف البصر) من خدمات الموقع.',
    goldenRule_en: 'Golden Rule: Ignoring accessibility excludes users such as people with low vision or impairments.',
    checkQuestion_ar: 'سؤال سريع: عند إضافة تباين لوني قوي وخط واضح لمساعدة مريض مسن ضعيف البصر في موقع عيادة، أي هدف من أهداف UCD تحقّق؟',
    checkQuestion_en: 'Quick Check: Increasing contrast and font clarity for an elderly low-vision patient achieves which UCD goal?',
    checkAnswer_ar: 'إمكانية الوصول (Accessibility) — وتُحسّن أيضاً قابلية الاستخدام.',
    checkAnswer_en: 'Accessibility (and also supports Usability).',
  },
  {
    id: 'c4-l2-fc-09',
    cardNumber: 9,
    lesson: '4-2',
    lessonName_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم',
    lessonName_en: 'Lesson 4-2: Information Design and UX for Websites',
    category_ar: 'مختبر تفاعلي',
    category_en: 'Interactive Lab',
    title_ar: 'مختبر CRAP والهيكل التفاعلي (Live UX & CRAP Playground)',
    title_en: 'Interactive Lab: Wireframe & CRAP Live Playground',
    summary_ar:
      'انتقل بين مراحل Persona وWireframe والتصميم النهائي، ثم شغّل وأوقف مفاتيح التباين والتكرار والمحاذاة والتقارب لترى كيف يتحول التصميم أمامك فوراً!',
    summary_en:
      'Switch between Persona, Grayscale Wireframe, and Final UI, then toggle Contrast, Repetition, Alignment, and Proximity switches live!',
    blocks: [
      {
        tag_ar: 'تطبيق حي',
        tag_en: 'Live Demo',
        title_ar: 'جرّب تأثير كل مبدأ من مبادئ CRAP',
        title_en: 'Toggle Each CRAP Principle Live',
        text_ar:
          'لاحظ كيف يتغير اتجاه المحاذاة تلقائياً بين العربية (يمين لليسار RTL) والإنجليزية (يسار لليمين LTR) عندما تفعّل مبدأ المحاذاة!',
        text_en:
          'Watch how Alignment automatically enforces RTL for Arabic and LTR for English when enabled!',
        colorVariant: 'violet',
      },
    ],
    interactiveLabId: 'crap-playground',
    analogy_ar: 'جرّب بنفسك دور المصمم: شغّل كل مبدأ على حدة لتشاهد الفوضى تتحول لنظام.',
    analogy_en: 'Act as the designer: flip each switch to watch visual chaos snap into order.',
    memoryHook_ar: 'جرّب تفعيل كل حرف من CRAP وتذكّر وظيفته بالعين.',
    memoryHook_en: 'Flip each C-R-A-P switch and lock its visual effect into memory.',
    ifAsked_ar: 'إذا سألك عن ترتيب خطوات تصميم صفحة نتائج مدرسية ← حدد Persona (ولي الأمر) ← ارسم Wireframe (الدرجات في الأعلى) ← طبّق CRAP (تباين/تقارب).',
    ifAsked_en: 'If asked to redesign a cluttered school grades page → Define Persona (parent) → Wireframe (grades at top) → Apply CRAP.',
    goldenRule_ar: 'القاعدة الذهبية: التصميم الجيد يُبنى من المستخدم إلى الداخل: Persona ← Wireframe ← CRAP ← UCD.',
    goldenRule_en: 'Golden Rule: Good design works from the user inward: Persona → Wireframe → CRAP → UCD.',
    checkQuestion_ar: 'سؤال سريع: إذا شغّلت مبدأ التقارب فقط دون التباين، ما الذي يتحسن وما الذي يظل ناقصاً؟',
    checkQuestion_en: 'Quick Check: If you apply Proximity without Contrast, what improves and what is still missing?',
    checkAnswer_ar: 'تتجمع العناصر المرتبطة معاً (يتحسن التقارب)، لكن يظل العنوان والزر المهم غير بارزين لغياب التباين.',
    checkAnswer_en: 'Related items group nicely (Proximity), but headings and primary buttons still fail to stand out (no Contrast).',
  },
];

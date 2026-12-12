// ============================================================
// Chapter 4 · Lesson 3 — Visual Review Notes, Analogies & Exam Capsules
// الدرس 4-3: طرق تقييم المواقع الإلكترونية (Methods for Evaluating Websites)
// Sources: Ministry Textbook EN pp. 88–94 & Ministry Assessments AR pp. 75–80
// ============================================================

import type { Ch4ReviewFlashcard } from './ch4_review_types';

export const CHAPTER4_L3_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[] = [
  {
    id: 'c4-l3-fc-01',
    cardNumber: 1,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'التصنيف الأساسي',
    category_en: 'Core Distinction',
    title_ar: 'التقييم النوعي (Qualitative) مقابل التقييم الكمي (Quantitative)',
    title_en: 'Qualitative ("Why") vs. Quantitative ("How Much") Evaluation',
    summary_ar:
      'ينقسم تقييم المواقع إلى فئتين أساسيتين: التقييم النوعي الذي يستكشف الأسباب غير القابلة للقياس بالأرقام ("لماذا يصعب استخدامه؟")، والتقييم الكمي الذي يقيس بالأرقام والإحصاءات ("كم يُستخدم؟").',
    summary_en:
      'Website evaluation falls into two main categories: Qualitative evaluation (exploring "why" it is hard to use via behavior/voices) and Quantitative evaluation (measuring "how much" via numbers and statistics).',
    blocks: [
      {
        tag_ar: 'التقييم النوعي',
        tag_en: 'Qualitative',
        title_ar: 'يفهم «الأسباب» (لماذا؟)',
        title_en: 'Explores the "WHY"',
        text_ar:
          'يستكشف بعمق دوافع سلوك المستخدمين وجوانب لا يمكن التعبير عنها بالأرقام عبر:\n• اختبار قابلية الاستخدام\n• المقابلات المباشرة\n• التقييم الإرشادي (خبراء)',
        text_en:
          'Explores reasons behind user psychology and behavior that cannot be expressed in numbers via:\n• Usability testing\n• Interviews\n• Heuristic evaluation',
        colorVariant: 'violet',
      },
      {
        tag_ar: 'التقييم الكمي',
        tag_en: 'Quantitative',
        title_ar: 'يقيس «الأرقام» (كم؟)',
        title_en: 'Measures "HOW MUCH"',
        text_ar:
          'يستخدم بيانات عددية مثل عدد الزيارات والوقت المستغرق لتقييم الوضع الحالي بموضوعية عبر:\n• تحليلات الويب (PV, Bounce Rate, CVR)\n• اختبار A/B',
        text_en:
          'Uses numerical data like access counts and time spent to evaluate objectively via:\n• Web analytics (PV, Bounce Rate, CVR)\n• A/B testing',
        colorVariant: 'emerald',
      },
    ],
    comparison: {
      header1_ar: 'التقييم النوعي (Qualitative)',
      header1_en: 'Qualitative Evaluation',
      header2_ar: 'التقييم الكمي (Quantitative)',
      header2_en: 'Quantitative Evaluation',
      rows: [
        {
          aspect_ar: 'السؤال الذي يجيب عنه',
          aspect_en: 'Question Answered',
          col1_ar: '«لماذا» يواجه المستخدم صعوبة أو يغادر؟',
          col1_en: '"WHY" is it hard to use or why do users leave?',
          col2_ar: '«كم» عدد الزيارات أو المبيعات أو نسبة المغادرة؟',
          col2_en: '"HOW MUCH" is it used (counts, rates, time)?',
        },
        {
          aspect_ar: 'الأدوات المعتمدة',
          aspect_en: 'Tools Used',
          col1_ar: 'اختبار قابلية الاستخدام، المقابلات، التقييم الإرشادي',
          col1_en: 'Usability testing, Interviews, Heuristic evaluation',
          col2_ar: 'تحليلات الويب (Web Analytics)، اختبار A/B',
          col2_en: 'Web analytics, A/B testing',
        },
      ],
    },
    visualImage: {
      src: '/images/ch4/ch4_l3_qual_vs_quant.svg',
      caption_ar: 'مقارنة التقييم النوعي (لماذا) والتقييم الكمي (كم) وأدوات كل منهما',
      caption_en: 'Qualitative ("Why") vs. Quantitative ("How Much") Evaluation Map',
    },
    analogy_ar:
      'التقييم الكمي مثل ميزان الحرارة: يخبرك أن حرارتك 39 درجة (مشكلة رقمية واضحة). والتقييم النوعي مثل الطبيب الذي يسألك: أين يؤلمك؟ (يشرح سبب المشكلة).',
    analogy_en:
      'Quantitative is a thermometer: it tells you your temperature is 39°C (the number). Qualitative is the doctor asking where it hurts (explaining why).',
    memoryHook_ar: 'نـوعي = نـسمع ونـلاحظ (لماذا؟) | كـمي = كـم رقم ونسبة (كم؟).',
    memoryHook_en: 'Qualitative = Voices & observation ("Why?") | Quantitative = Numbers & stats ("How much?").',
    ifAsked_ar: 'إذا سألك: ما الفرق الأساسي بين التقييم النوعي والكمي؟ ← النوعي يستكشف «أسباب» سلوك المستخدمين وصعوباتهم، والكمي يقيس الحالة بالأرقام والإحصاءات.',
    ifAsked_en: 'If asked: Difference between Qualitative & Quantitative? → Qualitative explores "why" behind behavior; Quantitative measures "how much" with numbers.',
    goldenRule_ar: 'القاعدة الذهبية: اختبار قابلية الاستخدام والمقابلات والتقييم الإرشادي = نوعي؛ تحليلات الويب واختبار A/B = كمي.',
    goldenRule_en: 'Golden Rule: Usability testing, Interviews, Heuristics = Qualitative; Web Analytics & A/B Testing = Quantitative.',
    checkQuestion_ar: 'سؤال سريع: هل «اختبار A/B» يُعد تقييماً نوعياً أم كمياً؟ ولماذا؟',
    checkQuestion_en: 'Quick Check: Is A/B testing qualitative or quantitative? Why?',
    checkAnswer_ar: 'تقييم كمي؛ لأنه يقارن نسختين باستخدام بيانات عددية وإحصائية (مثل نسبة النقر أو التحويل) لمعرفة أيهما يحقق نتائج أفضل.',
    checkAnswer_en: 'Quantitative evaluation, because it compares two options using numerical/statistical data to see which performs better.',
  },
  {
    id: 'c4-l3-fc-02',
    cardNumber: 2,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'أدوات التقييم النوعي',
    category_en: 'Qualitative Tools',
    title_ar: 'اختبار قابلية الاستخدام (Usability Testing) والمقابلات (Interviews)',
    title_en: 'Usability Testing & Direct User Interviews',
    summary_ar:
      'لمعرفة أسباب تعثر الزوار أو استيائهم، يعتمد التقييم النوعي على مراقبة الاستخدام الفعلي والاستماع المباشر لآراء المستخدمين.',
    summary_en:
      'To uncover why visitors struggle or feel dissatisfied, qualitative evaluation observes real usage and listens directly to users.',
    blocks: [
      {
        tag_ar: 'الأداة 1',
        tag_en: 'Tool 1',
        title_ar: 'اختبار قابلية الاستخدام (Usability Testing)',
        title_en: 'Usability Testing',
        text_ar:
          'مراقبة العمليات الفعلية التي يقوم بها المستخدمون على الموقع لتحديد النقاط التي يصعب استخدامها أو التي يترددون عندها.',
        text_en:
          'Observe actual user operations on the site to pinpoint parts that are hard or confusing to use.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'الأداة 2',
        tag_en: 'Tool 2',
        title_ar: 'المقابلات المباشرة (Interviews)',
        title_en: 'User Interviews',
        text_ar:
          'الاستماع المباشر لآراء المستخدمين وأصواتهم لفهم احتياجاتهم، انطباعاتهم، ومواضع استيائهم وطلبات التحسين.',
        text_en:
          'Hear users’ direct voices to understand their needs, impressions, dissatisfactions, and improvement requests.',
        colorVariant: 'violet',
      },
    ],
    analogy_ar:
      'اختبار قابلية الاستخدام مثل مشاهدة طالب يحاول فتح خزنة جديدة فترى أين يتعثر، والمقابلة مثل سؤاله بعدها: "ما الذي أربكك أثناء الفتح؟".',
    analogy_en:
      'Usability testing is watching someone try to open a new locker to see where they fumble; an interview is asking them afterward what felt confusing.',
    memoryHook_ar: 'قابلية الاستخدام = نراقب الفعل | المقابلات = نسمع الصوت والرأي.',
    memoryHook_en: 'Usability Testing = Watch actions | Interviews = Hear voices.',
    ifAsked_ar: 'إذا سألك: ما المقصود باختبار قابلية الاستخدام؟ ← مراقبة العمليات الفعلية للمستخدمين على الموقع لتحديد النقاط التي يصعب استخدامها.',
    ifAsked_en: 'If asked: Define Usability Testing → Observing real users operate the site to identify difficult-to-use areas.',
    goldenRule_ar: 'القاعدة الذهبية: الملاحظة العملية (Usability Testing) تكشف ما يفعله المستخدم، والمقابلة تكشف ما يشعر به ويريده.',
    goldenRule_en: 'Golden Rule: Usability testing reveals what users struggle to do; interviews reveal what they feel and need.',
    checkQuestion_ar: 'سؤال سريع: أي أداة تقييم نوعي تعتمد على الاستماع المباشر لآراء المستخدمين واحتياجاتهم واستيائهم؟',
    checkQuestion_en: 'Quick Check: Which qualitative tool listens directly to users’ voices to learn their needs and dissatisfactions?',
    checkAnswer_ar: 'المقابلات (Interviews).',
    checkAnswer_en: 'Interviews.',
  },
  {
    id: 'c4-l3-fc-03',
    cardNumber: 3,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'التقييم الكمي',
    category_en: 'Web Analytics',
    title_ar: 'تحليلات الويب (Web Analytics): الأسلوب المركزي للتقييم الكمي',
    title_en: 'Web Analytics: Measuring Access with Numerical Indicators',
    summary_ar:
      'تحليلات الويب (Web Analytics) هي تقنية لتحليل كيفية الوصول إلى الموقع والتفاعل معه باستخدام قيم عددية؛ وتُعد الأسلوب المركزي للتقييم الكمي للمواقع.',
    summary_en:
      'Web analytics is a technique for analyzing how a website is accessed using numerical values—serving as the central method of quantitative evaluation.',
    blocks: [
      {
        tag_ar: 'الوظيفة',
        tag_en: 'Purpose',
        title_ar: 'قياس موضوعي وإحصائي',
        title_en: 'Objective Statistical View',
        text_ar:
          'تجمع وتقيس وتحلل بيانات استخدام الموقع (عدد المشاهدات، الوقت، نسب المغادرة، والتحويلات) لفهم الوصول والتفاعل بموضوعية.',
        text_en:
          'Collects and analyzes usage numbers (views, time spent, exits, conversions) to grasp overall trends objectively.',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'ملاحظة هامة (تقييمات ص 78)',
        tag_en: 'Important Note',
        title_ar: 'راجع تعريف الأداة المستخدمة!',
        title_en: 'Check Tool Definitions',
        text_ar:
          'تختلف طرق حساب بعض المؤشرات (مثل معدل الارتداد) من أداة تحليل لأخرى، لذا يجب دائماً مراجعة تعريف الأداة المستخدمة عند التفسير.',
        text_en:
          'Calculation formulas for indicators like bounce rate can vary slightly by analytics tool, so always check your tool’s exact definition.',
        colorVariant: 'amber',
      },
    ],
    analogy_ar:
      'تحليلات الويب مثل عدّاد الزوار والكاشير في متجر: يحصي كم شخصاً دخل الباب، كم شخصاً خرج فوراً دون جولة، وكم شخصاً دفع عند الكاشير.',
    analogy_en:
      'Web analytics is like a store’s door counter and cash register: counting how many walked in, how many left immediately, and how many actually bought.',
    memoryHook_ar: 'Web Analytics = 3 مؤشرات ذهبية: PV (كم مشاهدة) + Bounce Rate (كم خرج فوراً) + CVR (كم حقق الهدف).',
    memoryHook_en: 'Web Analytics = 3 Big Metrics: PV (Views) + Bounce Rate (1-page exits) + CVR (Target actions).',
    ifAsked_ar: 'إذا سألك: ما المقصود بتحليلات الويب؟ ← تقنية لتحليل كيفية الوصول للموقع واستخدامه بقيم عددية (أسلوب مركزي للتقييم الكمي).',
    ifAsked_en: 'If asked: Define Web Analytics → A technique for analyzing how a website is accessed using numerical values.',
    goldenRule_ar: 'القاعدة الذهبية: تحليلات الويب تعطيك أرقاماً موضوعية عن "كم" يحدث، لكنها لا تشرح بمفردها "لماذا" يحدث.',
    goldenRule_en: 'Golden Rule: Web analytics gives objective "how much" numbers, but cannot explain "why" on its own.',
    checkQuestion_ar: 'سؤال سريع: لماذا يُنصح بمراجعة تعريف أداة التحليل عند تفسير مؤشر مثل معدل الارتداد؟',
    checkQuestion_en: 'Quick Check: Why should a team check the analytics tool’s definition when interpreting Bounce Rate?',
    checkAnswer_ar: 'لأن طرق حساب المؤشرات قد تتنوع بين أدوات التحليل المختلفة، لذا يلزم فهم تعريف الأداة قبل اتخاذ قرار.',
    checkAnswer_en: 'Because calculation methods can vary across analytics tools, so knowing the exact definition ensures accurate interpretation.',
  },
  {
    id: 'c4-l3-fc-04',
    cardNumber: 4,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'مؤشر كمي 1',
    category_en: 'Metric 1: PV',
    title_ar: 'مؤشر مشاهدات الصفحة (PV — Page View)',
    title_en: 'Page View (PV): Measuring Site Exposure & Reach',
    summary_ar:
      'يمثل مؤشر PV العدد الإجمالي لمرات مشاهدة الصفحة؛ وهو مؤشر أساسي يقيس مدى انتشار الموقع وحجم تعرضه للزوار.',
    summary_en:
      'PV (Page View) is the total number of times a page has been viewed—a basic indicator measuring how widely a site is seen and its exposure.',
    blocks: [
      {
        tag_ar: 'ماذا يقيس؟',
        tag_en: 'What It Measures',
        title_ar: 'إجمالي مرات عرض الصفحة',
        title_en: 'Total Page Loads/Views',
        text_ar:
          'إذا فتح المستخدم نفسه الصفحة 3 مرات، تُحتسب 3 مشاهدات صفحة (PV) — فهو يقيس إجمالي المشاهدات وليس عدد الأفراد الفريدين بالضرورة.',
        text_en:
          'Counts total times the page was viewed—measuring overall exposure rather than unique visitors or completed purchases.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'حدود المؤشر',
        tag_en: 'Limitation',
        title_ar: 'ارتفاع PV وحده لا يكفي!',
        title_en: 'High PV ≠ Business Success',
        text_ar:
          'قد يكون PV مرتفعاً جداً بينما معدل التحويل (CVR) منخفض؛ هذا يعني أن كثيرين يصلون للصفحة لكنهم لا يكملون الإجراء المطلوب!',
        text_en:
          'High PV with low CVR means many visitors reach the page, yet fail to complete the target action (buy/register).',
        colorVariant: 'rose',
      },
    ],
    analogy_ar:
      'PV مثل عدد المارة الذين دخلوا المحل للفرجة: رقم كبير يدل على شهرة المحل، لكنه لا يعني بالضرورة أنهم اشتروا شيئاً!',
    analogy_en:
      'PV is like foot traffic walking into a shop: a big number proves high visibility, not that anyone actually bought anything!',
    memoryHook_ar: 'PV = Page View = إجمالي مرات المشاهدة (قياس الانتشار والتعرض).',
    memoryHook_en: 'PV = Page View = Total views (measures exposure, NOT unique users or conversions).',
    ifAsked_ar: 'إذا سألك: ماذا يدل ارتفاع PV مع انخفاض CVR؟ ← أن مستخدمين كثيرين يصلون للصفحة لكنهم لا يكملون الإجراء المستهدف (مثل الشراء أو التسجيل).',
    ifAsked_en: 'If asked: What does High PV + Low CVR indicate? → Many visitors arrive at the page, but do not complete the target action.',
    examTraps_ar: [
      'فخ امتحاني: PV لا يقيس "عدد الزوار الفريدين بدقة تامة" ولا "نسبة التحويل" — بل إجمالي مرات مشاهدة الصفحة.',
    ],
    examTraps_en: [
      'Exam Trap: PV does NOT measure unique users or completed conversions—it counts total page views.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: PV = العدد الإجمالي لمرات مشاهدة الصفحة (يقيس الانتشار والتعرض فقط).',
    goldenRule_en: 'Golden Rule: PV = Total number of times a page has been viewed (measures exposure).',
    checkQuestion_ar: 'سؤال سريع: إذا حققت صفحة متجر 10,000 PV ولكن 5 عمليات شراء فقط، فهل المشكلة في الوصول أم في إتمام الإجراء؟',
    checkQuestion_en: 'Quick Check: If a store page gets 10,000 PV but only 5 purchases, is the issue visibility or completing the action?',
    checkAnswer_ar: 'المشكلة في إتمام الإجراء المستهدف (انخفاض CVR) وليس في الوصول/الانتشار؛ وهنا نحتاج تقييماً نوعياً لمعرفة السبب.',
    checkAnswer_en: 'Completing the target action (low CVR), not visibility—we need qualitative evaluation to find out why.',
  },
  {
    id: 'c4-l3-fc-05',
    cardNumber: 5,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'مؤشر كمي 2',
    category_en: 'Metric 2: Bounce Rate',
    title_ar: 'معدل الارتداد (Bounce Rate): المغادرة بعد الصفحة الأولى',
    title_en: 'Bounce Rate: Visits Ending After Only the First Page',
    summary_ar:
      'معدل الارتداد هو نسبة الزيارات أو الجلسات التي غادر فيها المستخدم الموقع بعد مشاهدة الصفحة الأولى فقط دون الانتقال لأي صفحة أخرى.',
    summary_en:
      'Bounce rate is the proportion of visits that ended after viewing only the first page—indicating whether content matched expectations and prompted next actions.',
    blocks: [
      {
        tag_ar: 'دلالته',
        tag_en: 'What It Signals',
        title_ar: 'هل طابق المحتوى التوقعات؟',
        title_en: 'Expectation Match & Next Step',
        text_ar:
          'يشير إلى ما إذا كان محتوى الصفحة طابق توقعات الزائر أم لا، وهل حفّزه على متابعة التصفح أو تنفيذ إجراء آخر.',
        text_en:
          'Signals whether page content matched user expectations and encouraged further actions.',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'تنبيه تفسيري',
        tag_en: 'Nuance',
        title_ar: 'التفسير يعتمد على الأداة والهدف',
        title_en: 'Context & Tool Definition',
        text_ar:
          'ارتفاع معدل الارتداد قد يعني أن الزائر لم يجد ما يبحث عنه أو أن التصميم مربك (أو أحياناً وجد معلومة سريعة وغادر)، لذا نحتاج لفحص السياق وتعريف الأداة.',
        text_en:
          'High bounce rate often signals mismatch or confusion, though exact measurement depends on the analytics tool’s definition.',
        colorVariant: 'slate',
      },
    ],
    analogy_ar:
      'تخيل شخصاً فتح باب مطعم، نظر نظرة سريعة على القائمة عند المدخل، ثم استدار وخرج فوراً دون أن يجلس! هذا بالضبط هو الـ Bounce.',
    analogy_en:
      'Imagine someone opening a restaurant door, glancing at the menu, and walking right back out without sitting down—that is a Bounce!',
    memoryHook_ar: 'Bounce Rate = دخل صفحة واحدة وخرج (صفحة واحدة ← باب الخروج!).',
    memoryHook_en: 'Bounce Rate = 1-Page & Out (saw only the first page and left).',
    ifAsked_ar: 'إذا سألك: ما المؤشر الذي يعبر عن نسبة الجلسات التي غادرت بعد مشاهدة الصفحة الأولى فقط؟ ← معدل الارتداد (Bounce Rate).',
    ifAsked_en: 'If asked: Which indicator shows the share of visits ending after only the first page? → Bounce rate.',
    goldenRule_ar: 'القاعدة الذهبية: معدل الارتداد يقيس نسبة من غادروا بعد الصفحة الأولى فقط — ويكشف مدى مطابقة الصفحة لتوقعات الزائر.',
    goldenRule_en: 'Golden Rule: Bounce rate = % of visits ending after the first page only.',
    checkQuestion_ar: 'سؤال سريع: موقع مدرسة جديد يستقبل زيارات كثيرة، لكن معظم الزوار يغادرون بعد الصفحة الرئيسية مباشرة؛ ما المؤشر الذي يكشف هذه المشكلة؟',
    checkQuestion_en: 'Quick Check: A school site gets many visits, but most leave after the first page. Which metric reveals this?',
    checkAnswer_ar: 'معدل الارتداد (Bounce Rate) المرتفع.',
    checkAnswer_en: 'A high Bounce Rate.',
  },
  {
    id: 'c4-l3-fc-06',
    cardNumber: 6,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'مؤشر كمي 3',
    category_en: 'Metric 3: CVR',
    title_ar: 'معدل التحويل (CVR — Conversion Rate): قياس تحقق الهدف',
    title_en: 'Conversion Rate (CVR): Measuring Target Action Achievement',
    summary_ar:
      'معدل التحويل (CVR) هو نسبة الزيارات أو المستخدمين الذين حققوا إجراءً مستهدفاً (مثل الشراء أو التسجيل)، وهو مؤشر بالغ الأهمية لقياس مساهمة الموقع في النتائج والأرباح.',
    summary_en:
      'Conversion Rate (CVR) is the proportion of visits that achieved a target action (purchase, registration, etc.), measuring how much the site contributes to business results.',
    blocks: [
      {
        tag_ar: 'لماذا هو الأهم تجارياً؟',
        tag_en: 'Business Impact',
        title_ar: 'يربط الموقع بالنتائج الفعلية',
        title_en: 'Measures Real Results',
        text_ar:
          'لا يقيس فقط التصفح، بل يقيس نجاح الزائر في إتمام الهدف النهائي (الشراء، الاشتراك، إرسال نموذج التسجيل).',
        text_en:
          'Measures whether visitors actually completed the desired goal (purchase, sign-up, registration).',
        colorVariant: 'emerald',
      },
    ],
    multiComparison: {
      title_ar: 'جدول مؤشرات تحليلات الويب الثلاثة (كتاب الوزارة ص 90)',
      title_en: 'The 3 Web Analytics Indicators (Textbook p. 90)',
      headers_ar: ['المؤشر', 'المعنى الدقيق', 'ماذا يقيس عملياً؟'],
      headers_en: ['Indicator', 'Exact Meaning', 'What It Measures'],
      rows: [
        {
          cells_ar: ['PV (مشاهدات الصفحة)', 'إجمالي مرات مشاهدة الصفحة', 'مدى انتشار الموقع وحجم تعرضه للزوار'],
          cells_en: ['PV (Page View)', 'Total times a page was viewed', 'How widely the site is seen (exposure)'],
        },
        {
          cells_ar: ['Bounce Rate (معدل الارتداد)', 'نسبة من غادروا بعد الصفحة الأولى فقط', 'هل طابق المحتوى التوقعات وحفّز للمتابعة؟'],
          cells_en: ['Bounce Rate', 'Share of visits ending after 1st page', 'Expectation match & prompt to continue'],
        },
        {
          cells_ar: ['CVR (معدل التحويل)', 'نسبة من حققوا الإجراء المستهدف (شراء/تسجيل)', 'مدى مساهمة الموقع في النتائج والأرباح'],
          cells_en: ['CVR (Conversion Rate)', 'Share of visits achieving target action', 'Contribution to business results / goals'],
        },
      ],
    },
    analogy_ar:
      'في كرة القدم: PV هو عدد التمريرات، Bounce Rate هو الكرات التي تُفقد من أول لمسة، أما CVR فهو نسبة الأهداف المسجلة في المرمى!',
    analogy_en:
      'In football: PV is total passes, Bounce Rate is losing the ball on the first touch, and CVR is the percentage of shots that actually score goals!',
    memoryHook_ar: 'CVR = Conversion = تحويل الزائر لعميل (شراء / تسجيل).',
    memoryHook_en: 'CVR = Conversion Rate = Turning a visit into a target action (buy/register).',
    ifAsked_ar: 'إذا سألك: ما المؤشر الذي يقيس نسبة الجلسات التي حققت إجراءً مستهدفاً مثل الشراء أو التسجيل؟ ← معدل التحويل (CVR).',
    ifAsked_en: 'If asked: Which indicator measures % of visits achieving a target action like purchase or sign-up? → Conversion Rate (CVR).',
    goldenRule_ar: 'القاعدة الذهبية: CVR هو المؤشر المباشر لقياس نجاح الموقع في تحقيق أهدافه ونتائجه.',
    goldenRule_en: 'Golden Rule: CVR directly measures how effectively a website achieves its target business/user goals.',
    checkQuestion_ar: 'سؤال سريع: أي مؤشر يهم مدير المتجر الإلكتروني أكثر لمعرفة مساهمة الموقع في الأرباح؟',
    checkQuestion_en: 'Quick Check: Which metric directly measures how much an e-commerce site contributes to business profits?',
    checkAnswer_ar: 'معدل التحويل (Conversion Rate — CVR).',
    checkAnswer_en: 'Conversion Rate (CVR).',
  },
  {
    id: 'c4-l3-fc-07',
    cardNumber: 7,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'فحص الخبراء',
    category_en: 'Heuristic Evaluation',
    title_ar: 'التقييم الإرشادي (Heuristic Evaluation) وقواعد واجهة المستخدم الثلاث',
    title_en: 'Heuristic Evaluation & The 3 Official UI Perspectives',
    summary_ar:
      'التقييم الإرشادي هو أسلوب نوعي يفحص فيه الخبراء واجهة المستخدم (UI) استناداً إلى قواعد عملية (إرشادية) لاكتشاف مشكلات قابلية الاستخدام.',
    summary_en:
      'Heuristic evaluation is a qualitative method where experts identify UI problems using practical rules of thumb (heuristics) across three key perspectives.',
    blocks: [
      {
        tag_ar: 'القاعدة 1',
        tag_en: 'Heuristic 1',
        title_ar: 'الاتساق (Consistency)',
        title_en: 'Consistency',
        text_ar:
          'هل التصميم وطريقة العمل موحدان ومتسقان في جميع صفحات الموقع؟ (نفس أماكن الأزرار والمصطلحات).',
        text_en:
          'Are design and operations unified consistently across the entire site?',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'القاعدة 2',
        tag_en: 'Heuristic 2',
        title_ar: 'منع الأخطاء (Error Prevention)',
        title_en: 'Error Prevention',
        text_ar:
          'هل التصميم يقلل احتمالية ارتكاب المستخدم للأخطاء ويجعل من الصعب وقوعه فيها؟ (مثل رسالة تأكيد قبل الحذف).',
        text_en:
          'Does the design make it hard for users to make mistakes (e.g., confirmation before deleting)?',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'القاعدة 3',
        tag_en: 'Heuristic 3',
        title_ar: 'وضوح حالة النظام (Visibility of System Status)',
        title_en: 'Visibility of System Status',
        text_ar:
          'هل تُعرض حالة النظام بوضوح للمستخدم في كل لحظة؟ (مثل مؤشرات التحميل جاري المعالجة، ورسائل أخطاء الإدخال الواضحة).',
        text_en:
          'Is system status clearly indicated to users (e.g., loading/processing indicators, clear input error messages)?',
        colorVariant: 'violet',
      },
    ],
    visualImage: {
      src: '/images/ch4/ch4_l3_heuristics.svg',
      caption_ar: 'القواعد الإرشادية الثلاث لتقييم واجهة المستخدم: الاتساق، منع الأخطاء، وضوح حالة النظام',
      caption_en: 'The 3 Heuristic Perspectives: Consistency, Error Prevention, Visibility of System Status',
    },
    analogy_ar:
      'التقييم الإرشادي مثل تفتيش مفتش مطعم محترف بقائمة فحص من 3 بنود قبل افتتاح المطعم للجمهور: هل كل الطاولات منظمة (الاتساق)؟ هل المطبخ آمن من الحوادث (منع الأخطاء)؟ وهل لوحة الطلبات توضح للزبون أن طلبه قيد التحضير (وضوح حالة النظام)؟',
    analogy_en:
      'Heuristic evaluation is a pro chef inspecting a kitchen with a 3-point checklist: consistent layout, mistake-proof tools, and a clear "Order Preparing" status board!',
    memoryHook_ar: 'التقييم الإرشادي = خبراء (نوعي!) بفحص 3 قواعد (أ - م - و): اتساق + منع أخطاء + وضوح حالة النظام.',
    memoryHook_en: 'Heuristics = Experts (Qualitative!) checking C-E-V: Consistency, Error prevention, Visibility of status.',
    ifAsked_ar: 'إذا سألك: ما المقصود بوضوح حالة النظام؟ ← عرض حالة النظام بوضوح للمستخدم مثل مؤشرات المعالجة والتحميل ورسائل أخطاء الإدخال.',
    ifAsked_en: 'If asked: Explain Visibility of System Status → Clearly showing what the system is doing (loading indicators, input error messages).',
    examTraps_ar: [
      'تنبيه مهم: التقييم الإرشادي يندرج تحت «التقييم النوعي» وليس الكمي — رغم أنه يقوم به خبراء وليس مستخدمين عاديين!',
    ],
    examTraps_en: [
      'Exam Trap: Heuristic evaluation is a QUALITATIVE method (done by experts), NOT quantitative.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: التقييم الإرشادي = مراجعة خبراء للواجهة وفق قواعد عملية (الاتساق، منع الأخطاء، وضوح حالة النظام).',
    goldenRule_en: 'Golden Rule: Heuristic evaluation = Experts reviewing UI against rules of thumb (Consistency, Error prevention, Visibility of status).',
    checkQuestion_ar: 'سؤال سريع: عند ظهور دائرة تحميل "جاري إرسال طلبك..." بعد الضغط على زر الدفع، أي قاعدة إرشادية تتحقق؟',
    checkQuestion_en: 'Quick Check: Showing a "Processing your request..." spinner after clicking Pay satisfies which heuristic?',
    checkAnswer_ar: 'وضوح حالة النظام (Visibility of System Status).',
    checkAnswer_en: 'Visibility of System Status.',
  },
  {
    id: 'c4-l3-fc-08',
    cardNumber: 8,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'التكامل في التقييم',
    category_en: 'Combining Both',
    title_ar: 'لماذا نجمع بين التقييم الكمي والنوعي معاً؟',
    title_en: 'Why Combine Quantitative Numbers with Qualitative Voices?',
    summary_ar:
      'الاعتماد على الأرقام وحدها يكشف «أين المشكلة وكم حجمها» لكنه لا يخبرك «لماذا»؛ والاعتماد على الآراء وحدها لا يوضح الحجم الإجمالي. الجمع بينهما يعطي أدق تقييم.',
    summary_en:
      'Numbers show WHAT is happening and HOW MUCH, but not WHY; qualitative voices and expert checks reveal WHY. Combining both gives the clearest path to improvement.',
    blocks: [
      {
        tag_ar: 'الكمي يقول أين',
        tag_en: 'Numbers Point Where',
        title_ar: '1. تحليلات الويب تكشف الفجوة',
        title_en: '1. Analytics Spots the Gap',
        text_ar:
          'مثال: ارتفاع PV مع انخفاض CVR أو ارتفاع Bounce Rate يشير بدقة إلى الصفحة التي تعاني من مشكلة.',
        text_en:
          'Example: High PV + Low CVR (or high Bounce Rate) pinpoints exactly which page has a problem.',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'النوعي يشرح لماذا',
        tag_en: 'Voices Explain Why',
        title_ar: '2. قابلية الاستخدام والمقابلات والخبراء',
        title_en: '2. Qualitative Explains Why',
        text_ar:
          'مراقبة المستخدمين أو مقابلتهم أو التقييم الإرشادي تكشف السبب الفعلي (مثلاً: زر الشراء غير واضح على الهاتف أو النموذج مربك).',
        text_en:
          'Usability tests, interviews, or heuristic checks reveal the cause (e.g., buy button hidden on mobile or confusing form).',
        colorVariant: 'violet',
      },
    ],
    analogy_ar:
      'الكمي مثل كاميرا المراقبة التي ترصد ازدحاماً عند مخرج الطوارئ (تقول لك أين المشكلة)، والنوعي مثل سؤال الناس هناك فتكتشف أن اللوحة غير واضحة (يقول لك لماذا).',
    analogy_en:
      'Quantitative is a traffic camera showing a jam at Exit 3 (where); Qualitative is asking drivers there and learning the sign is unreadable (why).',
    memoryHook_ar: 'الكمي = كم وأين؟ | النوعي = لماذا وكيف نحلها؟ | الدمج = تقييم دقيق متكامل.',
    memoryHook_en: 'Quant = How much & Where | Qual = Why | Combined = Accurate diagnosis.',
    ifAsked_ar: 'إذا سألك: لماذا يُعد الجمع بين التقييم النوعي والكمي أكثر فائدة؟ ← لأن الكمي يوضح الاتجاه العام وحجم الاستخدام بالأرقام، بينما النوعي يكشف الأسباب النفسية والسلوكية وراء الصعوبات.',
    ifAsked_en: 'If asked: Why combine qualitative & quantitative? → Numbers show what/how much is happening; qualitative methods reveal why.',
    goldenRule_ar: 'القاعدة الذهبية: لا تكتفِ بالأرقام وحدها ولا بالآراء وحدها — اجمع «الكم» + «لماذا» للوصول لأدق تقييم.',
    goldenRule_en: 'Golden Rule: Never rely on numbers alone or voices alone—combine "How much" + "Why".',
    checkQuestion_ar: 'سؤال سريع: إذا أظهر التحليل أن صفحة الدفع بها ارتداد عالٍ، كيف تكمل التقييم؟',
    checkQuestion_en: 'Quick Check: Analytics shows high drop-off on checkout. What is your next evaluation step?',
    checkAnswer_ar: 'استخدام أداة تقييم نوعي (مثل اختبار قابلية الاستخدام أو التقييم الإرشادي أو مقابلة مستخدمين) لمعرفة سبب مغادرتهم.',
    checkAnswer_en: 'Run a qualitative evaluation (usability testing, interviews, or heuristic check) to uncover why users drop off.',
  },
  {
    id: 'c4-l3-fc-09',
    cardNumber: 9,
    lesson: '4-3',
    lessonName_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    lessonName_en: 'Lesson 4-3: Methods for Evaluating Websites',
    category_ar: 'مختبر تفاعلي',
    category_en: 'Interactive Lab',
    title_ar: 'مختبر تشخيص التحليلات والقواعد الإرشادية (Evaluation Detective)',
    title_en: 'Interactive Lab: Analytics & Heuristic Evaluation Detective',
    summary_ar:
      'تدرّب على قراءة مؤشرات PV وBounce Rate وCVR في سيناريوهات حقيقية، وافحص القواعد الإرشادية الثلاث لترى كيف نصلح أخطاء الواجهة.',
    summary_en:
      'Practice diagnosing PV, Bounce Rate, and CVR signals in real cases, and inspect Good vs. Bad UI for the 3 official heuristics.',
    blocks: [
      {
        tag_ar: 'تدريب عملي',
        tag_en: 'Hands-on',
        title_ar: 'شخّص المؤشر واختر الأداة النوعية',
        title_en: 'Diagnose Metrics & Inspect Heuristics',
        text_ar:
          'انتقل بين قضايا المتجر الإلكتروني والمدرسة، ثم اختبر القواعد الإرشادية الثلاث (الاتساق، منع الأخطاء، وضوح حالة النظام).',
        text_en:
          'Switch across bookstore/school cases, then toggle the 3 heuristics (Consistency, Error Prevention, Status Visibility).',
        colorVariant: 'cyan',
      },
    ],
    interactiveLabId: 'analytics-detective',
    analogy_ar: 'كن محقق تجربة المستخدم: اجمع الأدلة الرقمية ثم اسمع شهود العيان.',
    analogy_en: 'Be the UX detective: gather numerical clues, then interview witnesses.',
    memoryHook_ar: 'PV عالي + CVR منخفض ← اختبار قابلية استخدام فوراً!',
    memoryHook_en: 'High PV + Low CVR → Pair with Usability Testing / Interviews!',
    ifAsked_ar: 'إذا سألك عن حل عملي لموقع مدرسة يرتد منه الزوار بعد الصفحة الأولى ← راجع Bounce Rate (كمي) + أجرِ اختبار قابلية استخدام (نوعي) + حسّن التصفح.',
    ifAsked_en: 'If asked to fix a school site where visitors leave after page 1 → Check Bounce Rate (quant) + run usability test (qual) + clarify navigation.',
    goldenRule_ar: 'القاعدة الذهبية: المؤشر الكمي يحدد مكان المشكلة؛ والتقييم النوعي يكشف علاجها.',
    goldenRule_en: 'Golden Rule: Quantitative metrics locate the issue; qualitative methods uncover the cure.',
    checkQuestion_ar: 'سؤال سريع: ما القواعد الإرشادية الثلاث المعتمدة في كتاب الوزارة؟',
    checkQuestion_en: 'Quick Check: Name the 3 official heuristic perspectives in the Ministry textbook.',
    checkAnswer_ar: '1) الاتساق (Consistency)، 2) منع الأخطاء (Error Prevention)، 3) وضوح حالة النظام (Visibility of System Status).',
    checkAnswer_en: '1) Consistency, 2) Error prevention, 3) Visibility of system status.',
  },
];

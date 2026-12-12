// ============================================================
// Chapter 4 · Lesson 1 — Visual Review Notes, Analogies & Exam Capsules
// الدرس 4-1: أنواع الوسائط وخصائصها (Types and Characteristics of Media)
// Sources: Ministry Textbook EN pp. 75–80 & Ministry Assessments AR pp. 63–67
// ============================================================

import type { Ch4ReviewFlashcard } from './ch4_review_types';

export const CHAPTER4_L1_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[] = [
  {
    id: 'c4-l1-fc-01',
    cardNumber: 1,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'مفهوم أساسي',
    category_en: 'Core Concept',
    title_ar: 'لماذا ندرس الوسائط؟ والفرق بين الاتصال أحادي الاتجاه وثنائي الاتجاه',
    title_en: 'Why Study Media? One-Way vs. Two-Way Communication',
    summary_ar:
      'قبل بناء موقع إلكتروني، يجب أن نسأل: لماذا نختار الموقع أصلاً؟ لكل وسيلة إعلامية نقاط قوة وقيود، والفرق الجوهري بينها يبدأ من نوع المعلومات واتجاه الاتصال.',
    summary_en:
      'Before building a website, ask why a website fits at all. Every medium has distinct strengths and constraints, starting with what it conveys and whether communication is one-way or two-way.',
    blocks: [
      {
        tag_ar: 'الاتصال أحادي الاتجاه',
        tag_en: 'One-Way',
        title_ar: 'من المرسِل إلى المستقبِل فقط',
        title_en: 'Sender → Receiver Only',
        text_ar:
          'يتدفق المحتوى في اتجاه واحد من الجهة الناشرة إلى الجمهور دون إمكانية الرد المباشر عبر الوسيلة نفسها (مثل التلفزيون، الراديو، والصحيفة المطبوعة).',
        text_en:
          'Information flows strictly from sender to receiver with no direct reply channel inside the medium itself (e.g., TV, radio, printed newspaper).',
        highlight_ar: 'التلفزيون والراديو والصحيفة = اتصال أحادي الاتجاه أساساً.',
        highlight_en: 'TV, Radio, and Newspaper = Primarily one-way media.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'الاتصال ثنائي الاتجاه',
        tag_en: 'Two-Way',
        title_ar: 'استجابة ومشاركة من المستخدم',
        title_en: 'Users Can Respond & Share',
        text_ar:
          'يستطيع المستخدم التفاعل والرد والنشر والمشاركة (مثل وسائل التواصل الاجتماعي SNS بالكامل، والمواقع الإلكترونية عبر النماذج والتعليقات).',
        text_en:
          'Users can reply, submit forms, comment, post, and share information (full two-way in SNS; interactive via forms and comments on websites).',
        highlight_ar: 'النماذج والتعليقات تحول الموقع من مجرد عرض إلى تفاعل ثنائي.',
        highlight_en: 'Forms and comments enable two-way interaction on websites.',
        colorVariant: 'emerald',
      },
    ],
    comparison: {
      header1_ar: 'الاتصال أحادي الاتجاه (One-Way)',
      header1_en: 'One-Way Communication',
      header2_ar: 'الاتصال ثنائي الاتجاه (Two-Way)',
      header2_en: 'Two-Way Communication',
      rows: [
        {
          aspect_ar: 'اتجاه تدفق الرسالة',
          aspect_en: 'Direction of Flow',
          col1_ar: 'من المرسِل إلى المتلقي فقط دون رد مباشر',
          col1_en: 'From sender to receiver only, without direct reply',
          col2_ar: 'تبادل متبادل: استجابة، تعليقات، نماذج، ومشاركة',
          col2_en: 'Mutual exchange: replies, comments, forms, and sharing',
        },
        {
          aspect_ar: 'الأمثلة المعتمدة',
          aspect_en: 'Curriculum Examples',
          col1_ar: 'التلفزيون، الراديو، الصحيفة الورقية',
          col1_en: 'TV, Radio, Printed Newspaper',
          col2_ar: 'وسائل التواصل (SNS) + الموقع عبر النماذج والتعليقات',
          col2_en: 'SNS + Websites (via forms, comments, etc.)',
        },
      ],
    },
    analogy_ar:
      'الاتصال أحادي الاتجاه مثل مكبر الصوت في ساحة المدرسة: الجميع يسمع الإعلان لكن لا أحد يرد عليه في اللحظة نفسها. أما ثنائي الاتجاه فمثل مجموعة الفصل التفاعلية: تسأل وتناقش وتعلق فوراً.',
    analogy_en:
      'One-way is like a school loudspeaker: everyone hears the announcement, but nobody can reply through it. Two-way is like an interactive class chat where students ask, comment, and share back.',
    memoryHook_ar: 'احفظها: أحادي = أرسل وبس (تلفزيون/راديو/صحيفة) | ثنائي = أرسل واستقبل (SNS + نماذج الموقع).',
    memoryHook_en: 'Memory Hook: 1-Way = Broadcast only (TV/Radio/Print) | 2-Way = Reply & Share (SNS + Web Forms).',
    ifAsked_ar: 'إذا سألك: ما المقصود بالاتصال ثنائي الاتجاه في الوسائط الرقمية؟ ← إمكانية استجابة المستخدمين ومشاركتهم عبر النماذج والتعليقات أو النشر والمشاركة.',
    ifAsked_en: 'If asked: What is two-way communication? → Users can respond and share via forms, comments, or posting.',
    examTraps_ar: [
      'تنبيه: الموقع الإلكتروني في أساسه أحادي الاتجاه عند قراءة المحتوى، لكنه يدعم التفاعل ثنائي الاتجاه عبر النماذج والتعليقات.',
    ],
    examTraps_en: [
      'Trap: Websites are basically one-way for reading pages, BUT support two-way interaction through forms and comments.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: الوسائط التقليدية (TV / Radio / Newspaper) أحادية الاتجاه؛ بينما SNS ثنائي الاتجاه، والموقع يدعم التفاعل الثنائي عبر النماذج والتعليقات.',
    goldenRule_en: 'Golden Rule: Traditional media (TV, Radio, Print) are one-way; SNS is two-way; Websites enable two-way interaction via forms and comments.',
    checkQuestion_ar: 'سؤال سريع: كيف يوفّر الموقع الإلكتروني اتصالاً ثنائي الاتجاه مع الزوار؟',
    checkQuestion_en: 'Quick Check: How does a website provide two-way interaction with visitors?',
    checkAnswer_ar: 'من خلال النماذج (Forms) والتعليقات (Comments) التي تتيح للمستخدم الاستجابة وإرسال البيانات.',
    checkAnswer_en: 'Through forms and comments that let users respond and submit input.',
  },
  {
    id: 'c4-l1-fc-02',
    cardNumber: 2,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'جدول المقارنة الشامل',
    category_en: 'Master Comparison',
    title_ar: 'مقارنة خصائص الوسائط الخمس المعتمدة في كتاب الوزارة',
    title_en: 'Comparing the Five Media Types in the Ministry Textbook',
    summary_ar:
      'يقارن كتاب الوزارة بين 5 وسائط رئيسية: التلفزيون، الراديو، الصحيفة، الموقع الإلكتروني، ووسائل التواصل الاجتماعي من حيث نوع المعلومات المنقولة وخصائص الاتصال.',
    summary_en:
      'The curriculum compares 5 core media: TV, Radio, Newspaper, Website, and SNS across the types of information conveyed and communication characteristics.',
    blocks: [
      {
        tag_ar: 'الوسائط التقليدية (3)',
        tag_en: 'Traditional (3)',
        title_ar: 'تلفزيون · راديو · صحيفة',
        title_en: 'TV · Radio · Newspaper',
        text_ar:
          '• التلفزيون: فيديو + صوت (وصول لملايين في وقت واحد).\n• الراديو: صوت فقط (استماع أثناء التنقل والمهام).\n• الصحيفة: نص + صور (تبقى مادياً وتُقرأ بلا إنترنت).',
        text_en:
          '• TV: Video + audio (reaches many simultaneously).\n• Radio: Audio only (listen almost anywhere alongside tasks).\n• Newspaper: Text + images (physical copy; readable offline).',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'الوسائط الرقمية (2)',
        tag_en: 'Digital (2)',
        title_ar: 'الموقع الإلكتروني · SNS',
        title_en: 'Website · SNS',
        text_ar:
          '• الموقع: نص + صور + فيديو + صوت (محتوى متنوع وتحديث في أي وقت + نماذج).\n• SNS: نص + صور + فيديو + صوت (أسرع انتشار ومشاركة ثنائية الاتجاه).',
        text_en:
          '• Website: Text + images + video + audio (diverse, updatable anytime, forms/comments).\n• SNS: Text + images + video + audio (fastest rapid spread, two-way sharing).',
        colorVariant: 'violet',
      },
    ],
    multiComparison: {
      title_ar: 'جدول مقارنة الوسائط الخمس (كتاب الوزارة ص 76)',
      title_en: 'Five-Media Comparison Matrix (Textbook p. 76)',
      headers_ar: ['الوسيلة', 'المعلومات المنقولة', 'أهم الخصائص'],
      headers_en: ['Medium', 'Information Conveyed', 'Key Characteristics'],
      rows: [
        {
          cells_ar: ['التلفزيون (TV)', 'فيديو + صوت', 'يصل لعدد كبير في آن واحد، يخاطب السمع والبصر، أحادي الاتجاه'],
          cells_en: ['TV', 'Video + audio', 'Reaches many simultaneously; sight & hearing; one-way'],
        },
        {
          cells_ar: ['الراديو (Radio)', 'صوت فقط', 'يخاطب السمع فقط، يُستمع إليه أثناء التنقل ومهام أخرى، أحادي الاتجاه'],
          cells_en: ['Radio', 'Audio only', 'Hearing only; received almost anywhere during tasks; one-way'],
        },
        {
          cells_ar: ['الصحيفة (Newspaper)', 'نصوص + صور', 'تبقى مادياً كوسيلة مطبوعة، تُقرأ بدون إنترنت، أحادية الاتجاه'],
          cells_en: ['Newspaper', 'Text + images', 'Remains physically printed; readable without Internet; one-way'],
        },
        {
          cells_ar: ['الموقع الإلكتروني', 'نصوص + صور + فيديو + صوت', 'تنوع وتحديث فوري؛ أساسي أحادي لكن التفاعل ثنائي بالنماذج والتعليقات'],
          cells_en: ['Website', 'Text + images + video + audio', 'Diverse & updatable anytime; one-way base + two-way via forms/comments'],
        },
        {
          cells_ar: ['وسائل التواصل (SNS)', 'نصوص + صور + فيديو + صوت', 'فعالة جداً في الانتشار السريع؛ ينشر المستخدمون ويشاركون؛ ثنائية الاتجاه'],
          cells_en: ['SNS', 'Text + images + video + audio', 'Highly effective for rapid spread; users post & share; two-way'],
        },
      ],
    },
    visualImage: {
      src: '/images/ch4/ch4_l1_media_comparison.svg',
      caption_ar: 'خريطة مقارنة الوسائط الخمسة: أحادي الاتجاه مقابل ثنائي الاتجاه',
      caption_en: '5 Media Types Visual Map: One-Way vs Two-Way',
    },
    analogy_ar:
      'تخيل الخمس وسائط كوسائل السفر: التلفزيون طائرة ركاب عملاقة (توصل الرسالة لملايين مرة واحدة)، الراديو سماعة أذن في سيارتك، الصحيفة كتاب في حقيبتك بلا إنترنت، الموقع مكتبة منظمة مفتوحة 24 ساعة، وSNS خبر ينتشر في ساحة المدرسة خلال دقائق!',
    analogy_en:
      'Think of the 5 media like transport: TV is a jumbo jet (millions at once), Radio is car audio on the move, Newspaper is a book in your bag offline, Website is a 24/7 organized library, and SNS is word spreading across campus in minutes!',
    memoryHook_ar: 'احفظ نوع المعلومات: الراديو=صوت | الصحيفة=نص+صور | التلفزيون=فيديو+صوت | الموقع وSNS=الكل (4 أنواع).',
    memoryHook_en: 'Data Rule: Radio=Audio | Newspaper=Text+Images | TV=Video+Audio | Website & SNS=All 4.',
    ifAsked_ar: 'إذا سألك: ما الوسيلة التي تبقى موجودة مادياً وتُقرأ دون إنترنت؟ ← الصحيفة المطبوعة.',
    ifAsked_en: 'If asked: Which medium remains physically printed and works without Internet? → Newspaper.',
    goldenRule_ar: 'القاعدة الذهبية: الموقع وSNS يجمعان كل أنواع الوسائط (نص، صورة، فيديو، صوت)، لكن SNS أسرع في الانتشار والمشاركة بينما الموقع أعمق في التنظيم.',
    goldenRule_en: 'Golden Rule: Website & SNS combine all 4 media types; SNS excels at rapid spread, while Websites excel at organized depth.',
    checkQuestion_ar: 'سؤال سريع: أي وسيلتين تنقلان (نصوص + صور + فيديو + صوت) معاً؟',
    checkQuestion_en: 'Quick Check: Which two media convey all four formats (text, images, video, and audio)?',
    checkAnswer_ar: 'الموقع الإلكتروني (Website) ووسائل التواصل الاجتماعي (SNS).',
    checkAnswer_en: 'Websites and Social Networking Services (SNS).',
  },
  {
    id: 'c4-l1-fc-03',
    cardNumber: 3,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'تفصيل الوسائط التقليدية',
    category_en: 'Traditional Media',
    title_ar: 'خصائص التلفزيون والراديو والصحيفة (نقاط القوة والقيود)',
    title_en: 'Deep Dive: TV, Radio, and Newspaper Characteristics',
    summary_ar:
      'رغم انتشار الإنترنت، لا تزال الوسائط التقليدية ضرورية في المواقف العملية؛ لأن لكل منها ميزة لا تعوضها الشبكة وحدها.',
    summary_en:
      'Even in the digital era, traditional media remain vital because each solves a reach or access problem that online channels alone may miss.',
    blocks: [
      {
        tag_ar: 'التلفزيون (TV)',
        tag_en: 'Television',
        title_ar: 'فيديو + صوت لجمهور ضخم',
        title_en: 'Mass Video + Audio',
        text_ar:
          'يخاطب حاستي السمع والبصر معاً ويصل لعدد هائل من الناس في نفس اللحظة، لكنه أحادي الاتجاه ولا يسمح برد المشاهد عبره.',
        text_en:
          'Appeals to sight and hearing simultaneously and reaches millions at once, though strictly one-way from sender to receiver.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'الراديو (Radio)',
        tag_en: 'Radio',
        title_ar: 'رفيق التنقل والعمل',
        title_en: 'Audio on the Move',
        text_ar:
          'ينقل الصوت فقط، وميزته الكبرى إمكانية الاستماع إليه في أي مكان تقريباً وأثناء أداء مهام أخرى (مثل القيادة أو العمل)، لكنه أحادي الاتجاه وبلا صور.',
        text_en:
          'Conveys audio only; can be received almost anywhere alongside other tasks (driving, chores), though one-way and without visuals.',
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'الصحيفة (Newspaper)',
        tag_en: 'Newspaper',
        title_ar: 'أثر مادي بلا إنترنت',
        title_en: 'Tangible & Offline',
        text_ar:
          'تجمع النصوص والصور وتبقى كنسخة مطبوعة ملموسة يمكن قراءتها في أي وقت دون اتصال بالإنترنت، ما يجعلها حيوية لمن لا يملكون إنترنت منزلياً.',
        text_en:
          'Combines text and images as a physical print medium readable without Internet access—crucial for audiences without home connectivity.',
        colorVariant: 'slate',
      },
    ],
    analogy_ar:
      'أثناء قيادة السيارة لا تستطيع قراءة موقع أو صحيفة، هنا يفوز الراديو! وإذا أردت أن يشاهد كل بيت في الدولة إعلاناً في نفس الثانية، يفوز التلفزيون! وإذا أردت وصول الإعلان لجدك بدون إنترنت، تفوز الصحيفة أو الملصق المطبوع.',
    analogy_en:
      'While driving, you cannot read a website—Radio wins! To reach millions of living rooms at once—TV wins! To reach a household with no home Internet—Newspaper/print wins!',
    memoryHook_ar: 'تلفزيون = عين + أذن (ملايين) | راديو = أذن فقط (أثناء التنقل) | صحيفة = ورق مادي (بلا نت).',
    memoryHook_en: 'TV = Sight+Sound (millions) | Radio = Ear only (multitasking) | Newspaper = Physical print (offline).',
    ifAsked_ar: 'إذا سألك: قارن بين التلفزيون والراديو من حيث المعلومات والاتصال ← التلفزيون (فيديو+صوت للسمع والبصر)، الراديو (صوت فقط للسمع وأثناء التنقل)، وكلاهما أحادي الاتجاه.',
    ifAsked_en: 'If asked: Compare TV vs. Radio → TV sends video+audio (sight & hearing); Radio sends audio only (listen while doing other tasks); both are one-way.',
    examTraps_ar: [
      'خطأ شائع: اختيار "الصحيفة سريعة في الانتشار الفيروسي" — الصحيح: SNS هي الأسرع في الانتشار عبر التناقل والمشاركة.',
    ],
    examTraps_en: [
      'Common Trap: Claiming newspapers spread rapidly virally—SNS is the fastest for rapid viral sharing.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: للوصول إلى عائلات لا تملك اتصالاً منزلياً بالإنترنت، الوسائط التقليدية (الصحيفة المطبوعة، الراديو، التلفزيون) أو الملصقات هي الحل العملي.',
    goldenRule_en: 'Golden Rule: To reach families without home Internet, traditional offline-accessible media (newspapers, radio, TV) are essential.',
    checkQuestion_ar: 'سؤال سريع: ما الميزة العملية للراديو التي تجعله مناسباً لمن يؤدي عملاً آخر؟',
    checkQuestion_en: 'Quick Check: What practical strength makes radio suitable while performing other tasks?',
    checkAnswer_ar: 'أنه يعتمد على الصوت فقط (يخاطب السمع)، ويمكن الاستماع إليه في أي مكان تقريباً أثناء التنقل أو أداء مهام أخرى.',
    checkAnswer_en: 'It uses audio only (appeals to hearing) and can be listened to almost anywhere alongside other tasks.',
  },
  {
    id: 'c4-l1-fc-04',
    cardNumber: 4,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'نقاط قوة المواقع',
    category_en: 'Website Strengths',
    title_ar: 'نقاط القوة الخمس للمواقع الإلكترونية (Strengths of Websites)',
    title_en: 'The Five Strengths of Websites',
    summary_ar:
      'يحدد كتاب الوزارة 5 نقاط قوة رئيسية تجعل الموقع الإلكتروني المرجع الأساسي للمعلومات التفصيلية والخدمات الرقمية.',
    summary_en:
      'The Ministry textbook lists 5 key strengths that make websites the central hub for detailed information and online services.',
    blocks: [
      {
        tag_ar: 'القوة 1 و 2',
        tag_en: 'Strengths 1 & 2',
        title_ar: '1. تنوع الوسائط  ·  2. التحديث في أي وقت',
        title_en: '1. Diverse Media  ·  2. Anytime Updates',
        text_ar:
          '① يمكن دمج النصوص والصور والفيديو معاً في عرض واحد.\n② يمكن تحديث المعلومات وتصحيحها في أي وقت فوراً دون انتظار طباعة جديدة.',
        text_en:
          '① Diverse information (text, images, video) can be combined.\n② Content can be updated at any time without reprinting.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'القوة 3 و 4',
        tag_en: 'Strengths 3 & 4',
        title_ar: '3. وصول عالمي  ·  4. تفاعل ثنائي الاتجاه',
        title_en: '3. Global Reach  ·  4. Two-Way Interaction',
        text_ar:
          '③ يمكن الوصول إليه من أي مكان في العالم تقريباً.\n④ التفاعل ثنائي الاتجاه مع المستخدمين ممكن عبر النماذج والتعليقات.',
        text_en:
          '③ Accessible from almost anywhere in the world.\n④ Two-way interaction with users is possible via forms and comments.',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'القوة 5',
        tag_en: 'Strength 5',
        title_ar: '5. متصفح فقط بلا تثبيت',
        title_en: '5. Browser-Only (No Install)',
        text_ar:
          '⑤ يمكن استخدامه بمجرد وجود متصفح ويب فقط؛ لا حاجة لتثبيت تطبيق مخصص على جهاز المستخدم.',
        text_en:
          '⑤ Can be used with just a web browser; no dedicated app installation is required.',
        colorVariant: 'violet',
      },
    ],
    analogy_ar:
      'الموقع الإلكتروني مثل متجر رئيسي أنيق مفتوح للزوار من كل العالم: يعرض صوراً وفيديوهات ونصوصاً، يغيّر أسعاره وعروضه في ثانية، يأخذ طلباتك عبر استمارة، وتدخله من أي متصفح بدون تحميل برنامج خاص.',
    analogy_en:
      'A website is like a global flagship showroom: it displays text, photos, and videos, updates prices in seconds, collects orders via forms, and opens in any browser without installing software.',
    memoryHook_ar: 'احفظ الـ 5 قوى بكلمة (تتوعم): تنوع وسائط + تحديث فوري + وصول عالمي + عائد تفاعل ثنائي + متصفح بلا تثبيت.',
    memoryHook_en: 'Remember the 5 Strengths (D-U-G-T-B): Diverse, Updatable, Global, Two-way forms, Browser-only.',
    ifAsked_ar: 'إذا سألك: اشرح نقاط القوة الخمس للمواقع الإلكترونية ← اذكر: (1) دمج نصوص وصور وفيديو، (2) تحديث أي وقت، (3) وصول عالمي، (4) تفاعل بالنماذج والتعليقات، (5) يعمل بالمتصفح بلا تثبيت.',
    ifAsked_en: 'If asked: Explain the 5 strengths of websites → Diverse media, anytime updates, global access, two-way forms/comments, browser-only.',
    goldenRule_ar: 'القاعدة الذهبية: الموقع الإلكتروني غير محدود الحجم ويمكن تحديثه في أي وقت وتشغيله من أي متصفح دون تثبيت تطبيق.',
    goldenRule_en: 'Golden Rule: Websites have no volume limit, update anytime, and run in any browser with zero installation.',
    checkQuestion_ar: 'سؤال سريع: هل يحتاج الزائر إلى تثبيت تطبيق مخصص لاستخدام الموقع الإلكتروني؟',
    checkQuestion_en: 'Quick Check: Does a user need to install dedicated software to use a website?',
    checkAnswer_ar: 'لا؛ يكفي وجود متصفح ويب فقط (وهذه إحدى نقاط القوة الخمس للمواقع).',
    checkAnswer_en: 'No; only a web browser is required (one of the 5 key strengths of websites).',
  },
  {
    id: 'c4-l1-fc-05',
    cardNumber: 5,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'قيود وحدود المواقع',
    category_en: 'Website Constraints',
    title_ar: 'القيود الثلاثة للمواقع الإلكترونية (Constraints of Websites)',
    title_en: 'The Three Constraints of Websites',
    summary_ar:
      'رغم قوة المواقع الإلكترونية، يوضح كتاب الوزارة 3 قيود أساسية يجب على المصمم والمؤسسة مراعاتها عند التخطيط.',
    summary_en:
      'Despite their strengths, websites have 3 core constraints that teams must account for when planning communication.',
    blocks: [
      {
        tag_ar: 'القيد 1',
        tag_en: 'Constraint 1',
        title_ar: '1. يتطلب اتصالاً بالإنترنت عادةً',
        title_en: '1. Requires Internet Connection',
        text_ar:
          'لا يمكن تصفح الموقع عادةً بدون اتصال بالإنترنت (إلا إذا كانت الصفحة مخزنة مؤقتاً Cached).',
        text_en:
          'Normally requires an Internet connection to view (unless the page is cached).',
        colorVariant: 'rose',
      },
      {
        tag_ar: 'القيد 2',
        tag_en: 'Constraint 2',
        title_ar: '2. وسيلة سلبية (يجب أن يبحث المستخدم عنها)',
        title_en: '2. Users Must Actively Access It',
        text_ar:
          'المعلومات لا تصل للمستخدم تلقائياً؛ غالباً يجب أن يفتح المستخدم الموقع أو يبحث عنه (ما لم تتوفر إشعارات).',
        text_en:
          'Information does not reach users unless they actively visit or open the site (unless notifications are set up).',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'القيد 3',
        tag_en: 'Constraint 3',
        title_ar: '3. تفاوت العرض والسرعة',
        title_en: '3. Device & Network Variance',
        text_ar:
          'قد يختلف شكل العرض وسرعة التحميل تبعاً لجهاز المستخدم (هاتف/حاسوب) وجودة شبكة الاتصال لديه.',
        text_en:
          'Display appearance and loading speed may differ depending on the user’s device and network environment.',
        colorVariant: 'slate',
      },
    ],
    analogy_ar:
      'الموقع الإلكتروني مثل مكتبة رائعة في وسط المدينة: لا يمكنك دخولها إذا انقطع الطريق (الإنترنت)، وهي لن تطرق بابك بنفسها بل عليك الذهاب إليها (الوصول النشط)، وتجربتك فيها تعتمد على سرعة سيارتك (الجهاز والشبكة).',
    analogy_en:
      'A website is like a great downtown library: you cannot enter if the road (Internet) is out, it won’t knock on your door unless you visit it, and your experience depends on your vehicle (device & network speed).',
    memoryHook_ar: 'القيود الـ 3 (شـ - بـ - جـ): شبكة إنترنت + بحث نشط من المستخدم + جهاز وسرعة مختلفان.',
    memoryHook_en: '3 Constraints (I-A-D): Internet needed + Active visit required + Device/network variance.',
    ifAsked_ar: 'إذا سألك: لماذا قد لا يكفي الموقع الإلكتروني وحده لمؤسسة تخاطب عائلات بلا إنترنت منزلي؟ ← لأن الموقع يتطلب اتصالاً بالإنترنت ولا تصل معلوماته إلا لمن يفتحه بنشاط.',
    ifAsked_en: 'If asked: Why might a website fail as the main channel for families without home Internet? → Because it normally requires an Internet connection and users must actively access it.',
    examTraps_ar: [
      'انتبه: الموقع "يصل تلقائياً لكل الناس بدون فتحه" ← عبارة خاطئة! الصحيح أنه لا يصل للمستخدمين إلا إذا بادروا بزيارته.',
    ],
    examTraps_en: [
      'Trap: "Websites automatically push info to everyone without visiting" is FALSE—users must actively access it.',
    ],
    goldenRule_ar: 'القاعدة الذهبية: قيود الموقع الثلاثة هي: (1) الحاجة للإنترنت، (2) لا يصل إلا لمن يزوره بنشاط، (3) اختلاف العرض والسرعة باختلاف الجهاز والشبكة.',
    goldenRule_en: 'Golden Rule: Website constraints are (1) Internet required, (2) active user visit needed, (3) device/network display & speed differences.',
    checkQuestion_ar: 'سؤال سريع: ما الحالتان اللتان تجعلان المستخدم لا يرى محتوى موقعك رغم وجوده على الإنترنت؟',
    checkQuestion_en: 'Quick Check: State two reasons a user might miss your website’s info even though it is online.',
    checkAnswer_ar: '1) عدم توفر اتصال بالإنترنت لديه. 2) أنه لم يبادر بفتح الموقع أو البحث عنه (لأن الموقع لا يصل تلقائياً).',
    checkAnswer_en: '1) Lack of Internet connection. 2) The user did not actively visit/open the site.',
  },
  {
    id: 'c4-l1-fc-06',
    cardNumber: 6,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'الاختيار حسب الغرض',
    category_en: 'Purpose-Based Selection',
    title_ar: 'اختيار الوسيلة المناسبة حسب الغرض والجمهور المستهدف',
    title_en: 'Choosing the Right Medium by Purpose & Target Audience',
    summary_ar:
      'لا توجد وسيلة واحدة مثالية لكل شيء! يعتمد الاختيار الصحيح على: الغرض من الرسالة، الجمهور المستهدف، والموارد المتاحة.',
    summary_en:
      'No single medium is best for everything. Smart selection depends on your purpose, target audience, and available resources.',
    blocks: [
      {
        tag_ar: 'إعلام كثيرين معاً',
        tag_en: 'Wide Reach',
        title_ar: 'التلفزيون أو إعلانات SNS',
        title_en: 'TV / SNS Ads',
        text_ar:
          'السبب: نطاق وصول واسع جداً يتيح إعلام عدد كبير من الناس في آنٍ واحد (مثل فيديو إعلاني لمنتج جديد).',
        text_en:
          'Reason: Wide reach lets you inform a large audience simultaneously (e.g., video promo for a new product).',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'معلومات تفصيلية',
        tag_en: 'Full Detail',
        title_ar: 'الموقع الإلكتروني (Website)',
        title_en: 'Website',
        text_ar:
          'السبب: لا يوجد حد لحجم المعلومات ويمكن تنظيمها في صفحات وأقسام ومشاهدتها في أي وقت (مثل مواصفات منتج وطريقة استخدامه).',
        text_en:
          'Reason: No limit on information volume; organized into pages/sections and viewable anytime (e.g., full product specs).',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'توصيل مباشر لفرد',
        tag_en: 'Direct Delivery',
        title_ar: 'البريد الإلكتروني / الرسائل المباشرة',
        title_en: 'Email / Direct Messages',
        text_ar:
          'السبب: إرسال مخصص وفردي لأشخاص محددين (مثل إرسال معلومات حملة ترويجية للعملاء الحاليين).',
        text_en:
          'Reason: Can be delivered individually to specific people (e.g., sending a promo campaign to existing customers).',
        colorVariant: 'amber',
      },
      {
        tag_ar: 'انتشار بالتناقل',
        tag_en: 'Word of Mouth',
        title_ar: 'وسائل التواصل الاجتماعي (SNS)',
        title_en: 'SNS',
        text_ar:
          'السبب: يستطيع المستخدمون مشاركة المعلومات ونشرها طوعاً بسرعة فائقة بين أصدقائهم.',
        text_en:
          'Reason: Users voluntarily share and spread information rapidly by word of mouth.',
        colorVariant: 'violet',
      },
    ],
    multiComparison: {
      title_ar: 'مصفوفة اختيار الوسيلة حسب الغرض (كتاب الوزارة ص 77)',
      title_en: 'Purpose-to-Medium Matrix (Textbook p. 77)',
      headers_ar: ['الغرض', 'الوسيلة الأنسب', 'السبب'],
      headers_en: ['Purpose', 'Suitable Media', 'Reason'],
      rows: [
        {
          cells_ar: ['إعلام كثيرين في آن واحد', 'التلفزيون، إعلانات SNS', 'وصول واسع (Wide reach)'],
          cells_en: ['Inform many at once', 'TV, SNS ads', 'Wide reach'],
        },
        {
          cells_ar: ['تقديم معلومات تفصيلية', 'الموقع الإلكتروني', 'لا حد لحجم المعلومات وتُشاهد بأي وقت'],
          cells_en: ['Provide detailed info', 'Website', 'No volume limit; viewable anytime'],
        },
        {
          cells_ar: ['توصيل مباشر لأشخاص محددين', 'البريد الإلكتروني، الرسائل المباشرة', 'يصل بشكل فردي ومخصص'],
          cells_en: ['Deliver directly to specific people', 'Email, Direct messages', 'Delivered individually'],
        },
        {
          cells_ar: ['الانتشار بالتناقل الشفهي', 'وسائل التواصل (SNS)', 'يشارك المستخدمون المحتوى طوعاً بسرعة'],
          cells_en: ['Spread by word of mouth', 'SNS', 'Users voluntarily share & spread'],
        },
      ],
    },
    analogy_ar:
      'لا تستخدم مكبر صوت لإرسال رسالة سرية لصديق واحد (استخدم Email/DM)، ولا تكتب رواية كاملة في لوحة إعلانية على الطريق (استخدم Website)، بل اختر الأداة المناسبة للمهمة!',
    analogy_en:
      'You wouldn’t use a megaphone to tell one friend a secret (use Email/DM), nor print a full manual on a highway billboard (use a Website)—match the tool to the job!',
    memoryHook_ar: 'انتشار واسع = TV | تفاصيل بلا حدود = Website | شخص محدد = Email/DM | مشاركة سريعة = SNS.',
    memoryHook_en: 'Wide = TV | Deep = Website | Direct = Email/DM | Viral = SNS.',
    ifAsked_ar: 'إذا سألك: ما الوسيلة الأنسب لتقديم مواصفات تفصيلية لمنتج بحيث تُشاهد في أي وقت؟ ← الموقع الإلكتروني.',
    ifAsked_en: 'If asked: Best medium to make detailed product specs viewable anytime? → Website.',
    goldenRule_ar: 'القاعدة الذهبية: اختيار الوسيلة يعتمد على الغرض + الجمهور المستهدف + الموارد المتاحة، ولا توجد وسيلة واحدة تصلح لجميع الأغراض.',
    goldenRule_en: 'Golden Rule: Media choice depends on purpose, target audience, and resources—no single medium fits every goal.',
    checkQuestion_ar: 'سؤال سريع: تريد شركة إرسال عرض خاص لعملائها الحاليين فقط بشكل فردي؛ ما الوسيلة الأنسب؟',
    checkQuestion_en: 'Quick Check: A company wants to send a promo directly to existing customers individually. Which medium fits best?',
    checkAnswer_ar: 'البريد الإلكتروني (Email) أو الرسائل المباشرة (Direct Messages)؛ لأنها تُرسل بشكل فردي ومباشر لأشخاص محددين.',
    checkAnswer_en: 'Email or Direct Messages, because they deliver information individually to specific people.',
  },
  {
    id: 'c4-l1-fc-07',
    cardNumber: 7,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'التطبيق العملي',
    category_en: 'Cross-Media Strategy',
    title_ar: 'الجمع بين عدة وسائط (Combining Multiple Media)',
    title_en: 'Combining Multiple Media in Real Campaigns',
    summary_ar:
      'في الواقع العملي نادراً ما تعتمد المؤسسات على وسيلة واحدة فقط؛ بل تدمج أكثر من وسيلة بحيث تغطي كل وسيلة قيود الأخرى.',
    summary_en:
      'In practice, organizations rarely rely on a single medium; they combine several media so each covers the others’ weaknesses.',
    blocks: [
      {
        tag_ar: 'مثال كتاب الوزارة',
        tag_en: 'Curriculum Example',
        title_ar: 'تلفزيون ← موقع ← SNS',
        title_en: 'TV → Website → SNS',
        text_ar:
          'إعلان تلفزيوني يجذب الملايين ويوجههم لزيارة الموقع الإلكتروني للحصول على التفاصيل، والموقع يشجعهم على مشاركة الخبر عبر SNS.',
        text_en:
          'A TV commercial reaches millions and directs them to a website for full details, and the website encourages sharing via SNS.',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'سيناريو بدون إنترنت',
        tag_en: 'Low-Connectivity Case',
        title_ar: 'مراعاة غير المتصلين بالإنترنت',
        title_en: 'Reaching Offline Audiences',
        text_ar:
          'إذا كان الجمهور يضم عائلات بلا إنترنت منزلي (كما في مشروع المكتبة أو المستشفى)، ندمج ملصقات/صحف أو راديو محلي مع الموقع وSNS.',
        text_en:
          'When an audience includes families with no home Internet (library/clinic tasks), combine printed posters/newspapers or local radio with the website & SNS.',
        colorVariant: 'emerald',
      },
    ],
    visualImage: {
      src: '/images/ch4/ch4_l1_media_mix.svg',
      caption_ar: 'كيف تتكامل الوسائط: التلفزيون للانتشار، الموقع للتفاصيل، وSNS للمشاركة',
      caption_en: 'Cross-Media Flow: TV for reach, Website for depth, SNS for sharing',
    },
    analogy_ar:
      'فريق كرة القدم لا يلعب بـ 11 حارس مرمى! التلفزيون هو المهاجم السريع، الموقع هو صانع الألعاب المليء بالتفاصيل، وSNS هو الجناح الذي ينشر الهجمة في كل الملعب.',
    analogy_en:
      'A football team doesn’t play 11 goalkeepers! TV is the wide striker, Website is the detail-rich playmaker, and SNS spreads the play across the field.',
    memoryHook_ar: 'الجمع بين الوسائط = كل وسيلة تعمل ما تتقنه (انتشار + عمق + مشاركة).',
    memoryHook_en: 'Media Mix = Each medium does what it does best (Reach + Depth + Sharing).',
    ifAsked_ar: 'إذا سألك: لماذا تجمع المؤسسات بين التلفزيون والموقع وSNS معاً؟ ← لتحقيق الوصول الواسع (TV) + العمق التفصيلي الدائم (Website) + الانتشار بالتناقل (SNS).',
    ifAsked_en: 'If asked: Why combine TV, Website, and SNS? → To achieve wide reach (TV), detailed info anytime (Website), and viral sharing (SNS).',
    goldenRule_ar: 'القاعدة الذهبية: دمج الوسائط يجعل كل وسيلة تعوّض قيود الأخرى وتصل لمختلف شرائح الجمهور.',
    goldenRule_en: 'Golden Rule: Combining media lets each channel compensate for the others’ constraints and reach diverse audiences.',
    checkQuestion_ar: 'سؤال سريع: مستشفى يريد إعلام أكبر عدد من الناس بمواعيد العمل الجديدة مع إتاحة طرح الأسئلة؛ أي وسيلتين يدمج؟',
    checkQuestion_en: 'Quick Check: A hospital wants to inform many people quickly about new hours AND let them ask questions. Which two media should it combine?',
    checkAnswer_ar: 'التلفزيون أو الراديو/SNS للوصول السريع لجمهور كبير، والموقع الإلكتروني (عبر النماذج) أو SNS لإتاحة التفاعل وطرح الأسئلة.',
    checkAnswer_en: 'TV/Radio/SNS ads for fast wide reach, paired with a Website (forms) or SNS for two-way questions.',
  },
  {
    id: 'c4-l1-fc-08',
    cardNumber: 8,
    lesson: '4-1',
    lessonName_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    lessonName_en: 'Lesson 4-1: Types and Characteristics of Media',
    category_ar: 'مختبر تفاعلي',
    category_en: 'Interactive Lab',
    title_ar: 'مختبر مطابقة الوسائط التفاعلي (Media Matchmaker & Mixer)',
    title_en: 'Interactive Lab: Media Matchmaker & Mixer',
    summary_ar:
      'جرّب بنفسك مقارنة الوسائط الخمس واختبار اختيار الوسيلة أو المزيج الأنسب لسيناريوهات الوزارة العملية.',
    summary_en:
      'Experiment interactively with the 5 media types and test which medium or combination wins across Ministry scenarios.',
    blocks: [
      {
        tag_ar: 'تدريب عملي',
        tag_en: 'Hands-on',
        title_ar: 'اختبر فهمك قبل الانتقال للتدريبات',
        title_en: 'Test Your Intuition Live',
        text_ar:
          'اضغط على كل وسيلة لاستعراض خصائصها، ثم انتقل لتبويب «مُطابق الأهداف» لتجربة سيناريوهات الامتحان العملية.',
        text_en:
          'Click any medium to inspect its traits, then switch to Purpose Matchmaker to test real exam scenarios.',
        colorVariant: 'cyan',
      },
    ],
    interactiveLabId: 'media-mixer',
    analogy_ar: 'تخيل نفسك مستشار الإعلام للمدرسة أو المستشفى: اختر المزيج الذي يغطي كل شرائح الجمهور.',
    analogy_en: 'Step into the shoes of a media planner: pick the mix that leaves no audience behind.',
    memoryHook_ar: 'اسأل نفسك دائماً: هل الهدف وصول واسع، تفاصيل، رسالة فردية، أم انتشار سريع؟',
    memoryHook_en: 'Always ask: Is the goal wide reach, full detail, direct message, or word-of-mouth?',
    ifAsked_ar: 'إذا سألك عن خطة إعلامية بميزانية محدودة بدون تلفزيون ← ادمج SNS + الموقع + ملصقات/راديو محلي للوصول لغير المتصلين.',
    ifAsked_en: 'If asked for a budget plan without TV → Combine SNS + Website + local radio/posters for offline groups.',
    goldenRule_ar: 'القاعدة الذهبية: تحليل الهدف والجمهور أولاً يضمن اختيار المزيج الإعلامي الصحيح.',
    goldenRule_en: 'Golden Rule: Analyzing goal + audience first guarantees the right media mix.',
    checkQuestion_ar: 'سؤال سريع: إذا استبعدنا التلفزيون بسبب الميزانية، أي شريحة قد تفوتها حملة تعتمد على SNS والموقع فقط؟',
    checkQuestion_en: 'Quick Check: Without TV, which audience might a Website + SNS-only campaign still miss?',
    checkAnswer_ar: 'الأسر أو الأشخاص الذين لا يملكون اتصالاً بالإنترنت أو حسابات تواصل اجتماعي.',
    checkAnswer_en: 'Families or individuals who do not have Internet access or social media accounts.',
  },
];

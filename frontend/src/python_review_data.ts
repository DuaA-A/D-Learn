// Python Review Flashcards — Egyptian Baccalaureate Grade 11
// Programming & AI Course: Python Basics → Matrices

export interface PythonReviewFlashcard {
  id: string;
  cardNumber: number;
  topic: 'basics' | 'variables' | 'datatypes' | 'operators' | 'control_flow' | 'functions' | 'lists' | '2d_lists' | 'matrices';
  topicName_ar: string;
  topicName_en: string;
  category_ar: string;
  category_en: string;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  blocks: {
    tag_ar: string;
    tag_en: string;
    title_ar: string;
    title_en: string;
    text_ar: string;
    text_en: string;
    code?: string;
    highlight_ar?: string;
    highlight_en?: string;
    colorVariant?: 'blue' | 'emerald' | 'violet' | 'amber' | 'rose' | 'cyan' | 'slate';
  }[];
  comparison?: {
    header1_ar: string;
    header1_en: string;
    header2_ar: string;
    header2_en: string;
    rows: {
      aspect_ar: string;
      aspect_en: string;
      col1_ar: string;
      col1_en: string;
      col2_ar: string;
      col2_en: string;
    }[];
  };
  goldenRule_ar: string;
  goldenRule_en: string;
  checkQuestion_ar: string;
  checkQuestion_en: string;
  checkAnswer_ar: string;
  checkAnswer_en: string;
}

export const PYTHON_TOPICS = [
  { id: 'basics', name_ar: 'أساسيات Python', name_en: 'Python Basics', color: 'blue' },
  { id: 'variables', name_ar: 'المتغيرات وأنواع البيانات', name_en: 'Variables & Data Types', color: 'emerald' },
  { id: 'datatypes', name_ar: 'أنواع البيانات', name_en: 'Data Types', color: 'emerald' },
  { id: 'operators', name_ar: 'العمليات الحسابية والمنطقية', name_en: 'Operators', color: 'amber' },
  { id: 'control_flow', name_ar: 'التحكم في تدفق البرنامج', name_en: 'Control Flow', color: 'violet' },
  { id: 'functions', name_ar: 'الدوال', name_en: 'Functions', color: 'rose' },
  { id: 'lists', name_ar: 'القوائم (Lists)', name_en: 'Lists', color: 'cyan' },
  { id: '2d_lists', name_ar: 'القوائم ثنائية الأبعاد', name_en: '2D Lists', color: 'slate' },
  { id: 'matrices', name_ar: 'المصفوفات', name_en: 'Matrices', color: 'violet' },
] as const;

export const PYTHON_REVIEW_FLASHCARDS: PythonReviewFlashcard[] = [

  // ─────────────────────────────────────────────────────────────
  // CARD 1 — Python Introduction
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-basics-01',
    cardNumber: 1,
    topic: 'basics',
    topicName_ar: 'أساسيات Python',
    topicName_en: 'Python Basics',
    category_ar: 'مقدمة',
    category_en: 'Introduction',
    title_ar: 'ما هو Python ولماذا نستخدمه؟',
    title_en: 'What is Python and Why Use It?',
    summary_ar: 'Python لغة برمجة عالية المستوى سهلة القراءة والكتابة، وتُستخدم في الذكاء الاصطناعي وتطوير الويب وتحليل البيانات وغير ذلك.',
    summary_en: 'Python is a high-level, easy-to-read programming language used in AI, web development, data analysis, and much more.',
    blocks: [
      {
        tag_ar: 'تعريف',
        tag_en: 'Definition',
        title_ar: 'ما هو Python؟',
        title_en: 'What is Python?',
        text_ar: 'Python لغة برمجة مفسَّرة (Interpreted) عالية المستوى أنشأها Guido van Rossum عام 1991. تتميز بقواعد نحوية بسيطة قريبة من اللغة الإنجليزية، مما يجعلها مثالية للمبتدئين والمحترفين على حدٍّ سواء.',
        text_en: 'Python is a high-level interpreted programming language created by Guido van Rossum in 1991. Its simple, English-like syntax makes it ideal for both beginners and professionals.',
        highlight_ar: 'مفسَّر = يُنفَّذ سطرًا بسطر دون الحاجة إلى تجميع (Compile) مسبق',
        highlight_en: 'Interpreted = executed line by line without prior compilation',
        colorVariant: 'blue',
      },
      {
        tag_ar: 'استخدامات',
        tag_en: 'Use Cases',
        title_ar: 'أين يُستخدم Python؟',
        title_en: 'Where is Python Used?',
        text_ar: 'يُستخدم Python في مجالات واسعة: الذكاء الاصطناعي وتعلم الآلة، تطوير المواقع (Django, Flask)، تحليل البيانات (Pandas, NumPy)، الأتمتة والسكريبتات، وتطوير الألعاب.',
        text_en: 'Python is used across many fields: Artificial Intelligence & Machine Learning, web development (Django, Flask), data analysis (Pandas, NumPy), automation and scripting, and game development.',
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'تشغيل',
        tag_en: 'Running Code',
        title_ar: 'كيف تُشغِّل كود Python؟',
        title_en: 'How to Run Python Code?',
        text_ar: 'يمكنك تشغيل Python بثلاث طرق: (1) الوضع التفاعلي في الـ Terminal بكتابة python، (2) تشغيل ملف .py بالأمر python filename.py، (3) استخدام بيئة مثل VS Code أو IDLE.',
        text_en: 'You can run Python in three ways: (1) Interactive mode in the Terminal by typing python, (2) Run a .py file with python filename.py, (3) Use an IDE like VS Code or IDLE.',
        code: `# Method 1 — Interactive terminal
# >>> print("Hello, World!")
# Hello, World!

# Method 2 — Save as hello.py then run:
# python hello.py

# Simple first program
print("Hello, World!")
print("مرحباً بالعالم")`,
        colorVariant: 'violet',
      },
    ],
    goldenRule_ar: 'Python يقرأ الكود سطرًا بسطر من الأعلى إلى الأسفل — الترتيب مهم!',
    goldenRule_en: 'Python reads code line by line from top to bottom — order matters!',
    checkQuestion_ar: 'ما نوع اللغة Python: مُجمَّعة (Compiled) أم مُفسَّرة (Interpreted)؟',
    checkQuestion_en: 'What type of language is Python: Compiled or Interpreted?',
    checkAnswer_ar: 'مُفسَّرة (Interpreted) — يُنفِّذها المُفسِّر مباشرةً سطرًا بسطر.',
    checkAnswer_en: 'Interpreted — the interpreter executes it directly, line by line.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 2 — print, input, comments, indentation
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-basics-02',
    cardNumber: 2,
    topic: 'basics',
    topicName_ar: 'أساسيات Python',
    topicName_en: 'Python Basics',
    category_ar: 'الأوامر الأساسية',
    category_en: 'Basic Commands',
    title_ar: 'print() و input() والتعليقات والمسافات البادئة',
    title_en: 'print(), input(), Comments & Indentation',
    summary_ar: 'تعلَّم كيف تطبع رسائل، تستقبل إدخال المستخدم، تكتب تعليقات توضيحية، وتستخدم المسافات البادئة الصحيحة.',
    summary_en: 'Learn how to print messages, receive user input, write comments, and use correct indentation.',
    blocks: [
      {
        tag_ar: 'إخراج',
        tag_en: 'Output',
        title_ar: 'دالة print()',
        title_en: 'The print() Function',
        text_ar: 'دالة print() تعرض البيانات على الشاشة. يمكنها طباعة نصوص وأرقام ومتغيرات. يمكن الجمع بين عدة قيم بفاصلة أو استخدام sep و end لتخصيص الفاصل ونهاية السطر.',
        text_en: 'The print() function displays data on screen. It can print text, numbers, and variables. Use commas to combine values, and sep/end to customize the separator and line ending.',
        code: `print("Hello!")                   # طباعة نص
print(42)                        # طباعة رقم
print("Age:", 17)                # قيم متعددة
print("A", "B", sep="-")        # A-B
print("No newline", end=" ")     # بدون سطر جديد
print("same line")`,
        colorVariant: 'blue',
      },
      {
        tag_ar: 'إدخال',
        tag_en: 'Input',
        title_ar: 'دالة input()',
        title_en: 'The input() Function',
        text_ar: 'دالة input() تُوقِف البرنامج وتنتظر أن يكتب المستخدم شيئًا ثم يضغط Enter. تعيد دائمًا نصًّا (str)، لذا إن احتجت رقمًا يجب تحويله باستخدام int() أو float().',
        text_en: 'The input() function pauses the program and waits for the user to type something and press Enter. It always returns a string (str), so if you need a number you must convert it using int() or float().',
        code: `name = input("What is your name? ")
print("Hello,", name)

age = int(input("Enter your age: "))
print("Next year you will be", age + 1)`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'تعليقات ومسافات',
        tag_en: 'Comments & Indentation',
        title_ar: 'التعليقات (#) والمسافات البادئة',
        title_en: 'Comments (#) and Indentation',
        text_ar: 'التعليقات تبدأ بـ # وتُتجاهَل من Python — تُستخدم لشرح الكود. المسافات البادئة (عادةً 4 مسافات أو Tab) إلزامية في Python لتحديد الكتل البرمجية مثل if و for والدوال.',
        text_en: 'Comments start with # and are ignored by Python — used to explain code. Indentation (usually 4 spaces or Tab) is mandatory in Python to define code blocks like if, for, and functions.',
        code: `# هذا تعليق — Python تتجاهله

# المسافة البادئة تحدد الكتلة:
x = 10
if x > 5:
    print("x is greater than 5")  # داخل if
    print("Still inside if")       # داخل if
print("Outside if")                # خارج if

# خطأ شائع:
# if x > 5:
# print("wrong!")  ← IndentationError`,
        highlight_ar: 'خطأ المسافة البادئة (IndentationError) من أكثر الأخطاء شيوعًا — انتبه دائمًا!',
        highlight_en: 'IndentationError is one of the most common errors — always watch your indentation!',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'input() تعيد دائمًا نصًّا (str) — حوِّل إلى int أو float إذا احتجت أرقامًا.',
    goldenRule_en: 'input() always returns a string (str) — convert to int or float when you need numbers.',
    checkQuestion_ar: 'ماذا يطبع هذا الكود؟\nage = input("Age: ")\nprint(age + 1)',
    checkQuestion_en: 'What does this code print?\nage = input("Age: ")\nprint(age + 1)',
    checkAnswer_ar: 'سيحدث خطأ (TypeError) لأن age نص وليس رقمًا — يجب كتابة int(input("Age: "))',
    checkAnswer_en: 'It will raise a TypeError because age is a string, not a number — use int(input("Age: "))',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 3 — Variables
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-variables-03',
    cardNumber: 3,
    topic: 'variables',
    topicName_ar: 'المتغيرات',
    topicName_en: 'Variables',
    category_ar: 'المتغيرات',
    category_en: 'Variables',
    title_ar: 'المتغيرات — التسمية والإسناد والكتابة الديناميكية',
    title_en: 'Variables — Naming, Assignment & Dynamic Typing',
    summary_ar: 'المتغير هو مكان في الذاكرة يحمل اسمًا ويخزّن قيمة. Python يُحدِّد نوع المتغير تلقائيًا عند الإسناد.',
    summary_en: 'A variable is a named memory location that stores a value. Python automatically determines the variable type upon assignment.',
    blocks: [
      {
        tag_ar: 'تعريف',
        tag_en: 'Definition',
        title_ar: 'ما هو المتغير؟',
        title_en: 'What is a Variable?',
        text_ar: 'المتغير صندوق يحمل اسمًا نضع فيه بيانات. في Python لا نُعلن نوع المتغير — نكتب فقط الاسم = القيمة وPython يكتشف النوع تلقائيًا (Typing ديناميكي).',
        text_en: 'A variable is a named box that holds data. In Python we do not declare the type — we just write name = value and Python detects the type automatically (Dynamic Typing).',
        code: `name = "Sara"      # str
age = 17           # int
gpa = 95.5         # float
passed = True      # bool

print(type(name))  # <class 'str'>
print(type(age))   # <class 'int'>`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'قواعد التسمية',
        tag_en: 'Naming Rules',
        title_ar: 'قواعد تسمية المتغيرات',
        title_en: 'Variable Naming Rules',
        text_ar: 'قواعد تسمية المتغيرات في Python:\n• تبدأ بحرف أو شرطة سفلية (_) — ليس رقمًا\n• تحتوي على حروف وأرقام وشرطات سفلية فقط\n• حساسة لحالة الأحرف (name ≠ Name)\n• لا تستخدم الكلمات المحجوزة (if, for, while…)',
        text_en: 'Python variable naming rules:\n• Start with a letter or underscore (_) — not a digit\n• Contain only letters, digits, and underscores\n• Case-sensitive (name ≠ Name)\n• Cannot use reserved keywords (if, for, while…)',
        code: `# ✅ أسماء صحيحة
student_name = "Ali"
_score = 90
score2 = 85

# ❌ أسماء خاطئة
# 2score = 85     ← يبدأ برقم
# my-name = "X"  ← شرطة عادية ممنوعة
# if = 5         ← كلمة محجوزة`,
        colorVariant: 'amber',
      },
      {
        tag_ar: 'الكتابة الديناميكية',
        tag_en: 'Dynamic Typing',
        title_ar: 'Python والكتابة الديناميكية',
        title_en: 'Python and Dynamic Typing',
        text_ar: 'يمكن تغيير نوع المتغير في Python بمجرد إسناد قيمة جديدة. الدالة type() تخبرك بالنوع الحالي.',
        text_en: 'You can change a variable\'s type in Python simply by assigning a new value. The type() function tells you the current type.',
        code: `x = 10
print(type(x))   # <class 'int'>

x = "hello"
print(type(x))   # <class 'str'>

x = 3.14
print(type(x))   # <class 'float'>

# إسناد متعدد في سطر واحد
a, b, c = 1, 2, 3
print(a, b, c)   # 1 2 3`,
        highlight_ar: 'Python يغيّر نوع المتغير ديناميكيًا — لا حاجة لإعادة التعريف',
        highlight_en: 'Python changes variable type dynamically — no need to re-declare',
        colorVariant: 'violet',
      },
    ],
    goldenRule_ar: 'استخدم أسماء واضحة ومعبِّرة للمتغيرات (student_score أفضل من s).',
    goldenRule_en: 'Use clear, descriptive variable names (student_score is better than s).',
    checkQuestion_ar: 'ما القاعدة الخاطئة في أسماء المتغيرات؟ أ) البدء بـ _ ب) استخدام الأرقام في الوسط ج) البدء برقم',
    checkQuestion_en: 'Which naming rule is wrong? a) Starting with _ b) Using digits in the middle c) Starting with a digit',
    checkAnswer_ar: 'ج) البدء برقم — المتغير لا يمكن أن يبدأ برقم.',
    checkAnswer_en: 'c) Starting with a digit — a variable cannot start with a digit.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 4 — Data Types & Type Conversion
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-datatypes-04',
    cardNumber: 4,
    topic: 'datatypes',
    topicName_ar: 'أنواع البيانات',
    topicName_en: 'Data Types',
    category_ar: 'أنواع البيانات الأساسية',
    category_en: 'Basic Data Types',
    title_ar: 'int و float و str و bool — وتحويل الأنواع',
    title_en: 'int, float, str & bool — Type Conversion',
    summary_ar: 'أربعة أنواع بيانات أساسية في Python: الأعداد الصحيحة، الأعداد العشرية، النصوص، والقيم المنطقية.',
    summary_en: 'Four fundamental data types in Python: integers, floats, strings, and booleans.',
    blocks: [
      {
        tag_ar: 'الأنواع الأربعة',
        tag_en: 'The Four Types',
        title_ar: 'أنواع البيانات الأساسية',
        title_en: 'Basic Data Types',
        text_ar: 'int: أعداد صحيحة بلا فاصلة (5, -3, 0)\nfloat: أعداد عشرية (3.14, -0.5)\nstr: نصوص داخل أقواس ("مرحبا", \'hello\')\nbool: قيم منطقية (True أو False فقط)',
        text_en: 'int: whole numbers without decimal (5, -3, 0)\nfloat: decimal numbers (3.14, -0.5)\nstr: text inside quotes ("hello", \'world\')\nbool: logical values (only True or False)',
        code: `age = 17             # int
height = 1.75        # float
name = "Ahmed"       # str
is_student = True    # bool

print(type(age))        # <class 'int'>
print(type(height))     # <class 'float'>
print(type(name))       # <class 'str'>
print(type(is_student)) # <class 'bool'>`,
        colorVariant: 'blue',
      },
      {
        tag_ar: 'تحويل الأنواع',
        tag_en: 'Type Conversion',
        title_ar: 'تحويل بين الأنواع',
        title_en: 'Converting Between Types',
        text_ar: 'يمكن تحويل أنواع البيانات باستخدام دوال التحويل:\n• int() — تحويل إلى صحيح\n• float() — تحويل إلى عشري\n• str() — تحويل إلى نص\n• bool() — تحويل إلى منطقي',
        text_en: 'Convert data types using conversion functions:\n• int() — convert to integer\n• float() — convert to float\n• str() — convert to string\n• bool() — convert to boolean',
        code: `# str → int
num_str = "42"
num = int(num_str)
print(num + 8)       # 50

# int → float
x = float(7)
print(x)             # 7.0

# number → str
score = 95
message = "Score: " + str(score)
print(message)       # Score: 95

# int → bool  (0 = False, غير صفر = True)
print(bool(0))       # False
print(bool(5))       # True`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'أخطاء التحويل',
        tag_en: 'Conversion Errors',
        title_ar: 'أخطاء شائعة في التحويل',
        title_en: 'Common Conversion Errors',
        text_ar: 'لا يمكن تحويل كل نص إلى رقم — إذا كان النص لا يحتوي على رقم سيحدث ValueError. دائمًا تحقق من صحة المدخلات قبل التحويل.',
        text_en: 'Not every string can be converted to a number — if the text does not contain a valid number a ValueError will occur. Always validate inputs before converting.',
        code: `# ✅ يعمل بشكل صحيح
x = int("123")
y = float("3.14")

# ❌ ValueError
# z = int("hello")   ← "hello" ليست رقمًا
# w = int("12.5")    ← يحتاج float أولاً

# الحل الصحيح للعشري:
w = int(float("12.5"))
print(w)   # 12`,
        highlight_ar: 'int("12.5") خطأ — حوِّل إلى float أولاً ثم إلى int',
        highlight_en: 'int("12.5") errors — convert to float first, then to int',
        colorVariant: 'rose',
      },
    ],
    comparison: {
      header1_ar: 'int',
      header1_en: 'int',
      header2_ar: 'float',
      header2_en: 'float',
      rows: [
        {
          aspect_ar: 'مثال',
          aspect_en: 'Example',
          col1_ar: '5, -3, 0',
          col1_en: '5, -3, 0',
          col2_ar: '3.14, -0.5',
          col2_en: '3.14, -0.5',
        },
        {
          aspect_ar: 'الفاصلة العشرية',
          aspect_en: 'Decimal point',
          col1_ar: 'لا',
          col1_en: 'No',
          col2_ar: 'نعم',
          col2_en: 'Yes',
        },
        {
          aspect_ar: 'القسمة //',
          aspect_en: 'Floor division //',
          col1_ar: 'تعطي int',
          col1_en: 'Returns int',
          col2_ar: 'تعطي float',
          col2_en: 'Returns float',
        },
      ],
    },
    goldenRule_ar: 'القيمة المنطقية True تساوي 1 والقيمة False تساوي 0 في Python.',
    goldenRule_en: 'In Python, True equals 1 and False equals 0 numerically.',
    checkQuestion_ar: 'ما ناتج: int(float("7.9"))?',
    checkQuestion_en: 'What is the result of: int(float("7.9"))?',
    checkAnswer_ar: '7 — float("7.9") = 7.9، ثم int(7.9) = 7 (يحذف الكسر بدون تقريب)',
    checkAnswer_en: '7 — float("7.9") = 7.9, then int(7.9) = 7 (truncates the decimal without rounding)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 5 — String Operations
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-datatypes-05',
    cardNumber: 5,
    topic: 'datatypes',
    topicName_ar: 'أنواع البيانات',
    topicName_en: 'Data Types',
    category_ar: 'عمليات النصوص',
    category_en: 'String Operations',
    title_ar: 'عمليات النصوص — len() والدمج و f-strings والتقطيع',
    title_en: 'String Operations — len(), Concatenation, f-strings & Slicing',
    summary_ar: 'النصوص في Python تسلسلات من الأحرف يمكن دمجها وتقطيعها وتنسيقها بطرق متعددة.',
    summary_en: 'Strings in Python are sequences of characters that can be combined, sliced, and formatted in multiple ways.',
    blocks: [
      {
        tag_ar: 'الطول والدمج',
        tag_en: 'Length & Concatenation',
        title_ar: 'len() ودمج النصوص',
        title_en: 'len() and String Concatenation',
        text_ar: 'len() تعيد عدد الأحرف في النص. الدمج يتم بمشغل + بين نصين. لا يمكن دمج نص مع رقم مباشرة — يجب تحويل الرقم أولاً.',
        text_en: 'len() returns the number of characters in a string. Concatenation joins two strings using +. You cannot directly concatenate a string with a number — convert the number first.',
        code: `name = "Python"
print(len(name))          # 6

greeting = "Hello, " + name + "!"
print(greeting)           # Hello, Python!

# تكرار النص
separator = "-" * 20
print(separator)          # --------------------

# ❌ خطأ
# print("Age: " + 17)    ← TypeError
# ✅ صحيح
print("Age: " + str(17)) # Age: 17`,
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'f-strings',
        tag_en: 'f-strings',
        title_ar: 'النصوص المنسقة f-strings',
        title_en: 'Formatted Strings (f-strings)',
        text_ar: 'f-strings (Python 3.6+) هي أسهل وأوضح طريقة لدمج المتغيرات داخل النصوص. ضع f قبل علامة الاقتباس ثم ضع المتغيرات بين {} داخل النص.',
        text_en: 'f-strings (Python 3.6+) are the easiest and clearest way to embed variables inside strings. Put f before the quote mark, then place variables inside {} within the text.',
        code: `name = "Sara"
age = 17
gpa = 95.5

# f-string
print(f"Name: {name}, Age: {age}")
# Name: Sara, Age: 17

# حساب داخل f-string
print(f"Next year: {age + 1}")
# Next year: 18

# تنسيق الأعداد العشرية
print(f"GPA: {gpa:.1f}")
# GPA: 95.5`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'تقطيع',
        tag_en: 'Slicing',
        title_ar: 'تقطيع النصوص (Slicing)',
        title_en: 'String Slicing',
        text_ar: 'يمكن الوصول إلى أجزاء من النص باستخدام الفهارس. الفهارس تبدأ من 0. يمكن استخدام فهارس سالبة للوصول من النهاية. الصيغة: text[start:end:step]',
        text_en: 'You can access parts of a string using indices. Indices start at 0. Negative indices access from the end. Syntax: text[start:end:step]',
        code: `word = "Python"
#        P y t h o n
# index: 0 1 2 3 4 5
# neg:  -6-5-4-3-2-1

print(word[0])      # P (أول حرف)
print(word[-1])     # n (آخر حرف)
print(word[0:3])    # Pyt (من 0 إلى 2)
print(word[2:])     # thon (من 2 للنهاية)
print(word[:4])     # Pyth (من البداية إلى 3)
print(word[::-1])   # nohtyP (عكس النص)`,
        highlight_ar: 'end في التقطيع لا يُضمَّن — text[0:3] تعطي الأحرف 0 و1 و2 فقط',
        highlight_en: 'end in slicing is exclusive — text[0:3] gives characters 0, 1, and 2 only',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'f-strings هي أفضل طريقة لبناء النصوص الديناميكية — استخدمها دائمًا.',
    goldenRule_en: 'f-strings are the best way to build dynamic strings — always prefer them.',
    checkQuestion_ar: 'ما ناتج: "Programming"[0:4]؟',
    checkQuestion_en: 'What is the result of: "Programming"[0:4]?',
    checkAnswer_ar: '"Prog" — الفهارس 0 و1 و2 و3 (الفهرس 4 غير مضمَّن)',
    checkAnswer_en: '"Prog" — indices 0, 1, 2, 3 (index 4 is excluded)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 6 — Arithmetic & Comparison Operators
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-operators-06',
    cardNumber: 6,
    topic: 'operators',
    topicName_ar: 'المعاملات',
    topicName_en: 'Operators',
    category_ar: 'العمليات الحسابية والمقارنة',
    category_en: 'Arithmetic & Comparison',
    title_ar: 'المعاملات الحسابية (+,-,*,/,//,%,**) والمقارنة',
    title_en: 'Arithmetic (+,-,*,/,//,%,**) & Comparison Operators',
    summary_ar: 'Python يدعم جميع العمليات الحسابية الأساسية مع معاملات خاصة مثل // للقسمة الصحيحة و% للباقي و** للأس.',
    summary_en: 'Python supports all basic arithmetic operations plus special operators like // for floor division, % for remainder, and ** for exponentiation.',
    blocks: [
      {
        tag_ar: 'الحسابية',
        tag_en: 'Arithmetic',
        title_ar: 'المعاملات الحسابية السبعة',
        title_en: 'The Seven Arithmetic Operators',
        text_ar: 'Python يمتلك سبعة معاملات حسابية: + الجمع، - الطرح، * الضرب، / القسمة (تعطي float دائمًا)، // القسمة الصحيحة، % باقي القسمة، ** الأس.',
        text_en: 'Python has seven arithmetic operators: + addition, - subtraction, * multiplication, / division (always gives float), // floor division, % modulus (remainder), ** exponentiation.',
        code: `a, b = 17, 5

print(a + b)   # 22  (جمع)
print(a - b)   # 12  (طرح)
print(a * b)   # 85  (ضرب)
print(a / b)   # 3.4 (قسمة عشرية)
print(a // b)  # 3   (قسمة صحيحة)
print(a % b)   # 2   (باقي القسمة)
print(a ** 2)  # 289 (أس)
print(2 ** 10) # 1024`,
        colorVariant: 'amber',
      },
      {
        tag_ar: 'المقارنة',
        tag_en: 'Comparison',
        title_ar: 'معاملات المقارنة',
        title_en: 'Comparison Operators',
        text_ar: 'معاملات المقارنة تقارن بين قيمتين وتعيد True أو False. تُستخدم غالبًا مع جمل if و while.\n== يساوي\n!= لا يساوي\n< أصغر من\n> أكبر من\n<= أصغر من أو يساوي\n>= أكبر من أو يساوي',
        text_en: 'Comparison operators compare two values and return True or False. They are mostly used with if and while statements.\n== equal to\n!= not equal to\n< less than\n> greater than\n<= less than or equal to\n>= greater than or equal to',
        code: `x = 10
y = 5

print(x == y)   # False (10 يساوي 5؟ لا)
print(x != y)   # True  (10 لا يساوي 5؟ نعم)
print(x > y)    # True
print(x < y)    # False
print(x >= 10)  # True
print(x <= 9)   # False

# مقارنة النصوص
print("apple" == "apple")  # True
print("a" < "b")           # True (ترتيب أبجدي)`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'أولوية',
        tag_en: 'Precedence',
        title_ar: 'أولوية العمليات (PEMDAS)',
        title_en: 'Order of Operations (PEMDAS)',
        text_ar: 'Python يتبع أولوية العمليات الحسابية المعتادة:\n1. الأقواس () أولاً\n2. الأس **\n3. الضرب والقسمة * / // %\n4. الجمع والطرح + -',
        text_en: 'Python follows the standard order of operations:\n1. Parentheses () first\n2. Exponentiation **\n3. Multiplication and Division * / // %\n4. Addition and Subtraction + -',
        code: `# بدون أقواس
result1 = 2 + 3 * 4
print(result1)   # 14  (ضرب قبل جمع)

# مع أقواس
result2 = (2 + 3) * 4
print(result2)   # 20

# مثال مختلط
result3 = 2 ** 3 + 10 // 3 - 1
# = 8 + 3 - 1 = 10
print(result3)   # 10`,
        highlight_ar: 'عند الشك استخدم الأقواس () لتوضيح أولوية العمليات',
        highlight_en: 'When in doubt, use parentheses () to clarify the order of operations',
        colorVariant: 'violet',
      },
    ],
    goldenRule_ar: '/ دائمًا تعطي float (10/2 = 5.0)، أما // تعطي int (10//2 = 5).',
    goldenRule_en: '/ always gives a float (10/2 = 5.0), while // gives an int (10//2 = 5).',
    checkQuestion_ar: 'ما ناتج: 15 % 4؟',
    checkQuestion_en: 'What is the result of: 15 % 4?',
    checkAnswer_ar: '3 — لأن 15 = 4×3 + 3، والباقي هو 3.',
    checkAnswer_en: '3 — because 15 = 4×3 + 3, and the remainder is 3.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 7 — Logical & Assignment Operators
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-operators-07',
    cardNumber: 7,
    topic: 'operators',
    topicName_ar: 'المعاملات',
    topicName_en: 'Operators',
    category_ar: 'المعاملات المنطقية والإسناد',
    category_en: 'Logical & Assignment Operators',
    title_ar: 'المعاملات المنطقية (and, or, not) ومعاملات الإسناد المركبة',
    title_en: 'Logical Operators (and, or, not) & Compound Assignment',
    summary_ar: 'المعاملات المنطقية تجمع شروطًا متعددة، ومعاملات الإسناد المركبة تختصر العمليات الشائعة.',
    summary_en: 'Logical operators combine multiple conditions, and compound assignment operators are shorthand for common operations.',
    blocks: [
      {
        tag_ar: 'المنطقية',
        tag_en: 'Logical',
        title_ar: 'المعاملات المنطقية الثلاثة',
        title_en: 'The Three Logical Operators',
        text_ar: 'and: صحيح إذا كان الشرطان صحيحَين معًا\nor: صحيح إذا كان أحد الشرطين صحيحًا على الأقل\nnot: يعكس القيمة المنطقية (True→False, False→True)',
        text_en: 'and: True only when BOTH conditions are True\nor: True when AT LEAST ONE condition is True\nnot: reverses the boolean value (True→False, False→True)',
        code: `age = 17
has_id = True

# and — كلا الشرطين
if age >= 16 and has_id:
    print("Can enter")        # يطبع هذا

# or — أحد الشرطين
score = 45
extra = True
if score >= 50 or extra:
    print("Passed")           # يطبع هذا

# not — عكس الشرط
is_closed = False
if not is_closed:
    print("Store is open")    # يطبع هذا`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'جدول الحقيقة',
        tag_en: 'Truth Table',
        title_ar: 'جدول الحقيقة',
        title_en: 'Truth Table',
        text_ar: 'جدول يوضح نتائج المعاملات المنطقية مع كل تركيبة من القيم.',
        text_en: 'A table showing the results of logical operators for every value combination.',
        code: `# A=True,  B=True  → A and B = True,  A or B = True
# A=True,  B=False → A and B = False, A or B = True
# A=False, B=True  → A and B = False, A or B = True
# A=False, B=False → A and B = False, A or B = False

print(True and True)    # True
print(True and False)   # False
print(False or True)    # True
print(not True)         # False
print(not False)        # True`,
        colorVariant: 'blue',
      },
      {
        tag_ar: 'إسناد مركب',
        tag_en: 'Compound Assignment',
        title_ar: 'معاملات الإسناد المركبة',
        title_en: 'Compound Assignment Operators',
        text_ar: 'معاملات الإسناد المركبة تختصر كتابة x = x + 1 إلى x += 1. متوفرة مع كل العمليات الحسابية.',
        text_en: 'Compound assignment operators shorten writing x = x + 1 to x += 1. Available for all arithmetic operations.',
        code: `score = 100

score += 10   # score = score + 10 → 110
score -= 5    # score = score - 5  → 105
score *= 2    # score = score * 2  → 210
score //= 3   # score = score // 3 → 70
score **= 2   # score = score ** 2 → 4900
score %= 100  # score = score % 100→ 0

x = 5
x += 1
print(x)   # 6`,
        highlight_ar: '+= هي الأكثر استخدامًا — مفيدة جدًا في الحلقات لتجميع القيم',
        highlight_en: '+= is the most used — very useful in loops to accumulate values',
        colorVariant: 'emerald',
      },
    ],
    goldenRule_ar: 'and يحتاج كلا الشرطين صحيحَين، or يكفيه شرط واحد صحيح.',
    goldenRule_en: 'and requires BOTH conditions to be True; or only needs ONE condition to be True.',
    checkQuestion_ar: 'ما ناتج: (5 > 3) and (10 < 8)؟',
    checkQuestion_en: 'What is the result of: (5 > 3) and (10 < 8)?',
    checkAnswer_ar: 'False — الشرط الأول صحيح (True) لكن الثاني خاطئ (False)، وand يحتاج كليهما صحيحَين.',
    checkAnswer_en: 'False — the first condition is True but the second is False, and and needs both to be True.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 8 — if / elif / else
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-control-08',
    cardNumber: 8,
    topic: 'control_flow',
    topicName_ar: 'التحكم في تدفق البرنامج',
    topicName_en: 'Control Flow',
    category_ar: 'الجمل الشرطية',
    category_en: 'Conditional Statements',
    title_ar: 'if / elif / else — الجمل الشرطية',
    title_en: 'if / elif / else — Conditional Statements',
    summary_ar: 'الجمل الشرطية تسمح للبرنامج باتخاذ قرارات وتنفيذ أكواد مختلفة بناءً على الشروط.',
    summary_en: 'Conditional statements allow a program to make decisions and execute different code based on conditions.',
    blocks: [
      {
        tag_ar: 'البنية الأساسية',
        tag_en: 'Basic Structure',
        title_ar: 'بنية if / elif / else',
        title_en: 'Structure of if / elif / else',
        text_ar: 'if يتحقق من الشرط الأول. elif يتحقق من شرط إضافي إذا فشل الأول. else ينفَّذ إذا فشلت جميع الشروط السابقة. يمكن استخدام elif عدة مرات.',
        text_en: 'if checks the first condition. elif checks an additional condition if the first fails. else executes when all previous conditions fail. You can use elif multiple times.',
        code: `score = int(input("Enter score: "))

if score >= 90:
    grade = "A — ممتاز"
elif score >= 80:
    grade = "B — جيد جداً"
elif score >= 70:
    grade = "C — جيد"
elif score >= 60:
    grade = "D — مقبول"
else:
    grade = "F — راسب"

print(f"Your grade: {grade}")`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'المسافات البادئة',
        tag_en: 'Indentation',
        title_ar: 'أهمية المسافات البادئة في الشروط',
        title_en: 'Importance of Indentation in Conditions',
        text_ar: 'كل كود داخل if أو elif أو else يجب أن يكون بمسافة بادئة (4 مسافات). Python يستخدم المسافات لتحديد ما هو داخل الشرط وما هو خارجه.',
        text_en: 'All code inside if, elif, or else must be indented (4 spaces). Python uses indentation to define what is inside the condition and what is outside.',
        code: `x = 15

if x > 10:
    print("Greater than 10")   # داخل if
    print("Still inside if")   # داخل if
print("Always printed")        # خارج if — دائمًا يُطبع

# شرط متداخل (Nested)
if x > 0:
    if x > 10:
        print("Greater than 10")
    else:
        print("Between 1 and 10")`,
        colorVariant: 'amber',
      },
      {
        tag_ar: 'مختصر',
        tag_en: 'Shorthand',
        title_ar: 'الشرط المختصر في سطر واحد (Ternary)',
        title_en: 'One-line Conditional (Ternary Expression)',
        text_ar: 'يمكن كتابة شرط بسيط في سطر واحد باستخدام صيغة المشغّل الثلاثي: القيمة_إذا_صح if الشرط else القيمة_إذا_خطأ',
        text_en: 'A simple condition can be written on one line using the ternary expression: value_if_true if condition else value_if_false',
        code: `age = 18

# الشرط العادي
if age >= 18:
    status = "Adult"
else:
    status = "Minor"

# المختصر (ternary)
status = "Adult" if age >= 18 else "Minor"
print(status)   # Adult

# في print مباشرة
print("Pass" if 75 >= 50 else "Fail")  # Pass`,
        highlight_ar: 'الصيغة المختصرة مفيدة للشروط البسيطة فقط — استخدم if/else الكامل للشروط المعقدة',
        highlight_en: 'The shorthand is useful only for simple conditions — use full if/else for complex ones',
        colorVariant: 'cyan',
      },
    ],
    goldenRule_ar: 'Python يتحقق من الشروط بالترتيب ويتوقف عند أول شرط صحيح — ترتيب elif مهم!',
    goldenRule_en: 'Python checks conditions in order and stops at the first True condition — the order of elif matters!',
    checkQuestion_ar: 'إذا كانت score = 85، ما الناتج من المثال الأول؟',
    checkQuestion_en: 'If score = 85, what does the first example output?',
    checkAnswer_ar: '"B — جيد جداً" لأن 85 >= 80 صحيح ولكن 85 < 90.',
    checkAnswer_en: '"B — جيد جداً" because 85 >= 80 is True but 85 < 90.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 9 — for loop
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-control-09',
    cardNumber: 9,
    topic: 'control_flow',
    topicName_ar: 'التحكم في تدفق البرنامج',
    topicName_en: 'Control Flow',
    category_ar: 'حلقة for',
    category_en: 'for Loop',
    title_ar: 'حلقة for — range() والتكرار على القوائم و enumerate()',
    title_en: 'for Loop — range(), Iterating Lists & enumerate()',
    summary_ar: 'حلقة for تكرر الكود عددًا محددًا من المرات أو على كل عنصر في تسلسل.',
    summary_en: 'A for loop repeats code a fixed number of times or over each element in a sequence.',
    blocks: [
      {
        tag_ar: 'range()',
        tag_en: 'range()',
        title_ar: 'حلقة for مع range()',
        title_en: 'for Loop with range()',
        text_ar: 'range(n) تولِّد أرقامًا من 0 إلى n-1. range(start, stop) من start إلى stop-1. range(start, stop, step) مع خطوة.',
        text_en: 'range(n) generates numbers from 0 to n-1. range(start, stop) from start to stop-1. range(start, stop, step) with a step.',
        code: `# 0 إلى 4
for i in range(5):
    print(i, end=" ")   # 0 1 2 3 4

print()  # سطر جديد

# 1 إلى 5
for i in range(1, 6):
    print(i, end=" ")   # 1 2 3 4 5

print()

# بخطوة 2
for i in range(0, 10, 2):
    print(i, end=" ")   # 0 2 4 6 8

# العد تنازليًا
for i in range(5, 0, -1):
    print(i, end=" ")   # 5 4 3 2 1`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'القوائم',
        tag_en: 'Lists',
        title_ar: 'التكرار على القوائم',
        title_en: 'Iterating Over Lists',
        text_ar: 'يمكن استخدام for للتكرار على كل عنصر في قائمة أو نص أو أي تسلسل مباشرةً دون الحاجة إلى فهرس.',
        text_en: 'You can use for to iterate over every element in a list, string, or any sequence directly without needing an index.',
        code: `fruits = ["apple", "banana", "cherry"]

# تكرار مباشر
for fruit in fruits:
    print(fruit)
# apple
# banana
# cherry

# تكرار على نص
for char in "Python":
    print(char, end="-")
# P-y-t-h-o-n-

# جمع الأرقام
numbers = [10, 20, 30, 40]
total = 0
for num in numbers:
    total += num
print(total)   # 100`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'enumerate',
        tag_en: 'enumerate()',
        title_ar: 'enumerate() — الفهرس والقيمة معًا',
        title_en: 'enumerate() — Index and Value Together',
        text_ar: 'enumerate() تعيد الفهرس والقيمة معًا أثناء التكرار، مفيدة عندما تحتاج رقم العنصر وقيمته في نفس الوقت.',
        text_en: 'enumerate() returns both the index and value during iteration — useful when you need the element number and its value at the same time.',
        code: `students = ["Ali", "Sara", "Omar", "Nour"]

for index, name in enumerate(students):
    print(f"{index + 1}. {name}")
# 1. Ali
# 2. Sara
# 3. Omar
# 4. Nour

# البدء من رقم مختلف
for i, name in enumerate(students, start=1):
    print(f"Student {i}: {name}")`,
        highlight_ar: 'enumerate() تُغني عن كتابة for i in range(len(list))',
        highlight_en: 'enumerate() replaces the need to write for i in range(len(list))',
        colorVariant: 'cyan',
      },
    ],
    goldenRule_ar: 'range(n) تعطي n رقمًا من 0 إلى n-1 (النهاية غير مضمَّنة دائمًا).',
    goldenRule_en: 'range(n) gives n numbers from 0 to n-1 (the end is always excluded).',
    checkQuestion_ar: 'كم مرة يتكرر: for i in range(2, 8, 2)?',
    checkQuestion_en: 'How many times does this loop run: for i in range(2, 8, 2)?',
    checkAnswer_ar: '3 مرات — القيم: 2, 4, 6 (يتوقف قبل 8)',
    checkAnswer_en: '3 times — the values are: 2, 4, 6 (stops before 8)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 10 — while loop
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-control-10',
    cardNumber: 10,
    topic: 'control_flow',
    topicName_ar: 'التحكم في تدفق البرنامج',
    topicName_en: 'Control Flow',
    category_ar: 'حلقة while',
    category_en: 'while Loop',
    title_ar: 'حلقة while — الشرط و break و continue',
    title_en: 'while Loop — Condition, break & continue',
    summary_ar: 'حلقة while تكرر الكود طالما الشرط صحيح. يجب الانتباه دائمًا لتجنب الحلقة اللانهائية.',
    summary_en: 'A while loop repeats code as long as a condition is True. Always take care to avoid an infinite loop.',
    blocks: [
      {
        tag_ar: 'البنية',
        tag_en: 'Structure',
        title_ar: 'بنية حلقة while',
        title_en: 'while Loop Structure',
        text_ar: 'حلقة while تتحقق من الشرط قبل كل تكرار. إذا كان صحيحًا تنفِّذ الكود، ثم تعود وتتحقق مجددًا. تتوقف عندما يصبح الشرط خاطئًا.',
        text_en: 'A while loop checks the condition before each iteration. If it is True the code runs, then it loops back and checks again. It stops when the condition becomes False.',
        code: `# عد تصاعدي
count = 1
while count <= 5:
    print(count, end=" ")
    count += 1   # مهم! بدونها حلقة لانهائية
# 1 2 3 4 5

# طلب إدخال صحيح
password = ""
while password != "1234":
    password = input("Enter password: ")
print("Access granted!")`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'break و continue',
        tag_en: 'break & continue',
        title_ar: 'break و continue داخل الحلقات',
        title_en: 'break and continue Inside Loops',
        text_ar: 'break: يوقف الحلقة فورًا ويخرج منها حتى لو الشرط لا يزال صحيحًا.\ncontinue: يتخطى باقي كود هذه الدورة ويذهب للدورة التالية.',
        text_en: 'break: immediately stops the loop and exits it even if the condition is still True.\ncontinue: skips the rest of the code in this iteration and moves to the next one.',
        code: `# break — الخروج عند إيجاد الرقم
for i in range(10):
    if i == 5:
        break
    print(i, end=" ")
# 0 1 2 3 4

print()

# continue — تخطي الأرقام الزوجية
for i in range(10):
    if i % 2 == 0:
        continue
    print(i, end=" ")
# 1 3 5 7 9`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'تحذير',
        tag_en: 'Warning',
        title_ar: 'تحذير: الحلقة اللانهائية',
        title_en: 'Warning: Infinite Loop',
        text_ar: 'إذا لم يتغير الشرط أبدًا، ستستمر الحلقة إلى الأبد وتُجمِّد البرنامج. تأكد دائمًا أن هناك شيئًا يغيّر الشرط ليصبح خاطئًا في النهاية.',
        text_en: 'If the condition never changes, the loop runs forever and freezes the program. Always ensure something changes the condition to eventually become False.',
        code: `# ❌ حلقة لانهائية (خطأ!)
x = 1
while x > 0:
    print(x)
    # نسينا x += 1 أو x = -1

# ✅ صحيح — الشرط سيصبح خاطئًا
x = 1
while x <= 5:
    print(x)
    x += 1   # الشرط سيصبح خاطئًا عند x=6

# ✅ while True مع break
while True:
    answer = input("Type 'quit' to exit: ")
    if answer == "quit":
        break`,
        highlight_ar: 'إذا تجمَّد برنامجك، من المحتمل أن لديك حلقة لانهائية — أوقفه بـ Ctrl+C',
        highlight_en: 'If your program freezes, you likely have an infinite loop — stop it with Ctrl+C',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'استخدم for عندما تعرف عدد التكرارات، وwhile عندما تعرف فقط الشرط.',
    goldenRule_en: 'Use for when you know the number of iterations; use while when you only know the condition.',
    checkQuestion_ar: 'ما الفرق بين break و continue؟',
    checkQuestion_en: 'What is the difference between break and continue?',
    checkAnswer_ar: 'break يخرج من الحلقة كليًا، أما continue يتخطى الدورة الحالية فقط ويكمل الحلقة.',
    checkAnswer_en: 'break exits the loop entirely, while continue skips only the current iteration and continues the loop.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 11 — Functions basics
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-functions-11',
    cardNumber: 11,
    topic: 'functions',
    topicName_ar: 'الدوال',
    topicName_en: 'Functions',
    category_ar: 'تعريف الدوال',
    category_en: 'Defining Functions',
    title_ar: 'def — تعريف الدوال والمعاملات والإرجاع',
    title_en: 'def — Defining Functions, Parameters & return',
    summary_ar: 'الدوال كتل كود قابلة لإعادة الاستخدام. تُعرَّف بكلمة def وتستقبل معاملات وترجع نتائج.',
    summary_en: 'Functions are reusable code blocks. They are defined with the def keyword, accept parameters, and return results.',
    blocks: [
      {
        tag_ar: 'تعريف',
        tag_en: 'Definition',
        title_ar: 'كيف تُعرِّف دالة؟',
        title_en: 'How to Define a Function?',
        text_ar: 'الدالة تُعرَّف بكلمة def يليها اسم الدالة ثم أقواس () ثم نقطتان :. الكود الداخلي يكون بمسافة بادئة. استدعاء الدالة يتم بكتابة اسمها مع ().',
        text_en: 'A function is defined with the def keyword, followed by the function name, parentheses (), and a colon :. The body is indented. Call the function by writing its name with ().',
        code: `# تعريف الدالة
def greet():
    print("Hello, everyone!")
    print("Welcome to Python!")

# استدعاء الدالة
greet()         # Hello, everyone!
greet()         # يمكن استدعاؤها أكثر من مرة
greet()`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'معاملات وإرجاع',
        tag_en: 'Parameters & Return',
        title_ar: 'المعاملات (Parameters) و return',
        title_en: 'Parameters and return',
        text_ar: 'المعاملات هي قيم نُمرِّرها للدالة عند استدعائها. return تُرجع قيمة من الدالة إلى مكان الاستدعاء وتوقف تنفيذ الدالة.',
        text_en: 'Parameters are values we pass to the function when calling it. return sends a value back to the caller and stops the function execution.',
        code: `# دالة بمعامل واحد
def greet(name):
    print(f"Hello, {name}!")

greet("Ali")     # Hello, Ali!
greet("Sara")    # Hello, Sara!

# دالة تُرجع قيمة
def square(n):
    return n ** 2

result = square(5)
print(result)      # 25
print(square(10))  # 100`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'مثال كامل',
        tag_en: 'Full Example',
        title_ar: 'مثال كامل: دالة حساب المساحة',
        title_en: 'Full Example: Area Calculation Function',
        text_ar: 'مثال على دالة تستقبل أكثر من معامل وتُجري حسابات وترجع النتيجة.',
        text_en: 'An example of a function that accepts multiple parameters, performs calculations, and returns the result.',
        code: `def calculate_area(length, width):
    area = length * width
    return area

def calculate_perimeter(length, width):
    return 2 * (length + width)

# استدعاء الدوال
l = 10
w = 5
print(f"Area: {calculate_area(l, w)}")
print(f"Perimeter: {calculate_perimeter(l, w)}")
# Area: 50
# Perimeter: 30

# يمكن استخدام الناتج مباشرة
total = calculate_area(3, 4) + calculate_area(5, 6)
print(total)   # 42`,
        highlight_ar: 'عرِّف الدالة قبل استدعائها — Python يقرأ من الأعلى',
        highlight_en: 'Define the function before calling it — Python reads from top to bottom',
        colorVariant: 'emerald',
      },
    ],
    goldenRule_ar: 'الدالة الجيدة تؤدي مهمة واحدة فقط — إذا كانت تؤدي أكثر، اقسمها إلى دوال أصغر.',
    goldenRule_en: 'A good function does only ONE thing — if it does more, split it into smaller functions.',
    checkQuestion_ar: 'ما الفرق بين المعامل (Parameter) والوسيطة (Argument)؟',
    checkQuestion_en: 'What is the difference between a Parameter and an Argument?',
    checkAnswer_ar: 'المعامل (Parameter) هو الاسم في تعريف الدالة، والوسيطة (Argument) هي القيمة الفعلية عند الاستدعاء.',
    checkAnswer_en: 'A Parameter is the name in the function definition; an Argument is the actual value passed when calling the function.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 12 — Default params, multiple return, scope
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-functions-12',
    cardNumber: 12,
    topic: 'functions',
    topicName_ar: 'الدوال',
    topicName_en: 'Functions',
    category_ar: 'خصائص متقدمة',
    category_en: 'Advanced Features',
    title_ar: 'المعاملات الافتراضية والإرجاع المتعدد ونطاق المتغيرات',
    title_en: 'Default Parameters, Multiple Return Values & Variable Scope',
    summary_ar: 'تعلَّم كيف تُحدِّد قيمًا افتراضية للمعاملات وكيف ترجع قيمًا متعددة وكيف تعمل نطاقات المتغيرات.',
    summary_en: 'Learn how to set default values for parameters, return multiple values, and how variable scope works.',
    blocks: [
      {
        tag_ar: 'قيم افتراضية',
        tag_en: 'Default Values',
        title_ar: 'المعاملات ذات القيم الافتراضية',
        title_en: 'Default Parameter Values',
        text_ar: 'يمكن تحديد قيمة افتراضية لأي معامل بكتابة parameter=value في تعريف الدالة. إذا لم يمرر المستدعي قيمة لهذا المعامل، تُستخدم القيمة الافتراضية تلقائيًا.',
        text_en: 'You can set a default value for any parameter by writing parameter=value in the function definition. If the caller doesn\'t pass a value for it, the default is used automatically.',
        code: `def greet(name, language="Arabic"):
    if language == "Arabic":
        print(f"مرحباً، {name}!")
    else:
        print(f"Hello, {name}!")

greet("Ali")              # مرحباً، Ali! (افتراضي)
greet("Sara", "English")  # Hello, Sara!

def power(base, exp=2):
    return base ** exp

print(power(5))     # 25 (5²)
print(power(3, 3))  # 27 (3³)`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'إرجاع متعدد',
        tag_en: 'Multiple Return',
        title_ar: 'إرجاع قيم متعددة',
        title_en: 'Returning Multiple Values',
        text_ar: 'يمكن لدالة Python إرجاع أكثر من قيمة بفصلها بفواصل. في الحقيقة ترجع Python عدة قيم كـ tuple، ويمكن استقبالها في متغيرات منفصلة.',
        text_en: 'A Python function can return more than one value by separating them with commas. Python actually returns them as a tuple, and you can receive them in separate variables.',
        code: `def min_max(numbers):
    return min(numbers), max(numbers)

scores = [85, 92, 78, 96, 70]
lowest, highest = min_max(scores)
print(f"Min: {lowest}, Max: {highest}")
# Min: 70, Max: 96

def divide(a, b):
    quotient = a // b
    remainder = a % b
    return quotient, remainder

q, r = divide(17, 5)
print(f"17 ÷ 5 = {q} remainder {r}")
# 17 ÷ 5 = 3 remainder 2`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'نطاق',
        tag_en: 'Scope',
        title_ar: 'نطاق المتغيرات — محلي وعام',
        title_en: 'Variable Scope — Local and Global',
        text_ar: 'المتغير المحلي (Local): يُعرَّف داخل الدالة ولا يمكن الوصول إليه من الخارج.\nالمتغير العام (Global): يُعرَّف خارج الدالة ويمكن قراءته من الداخل، لكن لتعديله داخل الدالة يجب استخدام كلمة global.',
        text_en: 'Local variable: defined inside the function and not accessible from outside.\nGlobal variable: defined outside the function; readable from inside, but to modify it inside the function you must use the global keyword.',
        code: `counter = 0   # متغير عام (global)

def increment():
    global counter      # للوصول للمتغير العام وتعديله
    counter += 1

increment()
increment()
print(counter)   # 2

def show_local():
    local_var = "I am local"
    print(local_var)   # يعمل

show_local()
# print(local_var)   # NameError — غير موجود هنا`,
        highlight_ar: 'تجنب global قدر الإمكان — أفضل أن تمرِّر المتغيرات كمعاملات وترجع النتائج',
        highlight_en: 'Avoid global as much as possible — it\'s better to pass variables as parameters and return results',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'المعاملات الافتراضية يجب أن تأتي بعد المعاملات العادية في تعريف الدالة.',
    goldenRule_en: 'Default parameters must come after regular parameters in the function definition.',
    checkQuestion_ar: 'ماذا يحدث إذا حاولت استخدام متغير محلي خارج الدالة؟',
    checkQuestion_en: 'What happens if you try to use a local variable outside its function?',
    checkAnswer_ar: 'يحدث NameError — المتغير المحلي لا يوجد خارج نطاق الدالة.',
    checkAnswer_en: 'A NameError occurs — the local variable does not exist outside the function\'s scope.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 13 — Built-in functions
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-functions-13',
    cardNumber: 13,
    topic: 'functions',
    topicName_ar: 'الدوال',
    topicName_en: 'Functions',
    category_ar: 'الدوال المدمجة',
    category_en: 'Built-in Functions',
    title_ar: 'الدوال المدمجة — len, range, min, max, sum, abs, round',
    title_en: 'Built-in Functions — len, range, min, max, sum, abs, round',
    summary_ar: 'Python يأتي مزوَّدًا بمئات الدوال الجاهزة. أهمها للصف الحادي عشر: len, range, min, max, sum, abs, round.',
    summary_en: 'Python comes with hundreds of ready-to-use functions. The most important for Grade 11 are: len, range, min, max, sum, abs, round.',
    blocks: [
      {
        tag_ar: 'دوال القوائم',
        tag_en: 'List Functions',
        title_ar: 'الدوال المستخدمة مع القوائم والأرقام',
        title_en: 'Functions Used with Lists and Numbers',
        text_ar: 'len(): عدد العناصر\nmin(): أصغر قيمة\nmax(): أكبر قيمة\nsum(): مجموع القيم\nهذه الدوال تعمل مع القوائم (Lists) ومع range().',
        text_en: 'len(): number of elements\nmin(): smallest value\nmax(): largest value\nsum(): sum of values\nThese functions work with lists and with range().',
        code: `scores = [85, 92, 78, 96, 70, 88]

print(len(scores))   # 6
print(min(scores))   # 70
print(max(scores))   # 96
print(sum(scores))   # 509

average = sum(scores) / len(scores)
print(f"Average: {average:.1f}")  # Average: 84.8

# مع range
print(sum(range(1, 101)))  # 5050 (جمع 1 إلى 100)`,
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'رياضيات',
        tag_en: 'Math',
        title_ar: 'الدوال الرياضية — abs و round',
        title_en: 'Math Functions — abs and round',
        text_ar: 'abs(): القيمة المطلقة (دائمًا موجبة)\nround(): تقريب الرقم العشري. round(x, n) يقرِّب إلى n منازل عشرية.',
        text_en: 'abs(): absolute value (always positive)\nround(): rounds a decimal number. round(x, n) rounds to n decimal places.',
        code: `# abs — القيمة المطلقة
print(abs(-15))     # 15
print(abs(7))       # 7
print(abs(-3.14))   # 3.14

# round — التقريب
print(round(3.7))       # 4
print(round(3.2))       # 3
print(round(3.14159, 2))# 3.14
print(round(2.5))       # 2 (Python تقريب المصرفيين!)
print(round(3.5))       # 4`,
        colorVariant: 'amber',
      },
      {
        tag_ar: 'دوال النص',
        tag_en: 'String Functions',
        title_ar: 'دوال مفيدة للنصوص',
        title_en: 'Useful Functions for Strings',
        text_ar: 'type(): نوع القيمة\nlen(): طول النص\ninput(): قراءة المدخلات\nprint(): عرض الإخراج\nstr() / int() / float(): التحويل بين الأنواع',
        text_en: 'type(): type of a value\nlen(): string length\ninput(): read user input\nprint(): display output\nstr() / int() / float(): convert between types',
        code: `# type()
print(type(42))          # <class 'int'>
print(type("hello"))     # <class 'str'>
print(type(3.14))        # <class 'float'>
print(type(True))        # <class 'bool'>

# len() مع أنواع مختلفة
print(len("Python"))     # 6
print(len([1, 2, 3]))    # 3

# print مع sep و end
print("A", "B", "C", sep=", ")     # A, B, C
print("Hello", end="! ")
print("World")                       # Hello! World`,
        highlight_ar: 'هذه الدوال جاهزة في Python — لا حاجة لاستيراد أي شيء لاستخدامها',
        highlight_en: 'These functions are built into Python — no import needed to use them',
        colorVariant: 'rose',
      },
    ],
    goldenRule_ar: 'تعلَّم الدوال المدمجة جيدًا — ستوفر لك وقتًا كثيرًا وتجعل كودك أبسط.',
    goldenRule_en: 'Learn the built-in functions well — they save you a lot of time and make your code simpler.',
    checkQuestion_ar: 'كيف تحسب متوسط قائمة numbers في سطر واحد باستخدام الدوال المدمجة؟',
    checkQuestion_en: 'How do you calculate the average of a list called numbers in one line using built-in functions?',
    checkAnswer_ar: 'sum(numbers) / len(numbers)',
    checkAnswer_en: 'sum(numbers) / len(numbers)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 14 — Lists: creation, indexing, slicing
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-lists-14',
    cardNumber: 14,
    topic: 'lists',
    topicName_ar: 'القوائم (Lists)',
    topicName_en: 'Lists',
    category_ar: 'إنشاء القوائم والوصول',
    category_en: 'Creating Lists & Accessing',
    title_ar: 'إنشاء القائمة والفهرسة والفهرسة السالبة والتقطيع',
    title_en: 'List Creation, Indexing, Negative Indexing & Slicing',
    summary_ar: 'القائمة (List) هي تجميعة مرتَّبة من العناصر. كل عنصر له فهرس يبدأ من 0.',
    summary_en: 'A list is an ordered collection of elements. Each element has an index starting from 0.',
    blocks: [
      {
        tag_ar: 'إنشاء',
        tag_en: 'Creation',
        title_ar: 'إنشاء القوائم',
        title_en: 'Creating Lists',
        text_ar: 'القوائم تُنشأ بوضع العناصر بين قوسين معقوفين [] مفصولة بفواصل. يمكن أن تحتوي على أنواع مختلفة من البيانات.',
        text_en: 'Lists are created by placing elements inside square brackets [] separated by commas. They can hold different data types.',
        code: `# قائمة أعداد
numbers = [10, 20, 30, 40, 50]

# قائمة نصوص
names = ["Ali", "Sara", "Omar"]

# قائمة مختلطة
mixed = [1, "hello", 3.14, True]

# قائمة فارغة
empty = []

# قائمة بـ range
evens = list(range(0, 10, 2))
print(evens)   # [0, 2, 4, 6, 8]

print(len(numbers))   # 5`,
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'فهرسة',
        tag_en: 'Indexing',
        title_ar: 'الوصول بالفهرس (الموجب والسالب)',
        title_en: 'Accessing by Index (Positive & Negative)',
        text_ar: 'الفهارس الموجبة تبدأ من 0 من اليسار. الفهارس السالبة تبدأ من -1 من اليمين. تعديل عنصر يتم بـ list[index] = new_value.',
        text_en: 'Positive indices start from 0 on the left. Negative indices start from -1 on the right. Modify an element with list[index] = new_value.',
        code: `fruits = ["apple", "banana", "cherry", "date"]
#  index:    0         1         2        3
#  neg:     -4        -3        -2       -1

print(fruits[0])    # apple (أول عنصر)
print(fruits[2])    # cherry
print(fruits[-1])   # date (آخر عنصر)
print(fruits[-2])   # cherry

# تعديل عنصر
fruits[1] = "mango"
print(fruits)
# ['apple', 'mango', 'cherry', 'date']`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'تقطيع',
        tag_en: 'Slicing',
        title_ar: 'تقطيع القوائم (List Slicing)',
        title_en: 'List Slicing',
        text_ar: 'يمكن الحصول على جزء من القائمة (قائمة فرعية) باستخدام التقطيع [start:end:step]. كما في النصوص، النهاية غير مضمَّنة.',
        text_en: 'You can get a portion of a list (sub-list) using slicing [start:end:step]. Like strings, the end is excluded.',
        code: `numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

print(numbers[2:5])    # [2, 3, 4]
print(numbers[:4])     # [0, 1, 2, 3]
print(numbers[7:])     # [7, 8, 9]
print(numbers[::2])    # [0, 2, 4, 6, 8] (كل ثاني)
print(numbers[::-1])   # [9,8,7,6,5,4,3,2,1,0] (عكس)

# نسخ القائمة
copy = numbers[:]
print(copy)   # نفس القائمة`,
        highlight_ar: 'التقطيع يُنشئ قائمة جديدة — لا يعدِّل القائمة الأصلية',
        highlight_en: 'Slicing creates a new list — it does not modify the original list',
        colorVariant: 'violet',
      },
    ],
    goldenRule_ar: 'الفهرس -1 يشير دائمًا لآخر عنصر في القائمة بغض النظر عن طولها.',
    goldenRule_en: 'Index -1 always refers to the last element in the list regardless of its length.',
    checkQuestion_ar: 'ما ناتج: [10, 20, 30, 40, 50][1:4]؟',
    checkQuestion_en: 'What is the result of: [10, 20, 30, 40, 50][1:4]?',
    checkAnswer_ar: '[20, 30, 40] — الفهارس 1 و2 و3 (الفهرس 4 غير مضمَّن)',
    checkAnswer_en: '[20, 30, 40] — indices 1, 2, and 3 (index 4 is excluded)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 15 — List Methods
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-lists-15',
    cardNumber: 15,
    topic: 'lists',
    topicName_ar: 'القوائم (Lists)',
    topicName_en: 'Lists',
    category_ar: 'عمليات القوائم',
    category_en: 'List Methods',
    title_ar: 'طرق القوائم — append, remove, pop, sort, reverse',
    title_en: 'List Methods — append, remove, pop, sort, reverse',
    summary_ar: 'القوائم في Python قابلة للتعديل (Mutable). تمتلك طرقًا مدمجة كثيرة لإضافة وحذف وترتيب العناصر.',
    summary_en: 'Lists in Python are mutable. They have many built-in methods for adding, removing, and sorting elements.',
    blocks: [
      {
        tag_ar: 'إضافة',
        tag_en: 'Adding',
        title_ar: 'إضافة العناصر',
        title_en: 'Adding Elements',
        text_ar: 'append(x): يضيف x في نهاية القائمة\ninsert(i, x): يضيف x في الموضع i\nextend([...]): يضيف عناصر قائمة أخرى في النهاية',
        text_en: 'append(x): adds x to the end of the list\ninsert(i, x): adds x at position i\nextend([...]): adds elements of another list to the end',
        code: `fruits = ["apple", "banana"]

fruits.append("cherry")
print(fruits)   # ['apple', 'banana', 'cherry']

fruits.insert(1, "mango")
print(fruits)   # ['apple', 'mango', 'banana', 'cherry']

fruits.extend(["kiwi", "grape"])
print(fruits)
# ['apple', 'mango', 'banana', 'cherry', 'kiwi', 'grape']`,
        colorVariant: 'cyan',
      },
      {
        tag_ar: 'حذف',
        tag_en: 'Removing',
        title_ar: 'حذف العناصر',
        title_en: 'Removing Elements',
        text_ar: 'remove(x): يحذف أول ظهور لـ x (ValueError إذا غير موجود)\npop(i): يحذف العنصر في الموضع i ويعيده (بدون i يحذف الأخير)\nclear(): يحذف جميع العناصر',
        text_en: 'remove(x): removes the first occurrence of x (ValueError if not found)\npop(i): removes element at position i and returns it (no i = removes last)\nclear(): removes all elements',
        code: `numbers = [10, 20, 30, 20, 40]

numbers.remove(20)   # يحذف أول 20
print(numbers)   # [10, 30, 20, 40]

val = numbers.pop()   # يحذف ويعيد الأخير
print(val)        # 40
print(numbers)    # [10, 30, 20]

val2 = numbers.pop(0)  # يحذف ويعيد الأول
print(val2)       # 10

numbers.clear()
print(numbers)    # []`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'ترتيب',
        tag_en: 'Sorting',
        title_ar: 'ترتيب وعكس القائمة',
        title_en: 'Sorting and Reversing a List',
        text_ar: 'sort(): يرتِّب القائمة تصاعديًا في مكانها (تعديل دائم)\nsort(reverse=True): ترتيب تنازلي\nreverse(): يعكس ترتيب القائمة في مكانها\nsorted(): دالة تعيد قائمة مرتَّبة جديدة دون تعديل الأصل',
        text_en: 'sort(): sorts the list in-place in ascending order (permanent modification)\nsort(reverse=True): descending sort\nreverse(): reverses the list in-place\nsorted(): a function that returns a new sorted list without modifying the original',
        code: `scores = [85, 72, 96, 68, 90]

scores.sort()
print(scores)   # [68, 72, 85, 90, 96]

scores.sort(reverse=True)
print(scores)   # [96, 90, 85, 72, 68]

scores.reverse()
print(scores)   # [68, 72, 85, 90, 96]

# sorted() — لا يغير الأصل
original = [3, 1, 4, 1, 5]
new_list = sorted(original)
print(original)  # [3, 1, 4, 1, 5] (لم يتغير)
print(new_list)  # [1, 1, 3, 4, 5]`,
        highlight_ar: 'sort() تعدِّل القائمة الأصلية، أما sorted() تعيد قائمة جديدة',
        highlight_en: 'sort() modifies the original list; sorted() returns a new list',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'append() تضيف عنصرًا واحدًا في النهاية — الأكثر استخدامًا لبناء القوائم ديناميكيًا.',
    goldenRule_en: 'append() adds a single element at the end — the most used method for dynamically building lists.',
    checkQuestion_ar: 'ما الفرق بين remove() و pop()؟',
    checkQuestion_en: 'What is the difference between remove() and pop()?',
    checkAnswer_ar: 'remove(x) يحذف بالقيمة، pop(i) يحذف بالفهرس ويعيد القيمة المحذوفة.',
    checkAnswer_en: 'remove(x) deletes by value; pop(i) deletes by index and returns the deleted value.',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 16 — List Comprehension & in operator
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-lists-16',
    cardNumber: 16,
    topic: 'lists',
    topicName_ar: 'القوائم (Lists)',
    topicName_en: 'Lists',
    category_ar: 'فهم القوائم',
    category_en: 'List Comprehension',
    title_ar: 'List Comprehension والتكرار ومعامل in',
    title_en: 'List Comprehension, Iteration & the in Operator',
    summary_ar: 'List Comprehension طريقة مختصرة وأنيقة لبناء قوائم جديدة. ومعامل in يتحقق من وجود عنصر في القائمة.',
    summary_en: 'List comprehension is a concise and elegant way to build new lists. The in operator checks if an element exists in a list.',
    blocks: [
      {
        tag_ar: 'List Comprehension',
        tag_en: 'List Comprehension',
        title_ar: 'بناء القوائم بـ List Comprehension',
        title_en: 'Building Lists with Comprehension',
        text_ar: 'List Comprehension تبني قائمة جديدة في سطر واحد. الصيغة: [expression for item in iterable if condition]. شرط if اختياري.',
        text_en: 'List comprehension builds a new list in one line. Syntax: [expression for item in iterable if condition]. The if condition is optional.',
        code: `# بدون comprehension (الطريقة التقليدية)
squares = []
for i in range(1, 6):
    squares.append(i ** 2)
print(squares)   # [1, 4, 9, 16, 25]

# مع comprehension (أنيق ومختصر)
squares = [i ** 2 for i in range(1, 6)]
print(squares)   # [1, 4, 9, 16, 25]

# مع شرط — الأعداد الزوجية فقط
evens = [x for x in range(20) if x % 2 == 0]
print(evens)   # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'معامل in',
        tag_en: 'in Operator',
        title_ar: 'معامل in — البحث في القائمة',
        title_en: 'The in Operator — Searching a List',
        text_ar: 'معامل in يتحقق من وجود عنصر داخل قائمة ويعيد True أو False. not in يتحقق من غياب العنصر.',
        text_en: 'The in operator checks if an element is inside a list and returns True or False. not in checks for the absence of an element.',
        code: `fruits = ["apple", "banana", "cherry"]

print("banana" in fruits)     # True
print("grape" in fruits)      # False
print("grape" not in fruits)  # True

# مع if
item = input("Search for: ")
if item in fruits:
    print(f"{item} is in the list!")
else:
    print(f"{item} is NOT in the list.")

# with strings too
print("Py" in "Python")   # True`,
        colorVariant: 'blue',
      },
      {
        tag_ar: 'أمثلة متقدمة',
        tag_en: 'Advanced Examples',
        title_ar: 'أمثلة عملية على List Comprehension',
        title_en: 'Practical List Comprehension Examples',
        text_ar: 'List Comprehension تُستخدم لتحويل وفلترة البيانات بكفاءة. فيما يلي أمثلة شائعة.',
        text_en: 'List comprehension is used to transform and filter data efficiently. Here are common examples.',
        code: `# تحويل أحرف إلى كبيرة
words = ["python", "ai", "data"]
upper = [w.upper() for w in words]
print(upper)   # ['PYTHON', 'AI', 'DATA']

# درجات الناجحين فقط (>= 50)
scores = [45, 72, 38, 95, 50, 60]
passed = [s for s in scores if s >= 50]
print(passed)  # [72, 95, 50, 60]

# مضاعفة الأرقام
nums = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in nums]
print(doubled)  # [2, 4, 6, 8, 10]`,
        highlight_ar: 'List Comprehension أسرع وأقصر من for + append — استخدمها عندما يكون الكود واضحًا',
        highlight_en: 'List comprehension is faster and shorter than for + append — use it when the code stays clear',
        colorVariant: 'violet',
      },
    ],
    goldenRule_ar: 'List Comprehension: [ماذا تريد for كل عنصر in القائمة if الشرط]',
    goldenRule_en: 'List comprehension: [what_you_want for each_item in the_list if condition]',
    checkQuestion_ar: 'اكتب list comprehension لإنشاء قائمة مكعبات الأرقام من 1 إلى 5.',
    checkQuestion_en: 'Write a list comprehension to create a list of cubes of numbers from 1 to 5.',
    checkAnswer_ar: '[x**3 for x in range(1, 6)] ← تعطي [1, 8, 27, 64, 125]',
    checkAnswer_en: '[x**3 for x in range(1, 6)] ← gives [1, 8, 27, 64, 125]',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 17 — 2D Lists: creation & access
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-2dlists-17',
    cardNumber: 17,
    topic: '2d_lists',
    topicName_ar: 'القوائم ثنائية الأبعاد',
    topicName_en: '2D Lists',
    category_ar: 'إنشاء والوصول',
    category_en: 'Creation & Access',
    title_ar: 'القوائم ثنائية الأبعاد — الإنشاء والوصول والحلقات المتداخلة',
    title_en: '2D Lists — Creation, Access & Nested Loops',
    summary_ar: 'القائمة ثنائية الأبعاد هي قائمة من القوائم — كل صف هو قائمة داخلية. تُستخدم للجداول وشبكات البيانات.',
    summary_en: 'A 2D list is a list of lists — each row is an inner list. Used for tables and data grids.',
    blocks: [
      {
        tag_ar: 'الإنشاء',
        tag_en: 'Creation',
        title_ar: 'إنشاء القوائم ثنائية الأبعاد',
        title_en: 'Creating 2D Lists',
        text_ar: 'قائمة ثنائية الأبعاد تُنشأ بوضع قوائم داخل قائمة. كل قائمة داخلية تمثل صفًّا. جميع الصفوف عادةً تحتوي نفس عدد العناصر.',
        text_en: 'A 2D list is created by placing lists inside a list. Each inner list represents a row. All rows usually contain the same number of elements.',
        code: `# جدول 3×3
grid = [
    [1, 2, 3],   # صف 0
    [4, 5, 6],   # صف 1
    [7, 8, 9],   # صف 2
]

print(grid)
# [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

# درجات الطلاب (3 طلاب × 4 مواد)
grades = [
    [85, 90, 78, 92],
    [70, 88, 95, 60],
    [92, 85, 80, 88],
]

rows = len(grades)        # 3 صفوف
cols = len(grades[0])     # 4 أعمدة
print(f"{rows} rows × {cols} cols")`,
        colorVariant: 'slate',
      },
      {
        tag_ar: 'الوصول',
        tag_en: 'Access',
        title_ar: 'الوصول إلى العناصر [صف][عمود]',
        title_en: 'Accessing Elements [row][col]',
        text_ar: 'للوصول إلى عنصر في قائمة ثنائية الأبعاد نستخدم فهرسَين: [row][col]. الأول يختار الصف والثاني يختار العمود داخل ذلك الصف.',
        text_en: 'To access an element in a 2D list use two indices: [row][col]. The first selects the row and the second selects the column within that row.',
        code: `grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

print(grid[0][0])   # 1 (صف 0، عمود 0)
print(grid[1][2])   # 6 (صف 1، عمود 2)
print(grid[2][1])   # 8 (صف 2، عمود 1)
print(grid[-1][-1]) # 9 (آخر صف، آخر عمود)

# تعديل عنصر
grid[0][0] = 100
print(grid[0])   # [100, 2, 3]`,
        colorVariant: 'blue',
      },
      {
        tag_ar: 'حلقات متداخلة',
        tag_en: 'Nested Loops',
        title_ar: 'التكرار بحلقات متداخلة',
        title_en: 'Iterating with Nested Loops',
        text_ar: 'للتكرار على كل عنصر في قائمة ثنائية الأبعاد نستخدم حلقة for خارجية للصفوف وحلقة for داخلية للأعمدة.',
        text_en: 'To iterate over every element in a 2D list, use an outer for loop for rows and an inner for loop for columns.',
        code: `grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

# طريقة 1 — التكرار المباشر
for row in grid:
    for element in row:
        print(element, end=" ")
    print()   # سطر جديد بعد كل صف
# 1 2 3
# 4 5 6
# 7 8 9

# طريقة 2 — باستخدام الفهارس
rows = len(grid)
cols = len(grid[0])
for i in range(rows):
    for j in range(cols):
        print(grid[i][j], end=" ")
    print()`,
        highlight_ar: 'عدد الحلقات المتداخلة = عدد أبعاد القائمة (ثنائية = حلقتان)',
        highlight_en: 'Number of nested loops = number of list dimensions (2D = two loops)',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'grid[i][j] — i هو رقم الصف (الأفقي)، j هو رقم العمود (الرأسي).',
    goldenRule_en: 'grid[i][j] — i is the row number (horizontal), j is the column number (vertical).',
    checkQuestion_ar: 'في قائمة ثنائية الأبعاد grid، ما الكود للوصول للعنصر في الصف الثاني عمود الثالث؟',
    checkQuestion_en: 'In a 2D list called grid, what is the code to access the element in the 2nd row, 3rd column?',
    checkAnswer_ar: 'grid[1][2] — الصفوف والأعمدة تبدأ من الفهرس 0',
    checkAnswer_en: 'grid[1][2] — rows and columns are zero-indexed',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 18 — 2D Lists: operations
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-2dlists-18',
    cardNumber: 18,
    topic: '2d_lists',
    topicName_ar: 'القوائم ثنائية الأبعاد',
    topicName_en: '2D Lists',
    category_ar: 'عمليات شائعة',
    category_en: 'Common Operations',
    title_ar: 'عمليات القوائم ثنائية الأبعاد — التكرار والبحث والتعديل',
    title_en: '2D List Operations — Iterating, Finding & Modifying',
    summary_ar: 'تعلَّم كيف تتكرر على صفوف القائمة الثنائية، وكيف تبحث عن عناصر، وكيف تُجري تعديلات شاملة.',
    summary_en: 'Learn how to iterate over rows of a 2D list, search for elements, and make bulk modifications.',
    blocks: [
      {
        tag_ar: 'تكرار الصفوف',
        tag_en: 'Row Iteration',
        title_ar: 'عمليات على كل صف',
        title_en: 'Operations on Each Row',
        text_ar: 'يمكن معالجة كل صف كقائمة عادية — مجموع الصف، متوسطه، أكبر قيمة فيه، إلخ.',
        text_en: 'Each row can be processed as a regular list — sum, average, max of the row, etc.',
        code: `grades = [
    [85, 90, 78],   # طالب 0
    [70, 88, 95],   # طالب 1
    [92, 85, 80],   # طالب 2
]

names = ["Ali", "Sara", "Omar"]

for i, row in enumerate(grades):
    avg = sum(row) / len(row)
    print(f"{names[i]}: avg = {avg:.1f}")
# Ali:  avg = 84.3
# Sara: avg = 84.3
# Omar: avg = 85.7`,
        colorVariant: 'slate',
      },
      {
        tag_ar: 'بحث',
        tag_en: 'Search',
        title_ar: 'البحث عن عنصر في القائمة الثنائية',
        title_en: 'Searching for an Element in a 2D List',
        text_ar: 'للبحث عن عنصر في قائمة ثنائية نستخدم حلقتين متداخلتين ونتحقق من كل عنصر. يمكن استخدام break للخروج عند الإيجاد.',
        text_en: 'To search for an element in a 2D list, use two nested loops and check each element. Use break to exit when found.',
        code: `def find_element(grid, target):
    for i in range(len(grid)):
        for j in range(len(grid[i])):
            if grid[i][j] == target:
                return (i, j)
    return None

matrix = [
    [5, 12, 3],
    [8, 7, 15],
    [1, 9, 6],
]

pos = find_element(matrix, 15)
if pos:
    print(f"Found at row {pos[0]}, col {pos[1]}")
    # Found at row 1, col 2
else:
    print("Not found")`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'تعديل شامل',
        tag_en: 'Bulk Modification',
        title_ar: 'تعديل جميع عناصر القائمة الثنائية',
        title_en: 'Modifying All Elements in a 2D List',
        text_ar: 'باستخدام الحلقات المتداخلة يمكن تطبيق عملية على كل عنصر في القائمة الثنائية، مثل إضافة قيمة أو تطبيق دالة.',
        text_en: 'Using nested loops you can apply an operation to every element in a 2D list, such as adding a value or applying a function.',
        code: `# إضافة 5 نقاط لكل درجة
grades = [[80, 70, 90], [60, 85, 75]]

for i in range(len(grades)):
    for j in range(len(grades[i])):
        grades[i][j] += 5

print(grades)
# [[85, 75, 95], [65, 90, 80]]

# إنشاء مصفوفة أصفار 3×3 بـ comprehension
zeros = [[0 for _ in range(3)] for _ in range(3)]
print(zeros)
# [[0, 0, 0], [0, 0, 0], [0, 0, 0]]`,
        highlight_ar: '[[0]*3 for _ in range(3)] أفضل من [[0]*3]*3 (تجنب مشكلة المرجع المشترك)',
        highlight_en: '[[0]*3 for _ in range(3)] is safer than [[0]*3]*3 (avoids shared reference issues)',
        colorVariant: 'rose',
      },
    ],
    goldenRule_ar: 'تكرار القائمة الثنائية يحتاج دائمًا حلقتين متداخلتين — الخارجية للصفوف والداخلية للأعمدة.',
    goldenRule_en: 'Iterating a 2D list always requires two nested loops — the outer for rows and the inner for columns.',
    checkQuestion_ar: 'كيف تُنشئ قائمة ثنائية الأبعاد مملوءة بالأصفار حجمها 2×4؟',
    checkQuestion_en: 'How do you create a 2D list filled with zeros of size 2×4?',
    checkAnswer_ar: '[[0 for _ in range(4)] for _ in range(2)]',
    checkAnswer_en: '[[0 for _ in range(4)] for _ in range(2)]',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 19 — Matrix concept & addition
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-matrices-19',
    cardNumber: 19,
    topic: 'matrices',
    topicName_ar: 'المصفوفات',
    topicName_en: 'Matrices',
    category_ar: 'مفهوم المصفوفة وجمعها',
    category_en: 'Matrix Concept & Addition',
    title_ar: 'المصفوفات — المفهوم والتمثيل وجمع المصفوفات',
    title_en: 'Matrices — Concept, Representation & Matrix Addition',
    summary_ar: 'المصفوفة (Matrix) هي جدول مستطيل من الأرقام له صفوف وأعمدة. تُمثَّل في Python بقائمة ثنائية الأبعاد.',
    summary_en: 'A matrix is a rectangular table of numbers with rows and columns. In Python it is represented as a 2D list.',
    blocks: [
      {
        tag_ar: 'المفهوم',
        tag_en: 'Concept',
        title_ar: 'ما هي المصفوفة؟',
        title_en: 'What is a Matrix?',
        text_ar: 'المصفوفة جدول من الأرقام منظَّمة في صفوف وأعمدة. نقول مصفوفة m×n يعني m صف و n عمود. العنصر في الصف i والعمود j يُكتَب A[i][j].',
        text_en: 'A matrix is a table of numbers organized in rows and columns. We say an m×n matrix when it has m rows and n columns. The element at row i, column j is written as A[i][j].',
        code: `# مصفوفة 3×3
A = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

rows = len(A)       # 3
cols = len(A[0])    # 3

print(f"Matrix size: {rows}×{cols}")

# طباعة بشكل منظَّم
for row in A:
    print(row)
# [1, 2, 3]
# [4, 5, 6]
# [7, 8, 9]`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'جمع المصفوفات',
        tag_en: 'Matrix Addition',
        title_ar: 'جمع مصفوفتَين',
        title_en: 'Adding Two Matrices',
        text_ar: 'جمع مصفوفتَين يتم بإضافة كل عنصر من المصفوفة الأولى مع العنصر المقابل في الثانية. يجب أن يكون للمصفوفتَين نفس الأبعاد (m×n).',
        text_en: 'Matrix addition is done by adding each element from the first matrix with the corresponding element in the second. Both matrices must have the same dimensions (m×n).',
        code: `def add_matrices(A, B):
    rows = len(A)
    cols = len(A[0])
    result = [[0] * cols for _ in range(rows)]
    
    for i in range(rows):
        for j in range(cols):
            result[i][j] = A[i][j] + B[i][j]
    
    return result

A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]

C = add_matrices(A, B)
print(C)
# [[6, 8], [10, 12]]
# C[0][0] = 1+5 = 6
# C[0][1] = 2+6 = 8`,
        colorVariant: 'emerald',
      },
      {
        tag_ar: 'قيود الجمع',
        tag_en: 'Addition Rules',
        title_ar: 'شروط ونتائج عمليات المصفوفات',
        title_en: 'Conditions and Results of Matrix Operations',
        text_ar: 'الجمع: يشترط نفس الأبعاد → النتيجة بنفس الأبعاد\nضرب بمقياس (Scalar): اضرب كل عنصر بالرقم → النتيجة بنفس الأبعاد\nنقل (Transpose): يقلب الصفوف والأعمدة',
        text_en: 'Addition: requires same dimensions → result has same dimensions\nScalar multiplication: multiply every element by the number → result has same dimensions\nTranspose: flips rows and columns',
        code: `# ضرب مصفوفة بمقياس (Scalar)
def scalar_multiply(A, k):
    return [[A[i][j] * k for j in range(len(A[0]))]
            for i in range(len(A))]

A = [[1, 2, 3], [4, 5, 6]]
result = scalar_multiply(A, 3)
print(result)
# [[3, 6, 9], [12, 15, 18]]`,
        highlight_ar: 'مصفوفة m×n + مصفوفة m×n = مصفوفة m×n (نفس الأبعاد دائمًا)',
        highlight_en: 'm×n matrix + m×n matrix = m×n matrix (always same dimensions)',
        colorVariant: 'amber',
      },
    ],
    goldenRule_ar: 'لجمع مصفوفتَين يجب أن تكونا بنفس الأبعاد — مصفوفة 2×3 لا تُجمع مع 3×2.',
    goldenRule_en: 'To add two matrices they must have the same dimensions — a 2×3 matrix cannot be added to a 3×2 matrix.',
    checkQuestion_ar: 'ما ناتج [[1,0],[0,1]] + [[5,3],[2,4]]؟',
    checkQuestion_en: 'What is [[1,0],[0,1]] + [[5,3],[2,4]]?',
    checkAnswer_ar: '[[6,3],[2,5]] — نجمع كل عنصر مع مقابله: (1+5=6), (0+3=3), (0+2=2), (1+4=5)',
    checkAnswer_en: '[[6,3],[2,5]] — add each element with its counterpart: (1+5=6), (0+3=3), (0+2=2), (1+4=5)',
  },

  // ─────────────────────────────────────────────────────────────
  // CARD 20 — Matrix multiplication & transpose
  // ─────────────────────────────────────────────────────────────
  {
    id: 'py-matrices-20',
    cardNumber: 20,
    topic: 'matrices',
    topicName_ar: 'المصفوفات',
    topicName_en: 'Matrices',
    category_ar: 'ضرب المصفوفات والنقل',
    category_en: 'Matrix Multiplication & Transpose',
    title_ar: 'ضرب المصفوفات (بالحلقات المتداخلة) ونقل المصفوفة',
    title_en: 'Matrix Multiplication (Nested Loops) & Matrix Transpose',
    summary_ar: 'ضرب المصفوفات يختلف عن الضرب العادي. ونقل المصفوفة يقلب الصفوف والأعمدة.',
    summary_en: 'Matrix multiplication differs from ordinary multiplication. The transpose flips rows and columns.',
    blocks: [
      {
        tag_ar: 'مفهوم الضرب',
        tag_en: 'Multiplication Concept',
        title_ar: 'كيف يعمل ضرب المصفوفات؟',
        title_en: 'How Does Matrix Multiplication Work?',
        text_ar: 'لضرب A (m×n) × B (n×p):\n• عدد أعمدة A يجب أن يساوي عدد صفوف B\n• الناتج C يكون بأبعاد m×p\n• C[i][j] = مجموع حاصل ضرب صف i من A في عمود j من B',
        text_en: 'To multiply A (m×n) × B (n×p):\n• Number of columns in A must equal number of rows in B\n• Result C has dimensions m×p\n• C[i][j] = sum of products of row i of A and column j of B',
        code: `# A(2×3) × B(3×2) = C(2×2)
A = [[1, 2, 3],
     [4, 5, 6]]

B = [[7,  8],
     [9,  10],
     [11, 12]]

# C[0][0] = 1*7 + 2*9 + 3*11 = 7+18+33 = 58
# C[0][1] = 1*8 + 2*10 + 3*12 = 8+20+36 = 64
# C[1][0] = 4*7 + 5*9 + 6*11 = 28+45+66 = 139
# C[1][1] = 4*8 + 5*10 + 6*12 = 32+50+72 = 154`,
        colorVariant: 'violet',
      },
      {
        tag_ar: 'كود الضرب',
        tag_en: 'Multiplication Code',
        title_ar: 'كود ضرب المصفوفات بالحلقات المتداخلة',
        title_en: 'Matrix Multiplication Code with Nested Loops',
        text_ar: 'نحتاج 3 حلقات متداخلة: i للصف في A، j للعمود في B، k لتجميع حاصل الضرب.',
        text_en: 'We need 3 nested loops: i for row in A, j for column in B, k to accumulate the product.',
        code: `def multiply_matrices(A, B):
    m = len(A)      # صفوف A
    n = len(A[0])   # أعمدة A = صفوف B
    p = len(B[0])   # أعمدة B
    
    # مصفوفة نتيجة مملوءة بالأصفار (m×p)
    C = [[0] * p for _ in range(m)]
    
    for i in range(m):       # لكل صف في A
        for j in range(p):   # لكل عمود في B
            for k in range(n):
                C[i][j] += A[i][k] * B[k][j]
    
    return C

A = [[1, 2, 3], [4, 5, 6]]
B = [[7, 8], [9, 10], [11, 12]]
C = multiply_matrices(A, B)
print(C)   # [[58, 64], [139, 154]]`,
        colorVariant: 'rose',
      },
      {
        tag_ar: 'النقل',
        tag_en: 'Transpose',
        title_ar: 'نقل المصفوفة (Transpose)',
        title_en: 'Matrix Transpose',
        text_ar: 'نقل المصفوفة (T) يحوِّل الصفوف إلى أعمدة والأعمدة إلى صفوف. مصفوفة m×n يصبح نقلها n×m. العنصر A[i][j] يصبح A_T[j][i].',
        text_en: 'The matrix transpose (T) converts rows to columns and columns to rows. An m×n matrix becomes n×m after transpose. Element A[i][j] becomes A_T[j][i].',
        code: `def transpose(A):
    rows = len(A)
    cols = len(A[0])
    # مصفوفة نتيجة (cols × rows)
    T = [[0] * rows for _ in range(cols)]
    
    for i in range(rows):
        for j in range(cols):
            T[j][i] = A[i][j]
    
    return T

A = [[1, 2, 3],
     [4, 5, 6]]
# A is 2×3

T = transpose(A)
# T is 3×2
for row in T:
    print(row)
# [1, 4]
# [2, 5]
# [3, 6]`,
        highlight_ar: 'نقل المصفوفة: A[i][j] يصبح T[j][i] — الصفوف تصبح أعمدة',
        highlight_en: 'Transpose: A[i][j] becomes T[j][i] — rows become columns',
        colorVariant: 'amber',
      },
    ],
    comparison: {
      header1_ar: 'جمع المصفوفات',
      header1_en: 'Matrix Addition',
      header2_ar: 'ضرب المصفوفات',
      header2_en: 'Matrix Multiplication',
      rows: [
        {
          aspect_ar: 'الشرط',
          aspect_en: 'Condition',
          col1_ar: 'نفس الأبعاد (m×n)',
          col1_en: 'Same dimensions (m×n)',
          col2_ar: 'أعمدة A = صفوف B',
          col2_en: 'Cols of A = Rows of B',
        },
        {
          aspect_ar: 'أبعاد الناتج',
          aspect_en: 'Result size',
          col1_ar: 'm×n',
          col1_en: 'm×n',
          col2_ar: 'm×p',
          col2_en: 'm×p',
        },
        {
          aspect_ar: 'عدد الحلقات',
          aspect_en: 'Loop count',
          col1_ar: '2 حلقات',
          col1_en: '2 loops',
          col2_ar: '3 حلقات',
          col2_en: '3 loops',
        },
      ],
    },
    goldenRule_ar: 'ضرب المصفوفات ليس تبادليًا: A×B ≠ B×A في الغالب.',
    goldenRule_en: 'Matrix multiplication is NOT commutative: A×B ≠ B×A in general.',
    checkQuestion_ar: 'ما أبعاد ناتج ضرب مصفوفة 3×4 في مصفوفة 4×2؟',
    checkQuestion_en: 'What are the dimensions of the result of multiplying a 3×4 matrix by a 4×2 matrix?',
    checkAnswer_ar: '3×2 — الناتج له صفوف المصفوفة الأولى (3) وأعمدة المصفوفة الثانية (2)',
    checkAnswer_en: '3×2 — the result has the rows of the first matrix (3) and the columns of the second (2)',
  },
];

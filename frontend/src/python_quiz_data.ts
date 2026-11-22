// ============================================================
// Python Review · Interactive Quiz Data
// كويز تفاعلي شامل لمراجعة Python من الأساسيات إلى المصفوفات
// بيانات ثنائية اللغة (عربي + إنجليزي) · نموذج إجابة معتمد
// ============================================================

export interface PythonQuizMcq {
  id: string;
  type: 'MCQ';
  topic: string;
  topicName_ar: string;
  topicName_en: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  question_ar: string;
  question_en: string;
  code_snippet?: string;
  option_a_ar: string; option_a_en: string;
  option_b_ar: string; option_b_en: string;
  option_c_ar: string; option_c_en: string;
  option_d_ar: string; option_d_en: string;
  correct_option: 'A' | 'B' | 'C' | 'D';
  explanation_ar: string;
  explanation_en: string;
}

export interface PythonQuizWritten {
  id: string;
  type: 'WRITTEN';
  topic: string;
  topicName_ar: string;
  topicName_en: string;
  difficulty: 'MEDIUM' | 'HARD';
  question_ar: string;
  question_en: string;
  code_snippet?: string;
  ideal_answer_ar: string;
  ideal_answer_en: string;
  grading_criteria_ar: string[];
  grading_criteria_en: string[];
  marks: number;
}

export type PythonQuizQuestion = PythonQuizMcq | PythonQuizWritten;

export const PYTHON_QUIZ_MCQS: PythonQuizMcq[] = [
  // ── BASICS ──────────────────────────────────────────────
  {
    id: 'py-qz-01',
    type: 'MCQ',
    topic: 'basics',
    topicName_ar: 'أساسيات Python',
    topicName_en: 'Python Basics',
    difficulty: 'EASY',
    question_ar: 'ما الدالة المستخدمة لطباعة نص على الشاشة في Python؟',
    question_en: 'Which function is used to display output on screen in Python?',
    option_a_ar: 'display()', option_a_en: 'display()',
    option_b_ar: 'print()', option_b_en: 'print()',
    option_c_ar: 'write()', option_c_en: 'write()',
    option_d_ar: 'show()', option_d_en: 'show()',
    correct_option: 'B',
    explanation_ar: 'الدالة print() هي الدالة المدمجة في Python لعرض البيانات على الشاشة (الإخراج القياسي).',
    explanation_en: 'print() is Python\'s built-in function for displaying data to standard output (screen).',
  },
  {
    id: 'py-qz-02',
    type: 'MCQ',
    topic: 'basics',
    topicName_ar: 'أساسيات Python',
    topicName_en: 'Python Basics',
    difficulty: 'EASY',
    question_ar: 'ما الرمز المستخدم لكتابة تعليق (Comment) في Python؟',
    question_en: 'Which symbol is used to write a comment in Python?',
    option_a_ar: '//', option_a_en: '//',
    option_b_ar: '/* */', option_b_en: '/* */',
    option_c_ar: '#', option_c_en: '#',
    option_d_ar: '--', option_d_en: '--',
    correct_option: 'C',
    explanation_ar: 'في Python، يُستخدم رمز # لكتابة تعليقات على سطر واحد. التعليقات لا تنفَّذ ويتجاهلها المترجم.',
    explanation_en: 'In Python, # marks a single-line comment. Comments are ignored by the interpreter at runtime.',
  },
  // ── VARIABLES & DATA TYPES ──────────────────────────────
  {
    id: 'py-qz-03',
    type: 'MCQ',
    topic: 'variables',
    topicName_ar: 'المتغيرات وأنواع البيانات',
    topicName_en: 'Variables & Data Types',
    difficulty: 'EASY',
    question_ar: 'ما نوع البيانات (data type) الناتج عن تنفيذ: x = 3.14 ؟',
    question_en: 'What is the data type of x after: x = 3.14?',
    code_snippet: 'x = 3.14\nprint(type(x))',
    option_a_ar: 'int', option_a_en: 'int',
    option_b_ar: 'str', option_b_en: 'str',
    option_c_ar: 'float', option_c_en: 'float',
    option_d_ar: 'bool', option_d_en: 'bool',
    correct_option: 'C',
    explanation_ar: 'القيمة 3.14 تحتوي على فاصلة عشرية، لذا نوعها float (عدد عشري).',
    explanation_en: '3.14 contains a decimal point, so Python assigns it the float (floating-point) type.',
  },
  {
    id: 'py-qz-04',
    type: 'MCQ',
    topic: 'datatypes',
    topicName_ar: 'تحويل أنواع البيانات',
    topicName_en: 'Type Conversion',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What is the output of the following code?',
    code_snippet: 'x = "10"\ny = int(x) + 5\nprint(y)',
    option_a_ar: '"105"', option_a_en: '"105"',
    option_b_ar: '15', option_b_en: '15',
    option_c_ar: 'خطأ في النوع (TypeError)', option_c_en: 'TypeError',
    option_d_ar: '10 + 5', option_d_en: '10 + 5',
    correct_option: 'B',
    explanation_ar: 'int("10") تحوّل النص "10" إلى العدد الصحيح 10، ثم 10 + 5 = 15.',
    explanation_en: 'int("10") converts the string "10" to integer 10, then 10 + 5 = 15.',
  },
  // ── OPERATORS ──────────────────────────────────────────
  {
    id: 'py-qz-05',
    type: 'MCQ',
    topic: 'operators',
    topicName_ar: 'العمليات الحسابية',
    topicName_en: 'Arithmetic Operators',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج العملية: 17 // 5 ؟',
    question_en: 'What is the result of: 17 // 5?',
    option_a_ar: '3.4', option_a_en: '3.4',
    option_b_ar: '2', option_b_en: '2',
    option_c_ar: '3', option_c_en: '3',
    option_d_ar: '5', option_d_en: '5',
    correct_option: 'C',
    explanation_ar: 'العامل // يجري قسمة صحيحة (Floor Division): 17 ÷ 5 = 3.4 → يُقرَّب للأسفل → 3.',
    explanation_en: 'The // operator performs floor (integer) division: 17 ÷ 5 = 3.4, floored to 3.',
  },
  {
    id: 'py-qz-06',
    type: 'MCQ',
    topic: 'operators',
    topicName_ar: 'العمليات الحسابية',
    topicName_en: 'Modulo & Power',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج: 2 ** 4 ؟',
    question_en: 'What is the result of: 2 ** 4?',
    option_a_ar: '8', option_a_en: '8',
    option_b_ar: '6', option_b_en: '6',
    option_c_ar: '16', option_c_en: '16',
    option_d_ar: '24', option_d_en: '24',
    correct_option: 'C',
    explanation_ar: 'العامل ** هو عامل الأس (exponentiation): 2⁴ = 2 × 2 × 2 × 2 = 16.',
    explanation_en: 'The ** operator is exponentiation: 2⁴ = 2 × 2 × 2 × 2 = 16.',
  },
  // ── CONTROL FLOW ───────────────────────────────────────
  {
    id: 'py-qz-07',
    type: 'MCQ',
    topic: 'control_flow',
    topicName_ar: 'التحكم في التدفق',
    topicName_en: 'Control Flow',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What is the output of the following code?',
    code_snippet: 'x = 7\nif x > 10:\n    print("كبير")\nelif x > 5:\n    print("متوسط")\nelse:\n    print("صغير")',
    option_a_ar: 'كبير', option_a_en: 'Large',
    option_b_ar: 'صغير', option_b_en: 'Small',
    option_c_ar: 'متوسط', option_c_en: 'Medium',
    option_d_ar: 'لا ينفذ شيئاً', option_d_en: 'Nothing printed',
    correct_option: 'C',
    explanation_ar: 'القيمة 7 ليست أكبر من 10، لكنها أكبر من 5، لذا ينفَّذ الشرط elif ويُطبَع "متوسط".',
    explanation_en: '7 is not > 10, but 7 > 5 is True, so the elif branch executes and prints "Medium".',
  },
  {
    id: 'py-qz-08',
    type: 'MCQ',
    topic: 'control_flow',
    topicName_ar: 'حلقة for',
    topicName_en: 'for Loop',
    difficulty: 'MEDIUM',
    question_ar: 'كم مرة ستطبع "مرحباً" في الكود التالي؟',
    question_en: 'How many times will "Hello" print in the following code?',
    code_snippet: 'for i in range(3, 8, 2):\n    print("Hello")',
    option_a_ar: '5 مرات', option_a_en: '5 times',
    option_b_ar: '3 مرات', option_b_en: '3 times',
    option_c_ar: '4 مرات', option_c_en: '4 times',
    option_d_ar: '2 مرات', option_d_en: '2 times',
    correct_option: 'B',
    explanation_ar: 'range(3, 8, 2) تنتج: 3, 5, 7 → 3 قيم، إذن تُطبَع 3 مرات.',
    explanation_en: 'range(3, 8, 2) generates: 3, 5, 7 → 3 values, so "Hello" prints 3 times.',
  },
  // ── FUNCTIONS ──────────────────────────────────────────
  {
    id: 'py-qz-09',
    type: 'MCQ',
    topic: 'functions',
    topicName_ar: 'الدوال',
    topicName_en: 'Functions',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What does the following code output?',
    code_snippet: 'def greet(name="طالب"):\n    return "مرحباً " + name\n\nprint(greet())',
    option_a_ar: 'مرحباً', option_a_en: 'Hello',
    option_b_ar: 'مرحباً طالب', option_b_en: 'Hello Student',
    option_c_ar: 'خطأ في الصياغة', option_c_en: 'SyntaxError',
    option_d_ar: 'None', option_d_en: 'None',
    correct_option: 'B',
    explanation_ar: 'الدالة لها قيمة افتراضية للمعامل name="طالب". عند الاستدعاء بدون معامل تُستخدم القيمة الافتراضية.',
    explanation_en: 'The function has a default parameter name="طالب". Calling greet() uses the default, returning "مرحباً طالب".',
  },
  {
    id: 'py-qz-10',
    type: 'MCQ',
    topic: 'functions',
    topicName_ar: 'الدوال والعودة',
    topicName_en: 'Function Return Values',
    difficulty: 'HARD',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What is the output of this code?',
    code_snippet: 'def calc(a, b):\n    return a + b, a * b\n\nsum_val, prod_val = calc(3, 4)\nprint(sum_val, prod_val)',
    option_a_ar: '(7, 12)', option_a_en: '(7, 12)',
    option_b_ar: '7 12', option_b_en: '7 12',
    option_c_ar: '[7, 12]', option_c_en: '[7, 12]',
    option_d_ar: 'خطأ: لا يمكن إرجاع قيمتين', option_d_en: 'Error: cannot return two values',
    correct_option: 'B',
    explanation_ar: 'Python تسمح بإرجاع قيم متعددة كـ tuple. فك التعبئة sum_val, prod_val = (7, 12) → يطبع 7 12.',
    explanation_en: 'Python allows returning multiple values as a tuple. Unpacking sum_val, prod_val = (7, 12) → prints 7 12.',
  },
  // ── LISTS ──────────────────────────────────────────────
  {
    id: 'py-qz-11',
    type: 'MCQ',
    topic: 'lists',
    topicName_ar: 'القوائم',
    topicName_en: 'Lists',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What is the output of the following?',
    code_snippet: 'nums = [10, 20, 30, 40, 50]\nprint(nums[-2])',
    option_a_ar: '30', option_a_en: '30',
    option_b_ar: '40', option_b_en: '40',
    option_c_ar: '50', option_c_en: '50',
    option_d_ar: '20', option_d_en: '20',
    correct_option: 'B',
    explanation_ar: 'الفهرس السالب -2 يعني العنصر الثاني من النهاية. القائمة: [10,20,30,40,50] → -2 → 40.',
    explanation_en: 'Negative index -2 means 2nd from the end. List: [10,20,30,40,50] → index -2 → 40.',
  },
  {
    id: 'py-qz-12',
    type: 'MCQ',
    topic: 'lists',
    topicName_ar: 'عمليات القوائم',
    topicName_en: 'List Operations',
    difficulty: 'MEDIUM',
    question_ar: 'أي من الدوال التالية تُضيف عنصراً في نهاية القائمة؟',
    question_en: 'Which method adds an element to the END of a list?',
    option_a_ar: 'insert()', option_a_en: 'insert()',
    option_b_ar: 'add()', option_b_en: 'add()',
    option_c_ar: 'append()', option_c_en: 'append()',
    option_d_ar: 'push()', option_d_en: 'push()',
    correct_option: 'C',
    explanation_ar: 'الدالة append() تُضيف عنصراً واحداً في نهاية القائمة. insert() تُضيف في موقع محدد.',
    explanation_en: 'append() adds a single element to the END of the list. insert() adds at a specific position.',
  },
  // ── 2D LISTS ───────────────────────────────────────────
  {
    id: 'py-qz-13',
    type: 'MCQ',
    topic: '2d_lists',
    topicName_ar: 'القوائم ثنائية الأبعاد',
    topicName_en: '2D Lists',
    difficulty: 'MEDIUM',
    question_ar: 'ما ناتج تنفيذ الكود التالي؟',
    question_en: 'What is the output of this code?',
    code_snippet: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nprint(grid[1][2])',
    option_a_ar: '5', option_a_en: '5',
    option_b_ar: '6', option_b_en: '6',
    option_c_ar: '3', option_c_en: '3',
    option_d_ar: '8', option_d_en: '8',
    correct_option: 'B',
    explanation_ar: 'grid[1] هو الصف الثاني [4,5,6]، ثم grid[1][2] هو العمود الثالث = 6.',
    explanation_en: 'grid[1] is the 2nd row [4,5,6], then grid[1][2] is the 3rd element = 6.',
  },
  {
    id: 'py-qz-14',
    type: 'MCQ',
    topic: '2d_lists',
    topicName_ar: 'القوائم ثنائية الأبعاد',
    topicName_en: '2D Lists - Nested Loops',
    difficulty: 'HARD',
    question_ar: 'كم مرة تُطبَع كلمة "x" في الكود التالي؟',
    question_en: 'How many times is "x" printed?',
    code_snippet: 'matrix = [[1,2],[3,4],[5,6]]\nfor row in matrix:\n    for item in row:\n        print("x")',
    option_a_ar: '3 مرات', option_a_en: '3 times',
    option_b_ar: '6 مرات', option_b_en: '6 times',
    option_c_ar: '2 مرات', option_c_en: '2 times',
    option_d_ar: '9 مرات', option_d_en: '9 times',
    correct_option: 'B',
    explanation_ar: '3 صفوف × 2 عناصر لكل صف = 6 عمليات طباعة.',
    explanation_en: '3 rows × 2 elements per row = 6 print operations.',
  },
  // ── MATRICES ───────────────────────────────────────────
  {
    id: 'py-qz-15',
    type: 'MCQ',
    topic: 'matrices',
    topicName_ar: 'المصفوفات',
    topicName_en: 'Matrices',
    difficulty: 'HARD',
    question_ar: 'ما ناتج جمع المصفوفتين A و B في العنصر [0][1]؟',
    question_en: 'What is the result of matrix addition A+B at position [0][1]?',
    code_snippet: 'A = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\nC = [[A[i][j] + B[i][j] for j in range(2)] for i in range(2)]\nprint(C[0][1])',
    option_a_ar: '7', option_a_en: '7',
    option_b_ar: '8', option_b_en: '8',
    option_c_ar: '6', option_c_en: '6',
    option_d_ar: '9', option_d_en: '9',
    correct_option: 'B',
    explanation_ar: 'C[0][1] = A[0][1] + B[0][1] = 2 + 6 = 8.',
    explanation_en: 'C[0][1] = A[0][1] + B[0][1] = 2 + 6 = 8.',
  },
];

export const PYTHON_QUIZ_WRITTEN: PythonQuizWritten[] = [
  {
    id: 'py-wt-01',
    type: 'WRITTEN',
    topic: 'control_flow',
    topicName_ar: 'التحكم في التدفق',
    topicName_en: 'Control Flow',
    difficulty: 'MEDIUM',
    question_ar: 'اكتب برنامج Python يستقبل رقماً من المستخدم ويحدد إذا كان زوجياً أم فردياً، ويطبع رسالة مناسبة.',
    question_en: 'Write a Python program that takes a number from the user and prints whether it is even or odd.',
    ideal_answer_ar: `num = int(input("أدخل رقماً: "))
if num % 2 == 0:
    print(str(num) + " عدد زوجي")
else:
    print(str(num) + " عدد فردي")`,
    ideal_answer_en: `num = int(input("Enter a number: "))
if num % 2 == 0:
    print(str(num) + " is even")
else:
    print(str(num) + " is odd")`,
    grading_criteria_ar: [
      'استخدام input() لاستقبال المدخل وتحويله بـ int()',
      'استخدام عامل باقي القسمة % للتحقق من الزوجية',
      'كتابة شرط if/else صحيح',
      'طباعة رسالة مناسبة في كل حالة',
    ],
    grading_criteria_en: [
      'Use input() to receive input and convert with int()',
      'Use modulo % operator to check even/odd',
      'Write correct if/else structure',
      'Print appropriate message for each case',
    ],
    marks: 4,
  },
  {
    id: 'py-wt-02',
    type: 'WRITTEN',
    topic: 'functions',
    topicName_ar: 'الدوال',
    topicName_en: 'Functions',
    difficulty: 'MEDIUM',
    question_ar: 'اكتب دالة Python تُسمى calculate_average تستقبل قائمة من الأرقام وتُرجع متوسطها. ثم استدعِها بقائمة [80, 90, 70, 60].',
    question_en: 'Write a Python function called calculate_average that takes a list of numbers and returns their average. Then call it with [80, 90, 70, 60].',
    ideal_answer_ar: `def calculate_average(numbers):
    total = sum(numbers)
    count = len(numbers)
    return total / count

grades = [80, 90, 70, 60]
avg = calculate_average(grades)
print("المتوسط:", avg)  # 75.0`,
    ideal_answer_en: `def calculate_average(numbers):
    total = sum(numbers)
    count = len(numbers)
    return total / count

grades = [80, 90, 70, 60]
avg = calculate_average(grades)
print("Average:", avg)  # 75.0`,
    grading_criteria_ar: [
      'تعريف الدالة باستخدام def بمعامل واحد',
      'استخدام sum() وlen() أو حلقة تراكمية',
      'إرجاع النتيجة بـ return (ليس طباعتها فقط)',
      'استدعاء الدالة صحيح مع طباعة النتيجة',
    ],
    grading_criteria_en: [
      'Define function with def and one parameter',
      'Use sum() and len() or accumulation loop',
      'Return the result with return (not just print)',
      'Correct function call with output printed',
    ],
    marks: 4,
  },
  {
    id: 'py-wt-03',
    type: 'WRITTEN',
    topic: 'lists',
    topicName_ar: 'القوائم',
    topicName_en: 'Lists',
    difficulty: 'MEDIUM',
    question_ar: 'اكتب كود Python يُنشئ قائمة بأسماء 3 طلاب، يضيف اسماً رابعاً، يرتب القائمة أبجدياً، ثم يطبعها.',
    question_en: 'Write Python code that creates a list of 3 student names, adds a 4th name, sorts the list alphabetically, then prints it.',
    ideal_answer_ar: `students = ["خالد", "منى", "عمر"]
students.append("سارة")
students.sort()
print(students)`,
    ideal_answer_en: `students = ["Khaled", "Mona", "Omar"]
students.append("Sara")
students.sort()
print(students)`,
    grading_criteria_ar: [
      'إنشاء القائمة بثلاثة أسماء صحيحة',
      'استخدام append() لإضافة العنصر الرابع',
      'استخدام sort() لترتيب القائمة',
      'طباعة القائمة النهائية',
    ],
    grading_criteria_en: [
      'Create list with three names correctly',
      'Use append() to add the fourth element',
      'Use sort() to sort alphabetically',
      'Print the final sorted list',
    ],
    marks: 4,
  },
  {
    id: 'py-wt-04',
    type: 'WRITTEN',
    topic: 'matrices',
    topicName_ar: 'المصفوفات',
    topicName_en: 'Matrices',
    difficulty: 'HARD',
    question_ar: 'اكتب دالة Python تُسمى transpose تستقبل مصفوفة (قائمة ثنائية الأبعاد) وتُرجع منقولها (Transpose). جرّبها مع المصفوفة [[1,2,3],[4,5,6]].',
    question_en: 'Write a Python function called transpose that takes a 2D matrix and returns its transpose. Test it with [[1,2,3],[4,5,6]].',
    ideal_answer_ar: `def transpose(matrix):
    rows = len(matrix)
    cols = len(matrix[0])
    result = [[0] * rows for _ in range(cols)]
    for i in range(rows):
        for j in range(cols):
            result[j][i] = matrix[i][j]
    return result

m = [[1, 2, 3], [4, 5, 6]]
print(transpose(m))
# [[1, 4], [2, 5], [3, 6]]`,
    ideal_answer_en: `def transpose(matrix):
    rows = len(matrix)
    cols = len(matrix[0])
    result = [[0] * rows for _ in range(cols)]
    for i in range(rows):
        for j in range(cols):
            result[j][i] = matrix[i][j]
    return result

m = [[1, 2, 3], [4, 5, 6]]
print(transpose(m))
# [[1, 4], [2, 5], [3, 6]]`,
    grading_criteria_ar: [
      'تعريف الدالة بمعامل matrix صحيح',
      'حساب عدد الصفوف والأعمدة صحيحاً',
      'إنشاء مصفوفة النتيجة بالأبعاد المقلوبة',
      'استخدام حلقتين متداخلتين مع result[j][i] = matrix[i][j]',
      'إرجاع المصفوفة المنقولة بـ return',
    ],
    grading_criteria_en: [
      'Define function with matrix parameter correctly',
      'Calculate rows and cols correctly',
      'Create result matrix with swapped dimensions',
      'Use nested loops with result[j][i] = matrix[i][j]',
      'Return the transposed matrix',
    ],
    marks: 5,
  },
  {
    id: 'py-wt-05',
    type: 'WRITTEN',
    topic: '2d_lists',
    topicName_ar: 'القوائم ثنائية الأبعاد',
    topicName_en: '2D Lists',
    difficulty: 'HARD',
    question_ar: 'اكتب كود Python يُنشئ مصفوفة 3×3 تحتوي على الأرقام من 1 إلى 9 (باستخدام حلقتين متداخلتين)، ثم يطبع كل صف على سطر منفصل.',
    question_en: 'Write Python code that creates a 3×3 matrix containing numbers 1 to 9 (using nested loops), then prints each row on a separate line.',
    ideal_answer_ar: `matrix = []
num = 1
for i in range(3):
    row = []
    for j in range(3):
        row.append(num)
        num += 1
    matrix.append(row)

for row in matrix:
    print(row)
# [1, 2, 3]
# [4, 5, 6]
# [7, 8, 9]`,
    ideal_answer_en: `matrix = []
num = 1
for i in range(3):
    row = []
    for j in range(3):
        row.append(num)
        num += 1
    matrix.append(row)

for row in matrix:
    print(row)
# [1, 2, 3]
# [4, 5, 6]
# [7, 8, 9]`,
    grading_criteria_ar: [
      'إنشاء قائمة matrix فارغة',
      'استخدام حلقتين متداخلتين for لبناء المصفوفة',
      'إضافة كل صف للمصفوفة بـ matrix.append(row)',
      'طباعة كل صف على سطر منفصل',
    ],
    grading_criteria_en: [
      'Create empty matrix list',
      'Use nested for loops to build the matrix',
      'Add each row to matrix with matrix.append(row)',
      'Print each row on a separate line',
    ],
    marks: 5,
  },
];

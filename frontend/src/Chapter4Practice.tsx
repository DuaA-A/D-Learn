import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AppContext } from './App';
import type { Ch4LessonId } from './ch4_review_types';
import type { Ch4PracticeQuestion } from './ch4_practice_types';
import { CH4_L1_PRACTICE_QUESTIONS } from './ch4_lesson1_practice_data';
import { CH4_L2_PRACTICE_QUESTIONS } from './ch4_lesson2_practice_data';
import { CH4_L3_PRACTICE_QUESTIONS } from './ch4_lesson3_practice_data';
import { CH4_L4_PRACTICE_QUESTIONS } from './ch4_lesson4_practice_data';

const t = (en: string, ar: string, lang: string) => (lang === 'ar' ? ar : en);
const dir = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

type LessonFilter = 'ALL' | Ch4LessonId;
const VALID_LESSONS: ReadonlyArray<Ch4LessonId> = ['4-1', '4-2', '4-3', '4-4'];

function parseLessonParam(raw: string | null): LessonFilter {
  if (raw && (VALID_LESSONS as ReadonlyArray<string>).includes(raw)) {
    return raw as Ch4LessonId;
  }
  return 'ALL';
}

const LESSON_DESCRIPTIONS: Record<LessonFilter, { title_ar: string; title_en: string; subtitle_ar: string; subtitle_en: string }> = {
  ALL: {
    title_ar: 'بنك تدريبات وتقييمات الوحدة الرابعة كاملة: تصميم الويب والوسائط',
    title_en: 'Unit 4 Full Practice Bank: Web and Media Design',
    subtitle_ar: 'يجمع جميع أسئلة المهام الأدائية والواجبات المنزلية ونماذج التقييم الأسبوعي (A و B و C) من ص 63 إلى ص 86 وتمارين كتاب الوزارة.',
    subtitle_en: 'All official Classroom Tasks, Homework, Weekly Assessments (Models A, B, C) pp. 63–86, and Textbook exercises pp. 75–101.',
  },
  '4-1': {
    title_ar: 'تدريبات الدرس 4-1: أنواع الوسائط وخصائصها',
    title_en: 'Lesson 4-1 Practice: Types & Characteristics of Media',
    subtitle_ar: 'أسئلة كتاب التقييمات (ص 63–67) وكتاب الوزارة حول الوسائط الخمس ونقاط قوة وقيود المواقع.',
    subtitle_en: 'Ministry Assessments (pp. 63–67) & Textbook exercises on the 5 media types and website strengths/constraints.',
  },
  '4-2': {
    title_ar: 'تدريبات الدرس 4-2: تصميم المعلومات وتجربة المستخدم للمواقع',
    title_en: 'Lesson 4-2 Practice: Information Design & UX',
    subtitle_ar: 'أسئلة كتاب التقييمات (ص 68–74) حول Persona وWireframe ومبادئ CRAP وUCD وقابلية الاستخدام والوصول.',
    subtitle_en: 'Ministry Assessments (pp. 68–74) on Persona, Wireframe, CRAP, UCD, usability, and accessibility.',
  },
  '4-3': {
    title_ar: 'تدريبات الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    title_en: 'Lesson 4-3 Practice: Methods for Evaluating Websites',
    subtitle_ar: 'أسئلة كتاب التقييمات (ص 75–80) حول التقييم النوعي والكمي وPV ومعدل الارتداد وCVR والتقييم الإرشادي.',
    subtitle_en: 'Ministry Assessments (pp. 75–80) on Qualitative/Quantitative evaluation, PV, Bounce Rate, CVR, and Heuristics.',
  },
  '4-4': {
    title_ar: 'تدريبات الدرس 4-4: عملية التحسين التكراري للمواقع',
    title_en: 'Lesson 4-4 Practice: Iterative Improvement Process',
    subtitle_ar: 'أسئلة كتاب التقييمات (ص 81–86) حول دورة PDCA والتفكير التصميمي واختبار A/B.',
    subtitle_en: 'Ministry Assessments (pp. 81–86) on the PDCA cycle, Design Thinking, and A/B testing.',
  },
};

export default function Chapter4Practice() {
  const { lang } = React.useContext(AppContext);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramLesson = searchParams.get('lesson');
  const [lessonFilter, setLessonFilter] = useState<LessonFilter>(() => parseLessonParam(paramLesson));

  useEffect(() => {
    setLessonFilter(parseLessonParam(paramLesson));
  }, [paramLesson]);

  const [typeFilter, setTypeFilter] = useState<'ALL' | 'MCQ' | 'TF' | 'MATCHING' | 'WRITTEN'>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'EASY' | 'MEDIUM' | 'HARD'>('ALL');
  const [search, setSearch] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [revealedWritten, setRevealedWritten] = useState<Record<string, boolean>>({});

  const allQuestions: Ch4PracticeQuestion[] = [
    ...CH4_L1_PRACTICE_QUESTIONS,
    ...CH4_L2_PRACTICE_QUESTIONS,
    ...CH4_L3_PRACTICE_QUESTIONS,
    ...CH4_L4_PRACTICE_QUESTIONS,
  ];

  const lessonQuestions =
    lessonFilter === 'ALL'
      ? allQuestions
      : allQuestions.filter(q => q.lesson === lessonFilter);

  const filteredQuestions = lessonQuestions.filter(q => {
    if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
    if (difficultyFilter !== 'ALL' && q.difficulty !== difficultyFilter) return false;
    if (search.trim() !== '') {
      const s = search.toLowerCase();
      const inAr = q.question_ar.toLowerCase().includes(s) || q.ideal_answer_ar.toLowerCase().includes(s);
      const inEn = q.question_en.toLowerCase().includes(s) || q.ideal_answer_en.toLowerCase().includes(s);
      if (!inAr && !inEn) return false;
    }
    return true;
  });

  const handleSelectLesson = (lKey: LessonFilter) => {
    setLessonFilter(lKey);
    if (lKey === 'ALL') {
      searchParams.delete('lesson');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ lesson: lKey });
    }
  };

  const activeMeta = LESSON_DESCRIPTIONS[lessonFilter];
  const mcqCount = lessonQuestions.filter(q => q.type === 'MCQ').length;
  const tfCount = lessonQuestions.filter(q => q.type === 'TF').length;
  const matchingCount = lessonQuestions.filter(q => q.type === 'MATCHING').length;
  const writtenCount = lessonQuestions.filter(q => q.type === 'WRITTEN').length;

  return (
    <div className="min-h-screen bg-slate-50 text-primary-navy pb-20" dir={dir(lang)}>
      {/* Header */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
            >
              {t('Back to Dashboard', 'العودة للرئيسية', lang)}
            </button>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                {mcqCount} {t('MCQ', 'اختيار من متعدد', lang)}
              </span>
              {tfCount > 0 && (
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30">
                  {tfCount} {t('True/False', 'صح/خطأ', lang)}
                </span>
              )}
              {matchingCount > 0 && (
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30">
                  {matchingCount} {t('Matching', 'توصيل', lang)}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                {writtenCount} {t('Written', 'مقالي', lang)}
              </span>
            </div>
          </div>

          <h1 className="text-xl sm:text-3xl font-black mb-2">
            {lang === 'ar' ? activeMeta.title_ar : activeMeta.title_en}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm font-medium max-w-3xl leading-relaxed">
            {lang === 'ar' ? activeMeta.subtitle_ar : activeMeta.subtitle_en}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['ALL', '4-1', '4-2', '4-3', '4-4'] as LessonFilter[]).map(lKey => (
              <button
                key={lKey}
                type="button"
                onClick={() => handleSelectLesson(lKey)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  lessonFilter === lKey ? 'bg-blue-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lKey === 'ALL' ? t('All Lessons', 'جميع الدروس', lang) : `${t('Lesson', 'الدرس', lang)} ${lKey}`}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {(['ALL', 'MCQ', 'TF', 'MATCHING', 'WRITTEN'] as const).map(tp => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    typeFilter === tp ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tp === 'ALL'
                    ? t('All Types', 'كل الأنواع', lang)
                    : tp === 'MCQ'
                      ? t('MCQ', 'اختياري', lang)
                      : tp === 'TF'
                        ? t('True/False', 'صح/خطأ', lang)
                        : tp === 'MATCHING'
                          ? t('Matching', 'توصيل', lang)
                          : t('Written', 'مقالي', lang)}
                </button>
              ))}
              {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map(df => (
                <button
                  key={df}
                  type="button"
                  onClick={() => setDifficultyFilter(df)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    difficultyFilter === df ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {df === 'ALL' ? t('All Levels', 'كل المستويات', lang) : df}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('Search questions...', 'ابحث في الأسئلة...', lang)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white focus:outline-none focus:border-blue-500 min-w-[220px]"
            />
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const selected = selectedOptions[q.id];
            const isCorrect = selected && selected === q.correct_option;
            const isRevealed = !!revealedWritten[q.id];
            const opts = lang === 'ar' ? q.options_ar : q.options_en;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.02, 0.2) }}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black">
                      #{idx + 1}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
                      {q.lesson}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                      {q.type === 'MCQ'
                        ? t('MCQ', 'اختيار من متعدد', lang)
                        : q.type === 'TF'
                          ? t('True / False', 'صح أم خطأ', lang)
                          : q.type === 'MATCHING'
                            ? t('Matching', 'توصيل', lang)
                            : t('Written', 'سؤال مقالي', lang)}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">
                    {lang === 'ar' ? q.source_ar : q.source_en}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-relaxed">
                  {lang === 'ar' ? q.question_ar : q.question_en}
                </h3>

                {(q.type === 'MCQ' || q.type === 'TF' || q.type === 'MATCHING') && opts && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {opts.map(opt => {
                      const isThisSelected = selected === opt.key;
                      const isThisCorrect = q.correct_option === opt.key;
                      let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                      if (selected) {
                        if (isThisCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        else if (isThisSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSelectedOptions(prev => ({ ...prev, [q.id]: opt.key }))}
                          className={`p-3 rounded-xl border text-start text-xs sm:text-sm font-medium transition-all cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-black me-2">{opt.key})</span>
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                )}

                {(q.type === 'MCQ' || q.type === 'TF' || q.type === 'MATCHING') && selected && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm font-bold ${
                      isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div>{lang === 'ar' ? q.ideal_answer_ar : q.ideal_answer_en}</div>
                    {(q.explanation_ar || q.explanation_en) && (
                      <div className="mt-1 font-medium text-xs opacity-90">
                        {lang === 'ar' ? q.explanation_ar : q.explanation_en}
                      </div>
                    )}
                  </div>
                )}

                {q.type === 'WRITTEN' && (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setRevealedWritten(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer"
                    >
                      {isRevealed ? t('Hide Model Answer', 'إخفاء الإجابة النموذجية', lang) : t('Show Model Answer', 'عرض الإجابة النموذجية', lang)}
                    </button>
                    {isRevealed && (
                      <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {lang === 'ar' ? q.ideal_answer_ar : q.ideal_answer_en}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

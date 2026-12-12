import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { addDoc, collection, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import { AppContext } from './App';
import { Ch4LessonId, Ch4QuizMcq, Ch4QuizWritten } from './ch4_quiz_types';
import { CH4_L1_QUIZ_MCQS, CH4_L1_QUIZ_WRITTEN } from './ch4_lesson1_quiz_data';
import { CH4_L2_QUIZ_MCQS, CH4_L2_QUIZ_WRITTEN } from './ch4_lesson2_quiz_data';
import { CH4_L3_QUIZ_MCQS, CH4_L3_QUIZ_WRITTEN } from './ch4_lesson3_quiz_data';
import { CH4_L4_QUIZ_MCQS, CH4_L4_QUIZ_WRITTEN } from './ch4_lesson4_quiz_data';

export type Ch4QuizScope = Ch4LessonId | 'ALL';

const ALL_MCQS: Ch4QuizMcq[] = [
  ...CH4_L1_QUIZ_MCQS,
  ...CH4_L2_QUIZ_MCQS,
  ...CH4_L3_QUIZ_MCQS,
  ...CH4_L4_QUIZ_MCQS,
];

const ALL_WRITTEN: Ch4QuizWritten[] = [
  ...CH4_L1_QUIZ_WRITTEN,
  ...CH4_L2_QUIZ_WRITTEN,
  ...CH4_L3_QUIZ_WRITTEN,
  ...CH4_L4_QUIZ_WRITTEN,
];

const SCOPE_META: Record<
  Ch4QuizScope,
  {
    lessonId: string;
    label_en: string;
    label_ar: string;
    title_en: string;
    title_ar: string;
    durationSec: number;
  }
> = {
  ALL: {
    lessonId: 'ch4-unit-quiz',
    label_en: 'Full Chapter 4',
    label_ar: 'الوحدة الرابعة كاملة',
    title_en: 'Chapter 4 Comprehensive Exam (Web & Media Design)',
    title_ar: 'الامتحان الشامل — الوحدة الرابعة (تصميم الويب والوسائط)',
    durationSec: 1800,
  },
  '4-1': {
    lessonId: 'ch4-l1-quiz',
    label_en: '4-1 Media',
    label_ar: '4-1 الوسائط',
    title_en: 'Lesson 4-1 Quiz: Media Types & Roles',
    title_ar: 'اختبار الدرس 4-1: أنواع الوسائط وأدوارها',
    durationSec: 900,
  },
  '4-2': {
    lessonId: 'ch4-l2-quiz',
    label_en: '4-2 UCD & CRAP',
    label_ar: '4-2 CRAP و UCD',
    title_en: 'Lesson 4-2 Quiz: UCD & CRAP Principles',
    title_ar: 'اختبار الدرس 4-2: التصميم المتمركز حول المستخدم ومبادئ CRAP',
    durationSec: 900,
  },
  '4-3': {
    lessonId: 'ch4-l3-quiz',
    label_en: '4-3 Analytics',
    label_ar: '4-3 التحليل والتقييم',
    title_en: 'Lesson 4-3 Quiz: Analytics & Evaluation',
    title_ar: 'اختبار الدرس 4-3: التحليل والتقييم',
    durationSec: 900,
  },
  '4-4': {
    lessonId: 'ch4-l4-quiz',
    label_en: '4-4 Improvement',
    label_ar: '4-4 التحسين المستمر',
    title_en: 'Lesson 4-4 Quiz: Continuous Improvement',
    title_ar: 'اختبار الدرس 4-4: التحسين المستمر',
    durationSec: 900,
  },
};

function parseScopeFromSearch(search: string, fallback: Ch4QuizScope): Ch4QuizScope {
  const params = new URLSearchParams(search);
  const raw = params.get('lesson');
  if (raw === '4-1' || raw === '4-2' || raw === '4-3' || raw === '4-4' || raw === 'ALL') {
    return raw;
  }
  return fallback;
}

export default function Chapter4RealQuiz({
  initialLesson = 'ALL',
}: {
  initialLesson?: Ch4QuizScope;
}) {
  const { user, profile, lang } = React.useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const isAr = lang === 'ar';

  const [scope, setScope] = useState<Ch4QuizScope>(() =>
    parseScopeFromSearch(location.search, initialLesson)
  );
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(SCOPE_META[scope].durationSec);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [xpEarned, setXpEarned] = useState<number>(0);

  useEffect(() => {
    const next = parseScopeFromSearch(location.search, initialLesson);
    setScope(next);
  }, [location.search, initialLesson]);

  const mcqs = useMemo(
    () => (scope === 'ALL' ? ALL_MCQS : ALL_MCQS.filter((q) => q.lesson === scope)),
    [scope]
  );

  const writtens = useMemo(
    () => (scope === 'ALL' ? ALL_WRITTEN : ALL_WRITTEN.filter((q) => q.lesson === scope)),
    [scope]
  );

  const meta = SCOPE_META[scope];

  const resetQuizForScope = (nextScope: Ch4QuizScope) => {
    setScope(nextScope);
    setMcqAnswers({});
    setWrittenAnswers({});
    setTimeLeft(SCOPE_META[nextScope].durationSec);
    setSubmitted(false);
    setSubmitting(false);
    setXpEarned(0);
  };

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, scope]);

  const correctMcqCount = useMemo(() => {
    let c = 0;
    for (const q of mcqs) {
      if (mcqAnswers[q.id] === q.correct_option) c++;
    }
    return c;
  }, [mcqs, mcqAnswers]);

  const scorePercent = mcqs.length > 0 ? Math.round((correctMcqCount / mcqs.length) * 100) : 0;

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);

    try {
      const timeSpentSeconds = Math.max(0, meta.durationSec - timeLeft);

      if (user) {
        const questionSnapshot = mcqs.map((q) => ({
          id: q.id,
          type: 'MCQ',
          question_ar: q.question_ar,
          question_en: q.question_en,
          option_a_ar: q.option_a_ar,
          option_a_en: q.option_a_en,
          option_b_ar: q.option_b_ar,
          option_b_en: q.option_b_en,
          option_c_ar: q.option_c_ar,
          option_c_en: q.option_c_en,
          option_d_ar: q.option_d_ar,
          option_d_en: q.option_d_en,
          correct_option: q.correct_option,
          explanation_ar: q.explanation_ar,
          explanation_en: q.explanation_en,
        }));

        const writtenSnapshot = writtens.map((w) => ({
          id: w.id,
          type: 'WRITTEN',
          question_ar: w.question_ar,
          question_en: w.question_en,
          ideal_answer_ar: w.ideal_answer_ar,
          ideal_answer_en: w.ideal_answer_en,
          grading_criteria_ar: w.grading_criteria_ar,
          grading_criteria_en: w.grading_criteria_en,
          marks: w.marks,
        }));

        await addDoc(collection(db, 'assessment_results'), {
          userId: user.uid,
          userName: profile?.name || user.displayName || 'Student',
          userEmail: user.email || '',
          lessonId: meta.lessonId,
          quizTitle_ar: meta.title_ar,
          quizTitle_en: meta.title_en,
          score: scorePercent,
          totalMCQ: mcqs.length,
          correctMCQ: correctMcqCount,
          writtenCount: writtens.length,
          answers: mcqAnswers,
          writtenAnswers,
          questionSnapshot,
          mcqSnapshot: questionSnapshot,
          writtenSnapshot,
          timeSpentSeconds,
          submittedAt: new Date().toISOString(),
        });

        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const data = userSnap.data();
          const currentCompleted: string[] = Array.isArray(data.completedAssessments)
            ? data.completedAssessments
            : [];
          const isFirstTime = !currentCompleted.includes(meta.lessonId);
          const earned = isFirstTime ? 100 : 30;
          const nextCompleted = isFirstTime
            ? [...currentCompleted, meta.lessonId]
            : currentCompleted;
          const nextXp = (data.xp || 0) + earned;

          await updateDoc(userRef, {
            xp: nextXp,
            completedAssessments: nextCompleted,
          });
          setXpEarned(earned);
        }
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Error submitting Chapter 4 quiz:', err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (timeLeft === 0 && !submitted && !submitting) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredMcqCount = Object.keys(mcqAnswers).length;
  const answeredWrittenCount = Object.values(writtenAnswers).filter((v) => v.trim().length > 0).length;

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold border border-white/15"
            >
              <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              <span>{isAr ? 'العودة للرئيسية' : 'Back to Dashboard'}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-black text-sm border ${
                  timeLeft < 120
                    ? 'bg-rose-500/20 border-rose-400/40 text-rose-200 animate-pulse'
                    : 'bg-white/10 border-white/15 text-teal-100'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
              {xpEarned > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-900 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>+{xpEarned} XP</span>
                </div>
              )}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {isAr ? meta.title_ar : meta.title_en}
          </h1>
          <p className="text-teal-100/80 text-sm mt-1">
            {isAr
              ? `${mcqs.length} أسئلة اختيار من متعدد + ${writtens.length} أسئلة مقالية (تصحيح فوري وإرسال للمعلم)`
              : `${mcqs.length} Applied MCQs + ${writtens.length} Written Questions (Instant review & Tutor sync)`}
          </p>

          {/* Scope selector */}
          <div className="flex flex-wrap gap-2 mt-5">
            {(['ALL', '4-1', '4-2', '4-3', '4-4'] as Ch4QuizScope[]).map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => resetQuizForScope(sc)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  scope === sc
                    ? 'bg-white text-slate-900 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                }`}
              >
                {isAr ? SCOPE_META[sc].label_ar : SCOPE_META[sc].label_en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
        {submitted && (
          <div className="mb-6 rounded-3xl bg-white border-2 border-teal-200 shadow-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex flex-col items-center justify-center font-black">
                  <span className="text-2xl leading-none">{scorePercent}%</span>
                  <span className="text-[10px] opacity-80">MCQ</span>
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    {isAr ? 'تم تسليم الاختبار بنجاح!' : 'Assessment Submitted!'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {isAr
                      ? `أجبت بشكل صحيح على ${correctMcqCount} من ${mcqs.length} في الاختيار من متعدد، وتم حفظ إجاباتك المقالية لمراجعة المعلم.`
                      : `You scored ${correctMcqCount}/${mcqs.length} on MCQs. Your written answers are saved for tutor review.`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => resetQuizForScope(scope)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? 'إعادة المحاولة' : 'Retake Quiz'}</span>
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* MCQ Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-teal-600" />
                {isAr
                  ? `أولاً: أسئلة الاختيار من متعدد (${answeredMcqCount}/${mcqs.length})`
                  : `Part 1: Multiple Choice (${answeredMcqCount}/${mcqs.length})`}
              </h2>
            </div>

            <div className="space-y-4">
              {mcqs.map((q, idx) => {
                const chosen = mcqAnswers[q.id];
                const isRight = chosen === q.correct_option;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl bg-white border p-5 shadow-sm transition-all ${
                      submitted
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/20'
                          : 'border-rose-300 bg-rose-50/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="text-xs font-black px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                        Q{idx + 1} • {q.lesson}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {isAr ? q.lessonName_ar : q.lessonName_en}
                      </span>
                    </div>

                    <p className="text-base font-bold text-slate-900 leading-relaxed mb-4">
                      {isAr ? q.question_ar : q.question_en}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                        const optText =
                          opt === 'A'
                            ? isAr
                              ? q.option_a_ar
                              : q.option_a_en
                            : opt === 'B'
                              ? isAr
                                ? q.option_b_ar
                                : q.option_b_en
                              : opt === 'C'
                                ? isAr
                                  ? q.option_c_ar
                                  : q.option_c_en
                                : isAr
                                  ? q.option_d_ar
                                  : q.option_d_en;
                        const selected = chosen === opt;
                        const correctOpt = q.correct_option === opt;

                        let btnCls =
                          'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700';
                        if (!submitted && selected) {
                          btnCls =
                            'border-teal-500 bg-teal-50 text-teal-900 ring-2 ring-teal-500/20';
                        } else if (submitted && correctOpt) {
                          btnCls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        } else if (submitted && selected && !correctOpt) {
                          btnCls = 'border-rose-500 bg-rose-50 text-rose-900';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setMcqAnswers((prev) => ({ ...prev, [q.id]: opt }))
                            }
                            className={`text-start p-3 rounded-xl border text-sm transition-all flex items-start gap-2.5 ${btnCls}`}
                          >
                            <span className="w-6 h-6 shrink-0 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-black">
                              {opt}
                            </span>
                            <span className="flex-1">{optText}</span>
                            {submitted && correctOpt && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            )}
                            {submitted && selected && !correctOpt && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700">
                        <span className="font-black text-teal-700">
                          {isAr ? 'التفسير: ' : 'Explanation: '}
                        </span>
                        {isAr ? q.explanation_ar : q.explanation_en}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Written Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                {isAr
                  ? `ثانياً: الأسئلة المقالية (${answeredWrittenCount}/${writtens.length})`
                  : `Part 2: Written Questions (${answeredWrittenCount}/${writtens.length})`}
              </h2>
            </div>

            <div className="space-y-4">
              {writtens.map((w, idx) => (
                <div
                  key={w.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-black px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      W{idx + 1} • {w.lesson} • {w.marks} {isAr ? 'درجات' : 'pts'}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {isAr ? w.lessonName_ar : w.lessonName_en}
                    </span>
                  </div>

                  <p className="text-base font-bold text-slate-900 leading-relaxed mb-3">
                    {isAr ? w.question_ar : w.question_en}
                  </p>

                  <textarea
                    rows={4}
                    disabled={submitted}
                    value={writtenAnswers[w.id] || ''}
                    onChange={(e) =>
                      setWrittenAnswers((prev) => ({ ...prev, [w.id]: e.target.value }))
                    }
                    placeholder={
                      isAr
                        ? 'اكتب إجابتك النموذجية هنا بوضوح...'
                        : 'Write your clear, complete answer here...'
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />

                  {submitted && (
                    <div className="mt-4 space-y-2 rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-sm">
                      <div className="font-black text-emerald-900">
                        {isAr ? 'الإجابة النموذجية:' : 'Model Answer:'}
                      </div>
                      <p className="text-emerald-950 whitespace-pre-line leading-relaxed">
                        {isAr ? w.ideal_answer_ar : w.ideal_answer_en}
                      </p>
                      <div className="pt-2 border-t border-emerald-200/70">
                        <span className="font-bold text-xs text-emerald-800">
                          {isAr ? 'معايير التصحيح:' : 'Grading Criteria:'}
                        </span>
                        <ul className="list-disc list-inside text-xs text-emerald-900 mt-1 space-y-0.5">
                          {(isAr ? w.grading_criteria_ar : w.grading_criteria_en).map(
                            (c, i) => (
                              <li key={i}>{c}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {!submitted && (
            <div className="sticky bottom-4 z-20 flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-black text-base shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                <span>
                  {submitting
                    ? isAr
                      ? 'جاري التسليم...'
                      : 'Submitting...'
                    : isAr
                      ? 'تسليم الاختبار وحساب النتيجة'
                      : 'Submit Quiz & Earn XP'}
                </span>
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

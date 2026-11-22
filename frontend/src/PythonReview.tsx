import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from './App';
import { PYTHON_REVIEW_FLASHCARDS, PYTHON_TOPICS } from './python_review_data';
import type { PythonReviewFlashcard } from './python_review_data';
import {
  PYTHON_QUIZ_MCQS,
  PYTHON_QUIZ_WRITTEN,
} from './python_quiz_data';
import type { PythonQuizMcq, PythonQuizWritten } from './python_quiz_data';

// ── Translation helpers ─────────────────────────────────────
const t = (en: string, ar: string, lang: string) => (lang === 'ar' ? ar : en);
const dir = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

// ── Color variant maps ──────────────────────────────────────
const COLOR_VARIANTS: Record<string, { bg: string; border: string; tag: string; text: string; code: string }> = {
  blue:    { bg: 'bg-blue-50',    border: 'border-blue-200',    tag: 'bg-blue-100 text-blue-800',    text: 'text-blue-900',    code: 'bg-blue-950 text-blue-100' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', tag: 'bg-emerald-100 text-emerald-800', text: 'text-emerald-900', code: 'bg-emerald-950 text-emerald-100' },
  violet:  { bg: 'bg-violet-50',  border: 'border-violet-200',  tag: 'bg-violet-100 text-violet-800',  text: 'text-violet-900',  code: 'bg-violet-950 text-violet-100' },
  amber:   { bg: 'bg-amber-50',   border: 'border-amber-200',   tag: 'bg-amber-100 text-amber-800',   text: 'text-amber-900',   code: 'bg-amber-950 text-amber-100' },
  rose:    { bg: 'bg-rose-50',    border: 'border-rose-200',    tag: 'bg-rose-100 text-rose-800',    text: 'text-rose-900',    code: 'bg-rose-950 text-rose-100' },
  cyan:    { bg: 'bg-cyan-50',    border: 'border-cyan-200',    tag: 'bg-cyan-100 text-cyan-800',    text: 'text-cyan-900',    code: 'bg-cyan-950 text-cyan-100' },
  slate:   { bg: 'bg-slate-50',   border: 'border-slate-200',   tag: 'bg-slate-100 text-slate-800',   text: 'text-slate-900',   code: 'bg-slate-950 text-slate-100' },
};

const TOPIC_COLORS: Record<string, string> = {
  blue: 'bg-blue-600', emerald: 'bg-emerald-600', violet: 'bg-violet-600',
  amber: 'bg-amber-500', rose: 'bg-rose-600', cyan: 'bg-cyan-600', slate: 'bg-slate-600',
};

type ViewMode = 'home' | 'flashcards' | 'quiz';
type QuizPhase = 'intro' | 'mcq' | 'written' | 'results';

// ── MAIN COMPONENT ─────────────────────────────────────────
export default function PythonReview() {
  const navigate = useNavigate();
  const ctx = useContext(AppContext);
  const lang = ctx?.lang ?? 'ar';

  const [view, setView] = useState<ViewMode>('home');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [checkRevealed, setCheckRevealed] = useState(false);
  const [goldenRevealed, setGoldenRevealed] = useState(false);

  // Quiz state
  const [quizPhase, setQuizPhase] = useState<QuizPhase>('intro');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [mcqRevealed, setMcqRevealed] = useState<Record<string, boolean>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [writtenRevealed, setWrittenRevealed] = useState<Record<string, boolean>>({});
  const [quizScore, setQuizScore] = useState(0);

  // ── Filtered cards ───────────────────────────────────────
  const filteredCards: PythonReviewFlashcard[] = selectedTopic === 'ALL'
    ? PYTHON_REVIEW_FLASHCARDS
    : PYTHON_REVIEW_FLASHCARDS.filter(c => c.topic === selectedTopic);

  useEffect(() => {
    setCardIndex(0);
    setCheckRevealed(false);
    setGoldenRevealed(false);
  }, [selectedTopic]);

  const currentCard = filteredCards[cardIndex];

  // ── Quiz MCQs filtered by topic ─────────────────────────
  const quizMcqs = selectedTopic === 'ALL'
    ? PYTHON_QUIZ_MCQS
    : PYTHON_QUIZ_MCQS.filter(q => q.topic === selectedTopic);

  const quizWritten = selectedTopic === 'ALL'
    ? PYTHON_QUIZ_WRITTEN
    : PYTHON_QUIZ_WRITTEN.filter(q => q.topic === selectedTopic);

  // ── Score calculation ────────────────────────────────────
  const calculateScore = () => {
    let correct = 0;
    quizMcqs.forEach(q => {
      if (mcqAnswers[q.id] === q.correct_option) correct++;
    });
    setQuizScore(correct);
    setQuizPhase('results');
  };

  // ── HOME VIEW ────────────────────────────────────────────
  if (view === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" dir={dir(lang)}>
        {/* Header */}
        <div className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
            </button>
            <div>
              <p className="text-xs font-medium text-blue-600 uppercase tracking-widest">
                {t('Interactive Review', 'مراجعة تفاعلية', lang)}
              </p>
              <h1 className="text-xl font-bold text-slate-900">
                {t('Python — From Basics to Matrices', 'Python — من الأساسيات إلى المصفوفات', lang)}
              </h1>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Hero stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { num: PYTHON_REVIEW_FLASHCARDS.length, label_ar: 'بطاقة مراجعة', label_en: 'Review Cards', color: 'blue' },
              { num: PYTHON_QUIZ_MCQS.length, label_ar: 'سؤال اختيار متعدد', label_en: 'MCQ Questions', color: 'violet' },
              { num: PYTHON_QUIZ_WRITTEN.length, label_ar: 'سؤال مقالي', label_en: 'Written Questions', color: 'rose' },
            ].map(stat => (
              <div key={stat.label_en} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
                <div className={`text-3xl font-black text-${stat.color}-600 mb-1`}>{stat.num}</div>
                <div className="text-sm text-slate-600 font-medium">{t(stat.label_en, stat.label_ar, lang)}</div>
              </div>
            ))}
          </div>

          {/* Topic filter */}
          <div className="mb-8">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">
              {t('Select Topic', 'اختر الموضوع', lang)}
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTopic('ALL')}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${selectedTopic === 'ALL' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}`}
              >
                {t('All Topics', 'جميع المواضيع', lang)}
              </button>
              {PYTHON_TOPICS.map(topic => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${selectedTopic === topic.id ? `${TOPIC_COLORS[topic.color]} text-white border-transparent` : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}`}
                >
                  {t(topic.name_en, topic.name_ar, lang)}
                  <span className="ml-1.5 text-xs opacity-70">
                    ({selectedTopic === topic.id
                      ? PYTHON_REVIEW_FLASHCARDS.filter(c => c.topic === topic.id).length
                      : PYTHON_REVIEW_FLASHCARDS.filter(c => c.topic === topic.id).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Action cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Flashcard Review */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-blue-100 shadow-md p-6 cursor-pointer"
              onClick={() => { setView('flashcards'); setCardIndex(0); setCheckRevealed(false); setGoldenRevealed(false); }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded-sm" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('Visual Review Cards', 'بطاقات المراجعة المرئية', lang)}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {t(
                  `${filteredCards.length} structured cards with examples, code, and inline self-checks`,
                  `${filteredCards.length} بطاقة منظمة مع أمثلة وكود وأسئلة اختبار فورية`,
                  lang
                )}
              </p>
              <div className="flex items-center gap-2">
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {t('Start Review', 'ابدأ المراجعة', lang)}
                </span>
                <span className="text-blue-500 text-sm">→</span>
              </div>
            </motion.div>

            {/* Quiz */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-violet-100 shadow-md p-6 cursor-pointer"
              onClick={() => { setView('quiz'); setQuizPhase('intro'); setMcqAnswers({}); setMcqRevealed({}); setWrittenAnswers({}); setWrittenRevealed({}); setQuizScore(0); }}
            >
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-violet-600 rounded-full" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {t('Interactive Quiz', 'الكويز التفاعلي', lang)}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {t(
                  `${quizMcqs.length} MCQ + ${quizWritten.length} written questions with instant feedback`,
                  `${quizMcqs.length} اختيار متعدد + ${quizWritten.length} أسئلة مقالية مع تصحيح فوري`,
                  lang
                )}
              </p>
              <div className="flex items-center gap-2">
                <span className="bg-violet-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {t('Start Quiz', 'ابدأ الكويز', lang)}
                </span>
                <span className="text-violet-500 text-sm">→</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // ── FLASHCARD VIEW ───────────────────────────────────────
  if (view === 'flashcards') {
    if (!currentCard) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-slate-500 mb-4">{t('No cards for this topic.', 'لا توجد بطاقات لهذا الموضوع.', lang)}</p>
            <button onClick={() => setView('home')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              {t('Back', 'رجوع', lang)}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" dir={dir(lang)}>
        {/* Top bar */}
        <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <button onClick={() => setView('home')} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
            </button>
            <div className="flex-1 text-center">
              <p className="text-xs text-slate-500 font-medium">
                {t(currentCard.topicName_en, currentCard.topicName_ar, lang)}
              </p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="flex gap-1">
                  {filteredCards.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${i === cardIndex ? 'w-6 bg-blue-600' : i < cardIndex ? 'w-2 bg-blue-300' : 'w-2 bg-slate-200'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-sm font-bold text-slate-600">
              {cardIndex + 1}/{filteredCards.length}
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentCard.id}-${cardIndex}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {/* Card header */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 mb-4">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                      {t(currentCard.category_en, currentCard.category_ar, lang)}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">#{currentCard.cardNumber}</span>
                </div>
                <h2 className="text-xl font-black text-slate-900 leading-snug mb-2">
                  {t(currentCard.title_en, currentCard.title_ar, lang)}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {t(currentCard.summary_en, currentCard.summary_ar, lang)}
                </p>
              </div>

              {/* Blocks */}
              <div className="space-y-4 mb-4">
                {currentCard.blocks.map((block, bi) => {
                  const cv = COLOR_VARIANTS[block.colorVariant ?? 'slate'];
                  return (
                    <div key={bi} className={`rounded-xl border ${cv.border} ${cv.bg} p-5`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cv.tag}`}>
                          {t(block.tag_en, block.tag_ar, lang)}
                        </span>
                      </div>
                      <h3 className={`font-bold text-sm mb-2 ${cv.text}`}>
                        {t(block.title_en, block.title_ar, lang)}
                      </h3>
                      <p className="text-slate-700 text-sm leading-relaxed mb-3">
                        {t(block.text_en, block.text_ar, lang)}
                      </p>
                      {block.code && (
                        <pre className={`text-xs font-mono rounded-lg p-3 overflow-x-auto leading-relaxed ${cv.code}`}>
                          {block.code}
                        </pre>
                      )}
                      {(block.highlight_en || block.highlight_ar) && (
                        <div className={`mt-3 text-xs font-semibold italic border-l-2 pl-3 ${cv.border} ${cv.text}`}>
                          {t(block.highlight_en ?? '', block.highlight_ar ?? '', lang)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Comparison table */}
              {currentCard.comparison && (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-4">
                  <div className="grid grid-cols-3 bg-slate-800 text-white text-xs font-bold">
                    <div className="p-3 text-slate-300">{t('Aspect', 'وجه المقارنة', lang)}</div>
                    <div className="p-3">{t(currentCard.comparison.header1_en, currentCard.comparison.header1_ar, lang)}</div>
                    <div className="p-3">{t(currentCard.comparison.header2_en, currentCard.comparison.header2_ar, lang)}</div>
                  </div>
                  {currentCard.comparison.rows.map((row, ri) => (
                    <div key={ri} className={`grid grid-cols-3 text-sm ${ri % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                      <div className="p-3 font-semibold text-slate-700 border-r border-slate-100">
                        {t(row.aspect_en, row.aspect_ar, lang)}
                      </div>
                      <div className="p-3 text-slate-600 border-r border-slate-100">
                        {t(row.col1_en, row.col1_ar, lang)}
                      </div>
                      <div className="p-3 text-slate-600">
                        {t(row.col2_en, row.col2_ar, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Golden Rule */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">
                    {t('Golden Rule', 'القاعدة الذهبية', lang)}
                  </span>
                </div>
                <AnimatePresence>
                  {goldenRevealed ? (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-amber-900 font-semibold text-sm"
                    >
                      {t(currentCard.goldenRule_en, currentCard.goldenRule_ar, lang)}
                    </motion.p>
                  ) : (
                    <button
                      onClick={() => setGoldenRevealed(true)}
                      className="text-xs text-amber-700 font-semibold underline underline-offset-2"
                    >
                      {t('Tap to reveal the golden rule', 'اضغط لإظهار القاعدة الذهبية', lang)}
                    </button>
                  )}
                </AnimatePresence>
              </div>

              {/* Check Yourself */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest">
                    {t('Check Yourself', 'اختبر نفسك', lang)}
                  </span>
                </div>
                <p className="text-indigo-900 font-semibold text-sm mb-3">
                  {t(currentCard.checkQuestion_en, currentCard.checkQuestion_ar, lang)}
                </p>
                <AnimatePresence>
                  {checkRevealed ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-white border border-indigo-200 rounded-lg p-3"
                    >
                      <p className="text-indigo-800 text-sm font-medium">
                        {t(currentCard.checkAnswer_en, currentCard.checkAnswer_ar, lang)}
                      </p>
                    </motion.div>
                  ) : (
                    <button
                      onClick={() => setCheckRevealed(true)}
                      className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      {t('Show Answer', 'أظهر الإجابة', lang)}
                    </button>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => { setCardIndex(i => Math.max(0, i - 1)); setCheckRevealed(false); setGoldenRevealed(false); }}
                  disabled={cardIndex === 0}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
                  {t('Previous', 'السابق', lang)}
                </button>

                {cardIndex < filteredCards.length - 1 ? (
                  <button
                    onClick={() => { setCardIndex(i => i + 1); setCheckRevealed(false); setGoldenRevealed(false); }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-all"
                  >
                    {t('Next Card', 'البطاقة التالية', lang)}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                  </button>
                ) : (
                  <button
                    onClick={() => { setView('quiz'); setQuizPhase('intro'); setMcqAnswers({}); setMcqRevealed({}); setWrittenAnswers({}); setWrittenRevealed({}); setQuizScore(0); }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-violet-600 text-white hover:bg-violet-700 transition-all"
                  >
                    {t('Start Quiz', 'ابدأ الكويز', lang)}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // ── QUIZ VIEW ────────────────────────────────────────────
  if (view === 'quiz') {
    // INTRO
    if (quizPhase === 'intro') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-50 flex items-center justify-center p-4" dir={dir(lang)}>
          <div className="max-w-lg w-full bg-white rounded-2xl border border-violet-100 shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <div className="w-8 h-8 bg-violet-600 rounded-lg" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 mb-2">
              {t('Python Mastery Quiz', 'كويز إتقان Python', lang)}
            </h1>
            <p className="text-slate-600 text-sm mb-6">
              {t(
                `${quizMcqs.length} MCQ questions + ${quizWritten.length} written problems covering ${selectedTopic === 'ALL' ? 'all Python topics' : PYTHON_TOPICS.find(tp => tp.id === selectedTopic)?.name_en}`,
                `${quizMcqs.length} سؤال اختيار متعدد + ${quizWritten.length} أسئلة مقالية تغطي ${selectedTopic === 'ALL' ? 'جميع موضوعات Python' : PYTHON_TOPICS.find(tp => tp.id === selectedTopic)?.name_ar}`,
                lang
              )}
            </p>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { n: quizMcqs.length, l_ar: 'اختيار متعدد', l_en: 'MCQ' },
                { n: quizWritten.length, l_ar: 'مقالي', l_en: 'Written' },
                { n: quizMcqs.length + quizWritten.reduce((s, q) => s + q.marks, 0), l_ar: 'إجمالي الدرجات', l_en: 'Total Marks' },
              ].map(stat => (
                <div key={stat.l_en} className="bg-violet-50 rounded-xl p-3">
                  <div className="text-2xl font-black text-violet-700">{stat.n}</div>
                  <div className="text-xs text-slate-600 font-medium">{t(stat.l_en, stat.l_ar, lang)}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setView('home')}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                {t('Back', 'رجوع', lang)}
              </button>
              <button
                onClick={() => setQuizPhase('mcq')}
                className="flex-1 px-4 py-3 rounded-xl bg-violet-600 text-white font-bold text-sm hover:bg-violet-700 transition-colors"
              >
                {t('Start MCQ', 'ابدأ الاختيار المتعدد', lang)}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // MCQ PHASE
    if (quizPhase === 'mcq') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-violet-50" dir={dir(lang)}>
          <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
              <button onClick={() => setQuizPhase('intro')} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <span className="text-sm font-bold text-slate-700">
                {t(`MCQ — ${quizMcqs.length} Questions`, `اختيار متعدد — ${quizMcqs.length} سؤال`, lang)}
              </span>
              <span className="text-sm text-violet-600 font-semibold">
                {Object.keys(mcqAnswers).length}/{quizMcqs.length}
              </span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
            {quizMcqs.map((q, qi) => {
              const answered = mcqAnswers[q.id];
              const revealed = mcqRevealed[q.id];
              const isCorrect = answered === q.correct_option;

              return (
                <div key={q.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  {/* Question meta */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full">
                      Q{qi + 1}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {t(q.topicName_en, q.topicName_ar, lang)}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ml-auto ${q.difficulty === 'EASY' ? 'bg-emerald-100 text-emerald-700' : q.difficulty === 'MEDIUM' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                      {t(q.difficulty, q.difficulty === 'EASY' ? 'سهل' : q.difficulty === 'MEDIUM' ? 'متوسط' : 'صعب', lang)}
                    </span>
                  </div>

                  <p className="font-semibold text-slate-900 mb-3 leading-relaxed">
                    {t(q.question_en, q.question_ar, lang)}
                  </p>

                  {q.code_snippet && (
                    <pre className="bg-slate-900 text-slate-100 text-xs font-mono rounded-lg p-3 mb-4 overflow-x-auto leading-relaxed">
                      {q.code_snippet}
                    </pre>
                  )}

                  {/* Options */}
                  <div className="space-y-2 mb-4">
                    {(['A', 'B', 'C', 'D'] as const).map(opt => {
                      const textKey = `option_${opt.toLowerCase()}_${lang === 'ar' ? 'ar' : 'en'}` as keyof typeof q;
                      const text = q[textKey] as string;
                      const isChosen = answered === opt;
                      const isCorrectOpt = q.correct_option === opt;

                      let btnClass = 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';
                      if (revealed) {
                        if (isCorrectOpt) btnClass = 'border-2 border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        else if (isChosen && !isCorrectOpt) btnClass = 'border-2 border-rose-400 bg-rose-50 text-rose-800';
                      } else if (isChosen) {
                        btnClass = 'border-2 border-violet-500 bg-violet-50 text-violet-900 font-bold';
                      }

                      return (
                        <button
                          key={opt}
                          disabled={revealed}
                          onClick={() => setMcqAnswers(a => ({ ...a, [q.id]: opt }))}
                          className={`w-full text-left rounded-xl p-3 transition-all text-sm flex items-center gap-3 ${btnClass}`}
                        >
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${isChosen || (revealed && isCorrectOpt) ? 'bg-current text-white' : 'bg-slate-200 text-slate-600'}`}
                            style={isChosen || (revealed && isCorrectOpt) ? { background: revealed ? (isCorrectOpt ? '#059669' : '#f43f5e') : '#7c3aed', color: 'white' } : {}}>
                            {opt}
                          </span>
                          <span>{text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Reveal / explanation */}
                  {answered && !revealed && (
                    <button
                      onClick={() => setMcqRevealed(r => ({ ...r, [q.id]: true }))}
                      className="text-xs font-semibold text-violet-700 underline underline-offset-2"
                    >
                      {t('Check Answer', 'تحقق من الإجابة', lang)}
                    </button>
                  )}
                  {revealed && (
                    <div className={`rounded-xl p-3 text-sm ${isCorrect ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}`}>
                      <p className={`font-bold mb-1 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrect ? t('Correct!', 'إجابة صحيحة!', lang) : t('Incorrect', 'إجابة خاطئة', lang)}
                      </p>
                      <p className={`text-xs leading-relaxed ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                        {t(q.explanation_en, q.explanation_ar, lang)}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Go to written */}
            <div className="flex justify-center pb-8">
              <button
                onClick={() => setQuizPhase('written')}
                className="px-8 py-3 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition-colors shadow-md"
              >
                {t('Continue to Written Questions', 'تابع إلى الأسئلة المقالية', lang)}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // WRITTEN PHASE
    if (quizPhase === 'written') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50" dir={dir(lang)}>
          <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
              <button onClick={() => setQuizPhase('mcq')} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
              </button>
              <span className="text-sm font-bold text-slate-700">
                {t('Written Questions', 'الأسئلة المقالية', lang)}
              </span>
              <span className="text-sm text-indigo-600 font-semibold">
                {quizWritten.reduce((s, q) => s + q.marks, 0)} {t('marks', 'درجة', lang)}
              </span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
            {quizWritten.map((q, qi) => {
              const revealed = writtenRevealed[q.id];

              return (
                <div key={q.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                      {t('Written', 'مقالي', lang)} {qi + 1}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{t(q.topicName_en, q.topicName_ar, lang)}</span>
                    <span className="ml-auto text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                      {q.marks} {t('marks', 'درجة', lang)}
                    </span>
                  </div>

                  <p className="font-semibold text-slate-900 mb-3 leading-relaxed">
                    {t(q.question_en, q.question_ar, lang)}
                  </p>

                  {q.code_snippet && (
                    <pre className="bg-slate-900 text-slate-100 text-xs font-mono rounded-lg p-3 mb-4 overflow-x-auto">
                      {q.code_snippet}
                    </pre>
                  )}

                  <textarea
                    value={writtenAnswers[q.id] ?? ''}
                    onChange={e => setWrittenAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                    placeholder={t('Write your answer or code here...', 'اكتب إجابتك أو الكود هنا...', lang)}
                    rows={6}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 mb-3"
                    dir="ltr"
                  />

                  <button
                    onClick={() => setWrittenRevealed(r => ({ ...r, [q.id]: true }))}
                    className="text-xs font-semibold text-indigo-700 underline underline-offset-2 mb-3 block"
                  >
                    {t('Show Model Answer', 'أظهر الإجابة النموذجية', lang)}
                  </button>

                  {revealed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-3"
                    >
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <p className="text-xs font-bold text-emerald-700 mb-2 uppercase tracking-widest">
                          {t('Model Answer', 'الإجابة النموذجية', lang)}
                        </p>
                        <pre className="text-xs font-mono text-emerald-900 whitespace-pre-wrap leading-relaxed">
                          {t(q.ideal_answer_en, q.ideal_answer_ar, lang)}
                        </pre>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <p className="text-xs font-bold text-blue-700 mb-2 uppercase tracking-widest">
                          {t('Grading Criteria', 'معايير التصحيح', lang)}
                        </p>
                        <ul className="space-y-1">
                          {(lang === 'ar' ? q.grading_criteria_ar : q.grading_criteria_en).map((c, ci) => (
                            <li key={ci} className="text-xs text-blue-800 flex items-start gap-2">
                              <span className="text-blue-500 mt-0.5 shrink-0">+1</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}

            <div className="flex justify-center pb-8">
              <button
                onClick={calculateScore}
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-md"
              >
                {t('See MCQ Results', 'عرض نتيجة الاختيار المتعدد', lang)}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // RESULTS
    if (quizPhase === 'results') {
      const pct = quizMcqs.length > 0 ? Math.round((quizScore / quizMcqs.length) * 100) : 0;
      const grade = pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F';
      const gradeColors: Record<string, string> = { A: 'text-emerald-600', B: 'text-blue-600', C: 'text-amber-600', D: 'text-orange-600', F: 'text-rose-600' };

      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex items-center justify-center p-4" dir={dir(lang)}>
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center">
            <div className={`text-6xl font-black mb-2 ${gradeColors[grade]}`}>{grade}</div>
            <div className="text-3xl font-black text-slate-900 mb-1">{pct}%</div>
            <p className="text-slate-600 text-sm mb-6">
              {quizScore}/{quizMcqs.length} {t('MCQ correct', 'إجابة صحيحة في الاختيار المتعدد', lang)}
            </p>

            <div className="w-full bg-slate-100 rounded-full h-3 mb-8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                className={`h-3 rounded-full ${pct >= 70 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setView('flashcards'); setCardIndex(0); setCheckRevealed(false); setGoldenRevealed(false); }}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                {t('Review Again', 'راجع مرة أخرى', lang)}
              </button>
              <button
                onClick={() => setView('home')}
                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors"
              >
                {t('Home', 'الرئيسية', lang)}
              </button>
            </div>
          </div>
        </div>
      );
    }
  }

  return null;
}

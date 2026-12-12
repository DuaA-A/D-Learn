import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Printer,
  Maximize2,
  X,
  Sparkles,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  Layers,
  BookOpen,
  FlaskConical,
} from 'lucide-react';
import { AppContext } from './App';
import type { BlockColorVariant, Ch4LessonId, Ch4ReviewFlashcard, InteractiveLabId } from './ch4_review_types';
import { CHAPTER4_L1_REVIEW_FLASHCARDS } from './ch4_lesson1_review_data';
import { CHAPTER4_L2_REVIEW_FLASHCARDS } from './ch4_lesson2_review_data';
import { CHAPTER4_L3_REVIEW_FLASHCARDS } from './ch4_lesson3_review_data';
import { CHAPTER4_L4_REVIEW_FLASHCARDS } from './ch4_lesson4_review_data';
import MediaMixerLab from './ch4/labs/MediaMixerLab';
import CrapUxPlaygroundLab from './ch4/labs/CrapUxPlaygroundLab';
import AnalyticsEvaluationLab from './ch4/labs/AnalyticsEvaluationLab';
import IterativeImprovementLab from './ch4/labs/IterativeImprovementLab';

const t = (en: string, ar: string, lang: string) => (lang === 'ar' ? ar : en);
const dir = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

type LessonFilter = 'ALL' | Ch4LessonId;
type ViewMode = 'SLIDES' | 'BOOKLET' | 'LAB';

const VALID_LESSONS: ReadonlyArray<Ch4LessonId> = ['4-1', '4-2', '4-3', '4-4'];

function parseLessonFilter(raw: string | null | undefined): LessonFilter {
  if (raw && (VALID_LESSONS as ReadonlyArray<string>).includes(raw)) {
    return raw as Ch4LessonId;
  }
  return '4-1';
}

const LESSON_THEMES: Record<
  LessonFilter,
  {
    code: LessonFilter;
    badge: string;
    activeTab: string;
    cardBorder: string;
    name_ar: string;
    name_en: string;
    short_ar: string;
    short_en: string;
    subtitle_ar: string;
    subtitle_en: string;
  }
> = {
  ALL: {
    code: 'ALL',
    badge: 'bg-blue-100 text-blue-900 border-blue-300',
    activeTab: 'bg-blue-700 text-white shadow-md shadow-blue-700/20',
    cardBorder: 'border-blue-300 ring-1 ring-blue-200',
    name_ar: 'الوحدة الرابعة: تصميم الويب والوسائط (كاملة)',
    name_en: 'Unit 4: Web and Media Design (Complete)',
    short_ar: 'جميع الدروس (35)',
    short_en: 'All Lessons (35)',
    subtitle_ar: 'استوديو المراجعة التفاعلي لجميع دروس الوحدة الرابعة (4-1 إلى 4-4) بالتشبيهات والجداول والمختبرات الحية.',
    subtitle_en: 'Interactive study studio covering all Unit 4 lessons (4-1 to 4-4) with analogies, tables, and live labs.',
  },
  '4-1': {
    code: '4-1',
    badge: 'bg-sky-100 text-sky-900 border-sky-300',
    activeTab: 'bg-sky-700 text-white shadow-md shadow-sky-700/20',
    cardBorder: 'border-sky-300 ring-1 ring-sky-200',
    name_ar: 'الدرس 4-1: أنواع الوسائط وخصائصها',
    name_en: 'Lesson 4-1: Types and Characteristics of Media',
    short_ar: '4-1 (الوسائط)',
    short_en: '4-1 (Media)',
    subtitle_ar: 'مقارنة التلفزيون والراديو والصحيفة والموقع وSNS، نقاط قوة وقيود المواقع، والاختيار والدمج حسب الغرض.',
    subtitle_en: 'TV, Radio, Newspaper, Website & SNS comparison, website strengths/constraints, and cross-media selection.',
  },
  '4-2': {
    code: '4-2',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    activeTab: 'bg-indigo-700 text-white shadow-md shadow-indigo-700/20',
    cardBorder: 'border-indigo-300 ring-1 ring-indigo-200',
    name_ar: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم للمواقع',
    name_en: 'Lesson 4-2: Information Design and UX for Websites',
    short_ar: '4-2 (تجربة المستخدم)',
    short_en: '4-2 (UX & CRAP)',
    subtitle_ar: 'شخصية المستخدم (Persona)، المخطط الهيكلي (Wireframe)، مبادئ CRAP الأربعة، ونهج UCD وقابلية الاستخدام والوصول.',
    subtitle_en: 'Persona, Wireframe, the 4 CRAP design principles, User-Centered Design (UCD), usability & accessibility.',
  },
  '4-3': {
    code: '4-3',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    activeTab: 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20',
    cardBorder: 'border-emerald-300 ring-1 ring-emerald-200',
    name_ar: 'الدرس 4-3: طرق تقييم المواقع الإلكترونية',
    name_en: 'Lesson 4-3: Methods for Evaluating Websites',
    short_ar: '4-3 (التقييم)',
    short_en: '4-3 (Evaluation)',
    subtitle_ar: 'التقييم النوعي والكمي، تحليلات الويب (PV، معدل الارتداد، CVR)، والتقييم الإرشادي وقواعده الثلاث.',
    subtitle_en: 'Qualitative vs Quantitative evaluation, Web Analytics (PV, Bounce Rate, CVR), and Heuristic evaluation.',
  },
  '4-4': {
    code: '4-4',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    activeTab: 'bg-amber-600 text-white shadow-md shadow-amber-600/20',
    cardBorder: 'border-amber-300 ring-1 ring-amber-200',
    name_ar: 'الدرس 4-4: عملية التحسين التكراري للمواقع',
    name_en: 'Lesson 4-4: The Iterative Improvement Process for Websites',
    short_ar: '4-4 (التحسين التكراري)',
    short_en: '4-4 (Iteration)',
    subtitle_ar: 'دورة التحسين المستمر PDCA، التفكير التصميمي غير الخطي (5 مراحل)، وقواعد اختبار A/B.',
    subtitle_en: 'PDCA continuous improvement cycle, 5-mode flexible Design Thinking, and single-variable A/B testing.',
  },
};

const BLOCK_COLOR_STYLES: Record<
  BlockColorVariant,
  {
    cardBg: string;
    cardBorder: string;
    topBorder: string;
    badgeBg: string;
    tagBg: string;
    tagBorder: string;
    titleColor: string;
    highlightBg: string;
    highlightText: string;
    highlightBorder: string;
  }
> = {
  blue: {
    cardBg: 'bg-gradient-to-b from-blue-50/90 to-white',
    cardBorder: 'border-blue-200/90',
    topBorder: 'border-t-blue-600',
    badgeBg: 'bg-blue-600 text-white',
    tagBg: 'bg-blue-100 text-blue-900',
    tagBorder: 'border-blue-200',
    titleColor: 'text-blue-950',
    highlightBg: 'bg-blue-100/70',
    highlightText: 'text-blue-950',
    highlightBorder: 'border-blue-200',
  },
  emerald: {
    cardBg: 'bg-gradient-to-b from-emerald-50/90 to-white',
    cardBorder: 'border-emerald-200/90',
    topBorder: 'border-t-emerald-600',
    badgeBg: 'bg-emerald-600 text-white',
    tagBg: 'bg-emerald-100 text-emerald-900',
    tagBorder: 'border-emerald-200',
    titleColor: 'text-emerald-950',
    highlightBg: 'bg-emerald-100/70',
    highlightText: 'text-emerald-950',
    highlightBorder: 'border-emerald-200',
  },
  violet: {
    cardBg: 'bg-gradient-to-b from-purple-50/90 to-white',
    cardBorder: 'border-purple-200/90',
    topBorder: 'border-t-purple-600',
    badgeBg: 'bg-purple-600 text-white',
    tagBg: 'bg-purple-100 text-purple-900',
    tagBorder: 'border-purple-200',
    titleColor: 'text-purple-950',
    highlightBg: 'bg-purple-100/70',
    highlightText: 'text-purple-950',
    highlightBorder: 'border-purple-200',
  },
  amber: {
    cardBg: 'bg-gradient-to-b from-amber-50/90 to-white',
    cardBorder: 'border-amber-200/90',
    topBorder: 'border-t-amber-500',
    badgeBg: 'bg-amber-500 text-white',
    tagBg: 'bg-amber-100 text-amber-900',
    tagBorder: 'border-amber-200',
    titleColor: 'text-amber-950',
    highlightBg: 'bg-amber-100/70',
    highlightText: 'text-amber-950',
    highlightBorder: 'border-amber-200',
  },
  rose: {
    cardBg: 'bg-gradient-to-b from-rose-50/90 to-white',
    cardBorder: 'border-rose-200/90',
    topBorder: 'border-t-rose-500',
    badgeBg: 'bg-rose-500 text-white',
    tagBg: 'bg-rose-100 text-rose-900',
    tagBorder: 'border-rose-200',
    titleColor: 'text-rose-950',
    highlightBg: 'bg-rose-100/70',
    highlightText: 'text-rose-950',
    highlightBorder: 'border-rose-200',
  },
  cyan: {
    cardBg: 'bg-gradient-to-b from-cyan-50/90 to-white',
    cardBorder: 'border-cyan-200/90',
    topBorder: 'border-t-cyan-600',
    badgeBg: 'bg-cyan-600 text-white',
    tagBg: 'bg-cyan-100 text-cyan-900',
    tagBorder: 'border-cyan-200',
    titleColor: 'text-cyan-950',
    highlightBg: 'bg-cyan-100/70',
    highlightText: 'text-cyan-950',
    highlightBorder: 'border-cyan-200',
  },
  slate: {
    cardBg: 'bg-gradient-to-b from-slate-100/90 to-white',
    cardBorder: 'border-slate-300/90',
    topBorder: 'border-t-slate-600',
    badgeBg: 'bg-slate-700 text-white',
    tagBg: 'bg-slate-200 text-slate-800',
    tagBorder: 'border-slate-300',
    titleColor: 'text-slate-900',
    highlightBg: 'bg-slate-200/60',
    highlightText: 'text-slate-900',
    highlightBorder: 'border-slate-300',
  },
};

const DEFAULT_COLOR_ORDER: BlockColorVariant[] = ['blue', 'emerald', 'violet', 'amber', 'rose', 'cyan'];

function getGridColsClass(count: number): string {
  switch (count) {
    case 1:
      return 'grid-cols-1';
    case 2:
      return 'grid-cols-1 md:grid-cols-2';
    case 3:
      return 'grid-cols-1 md:grid-cols-3';
    case 4:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    case 5:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5';
    default:
      return 'grid-cols-1 md:grid-cols-3';
  }
}

function renderLabById(labId: InteractiveLabId) {
  switch (labId) {
    case 'media-mixer':
      return <MediaMixerLab />;
    case 'crap-playground':
      return <CrapUxPlaygroundLab />;
    case 'analytics-detective':
      return <AnalyticsEvaluationLab />;
    case 'pdca-ab-lab':
      return <IterativeImprovementLab />;
  }
}

export default function Chapter4ReviewBooklet({
  embedded = false,
  initialLesson,
}: {
  embedded?: boolean;
  initialLesson?: LessonFilter;
}) {
  const { lang } = React.useContext(AppContext);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramLesson = searchParams.get('lesson');
  const resolvedInitial: LessonFilter = initialLesson
    ? initialLesson
    : parseLessonFilter(paramLesson);

  const [selectedLesson, setSelectedLesson] = useState<LessonFilter>(resolvedInitial);
  const [viewMode, setViewMode] = useState<ViewMode>('SLIDES');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [previewImage, setPreviewImage] = useState<{ src: string; caption: string } | null>(null);

  const isSingleLessonLocked = embedded || Boolean(initialLesson);

  useEffect(() => {
      if (initialLesson) {
        setSelectedLesson(initialLesson);
        setCurrentIndex(0);
      } else if (!embedded) {
        setSelectedLesson(parseLessonFilter(paramLesson));
      }
    }, [paramLesson, embedded, initialLesson]);

  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('DLEARN_CH4_FLASHCARDS_MASTERED');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {};
  });

  const toggleMastery = (cardId: string) => {
    setMasteredCards(prev => {
      const next = { ...prev, [cardId]: !prev[cardId] };
      try {
        localStorage.setItem('DLEARN_CH4_FLASHCARDS_MASTERED', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleAnswer = (cardId: string) => {
    setRevealedAnswers(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const allCards: Ch4ReviewFlashcard[] = [
    ...CHAPTER4_L1_REVIEW_FLASHCARDS,
    ...CHAPTER4_L2_REVIEW_FLASHCARDS,
    ...CHAPTER4_L3_REVIEW_FLASHCARDS,
    ...CHAPTER4_L4_REVIEW_FLASHCARDS,
  ];

  const cards: Ch4ReviewFlashcard[] =
    selectedLesson === 'ALL'
      ? allCards
      : selectedLesson === '4-1'
        ? CHAPTER4_L1_REVIEW_FLASHCARDS
        : selectedLesson === '4-2'
          ? CHAPTER4_L2_REVIEW_FLASHCARDS
          : selectedLesson === '4-3'
            ? CHAPTER4_L3_REVIEW_FLASHCARDS
            : CHAPTER4_L4_REVIEW_FLASHCARDS;

  const totalCards = cards.length;

  useEffect(() => {
    if (currentIndex >= totalCards) {
      setCurrentIndex(0);
    }
  }, [currentIndex, totalCards]);

  const handleSelectLesson = (lesson: LessonFilter) => {
    setSelectedLesson(lesson);
    setCurrentIndex(0);
    if (!embedded) {
      if (lesson === 'ALL') {
        searchParams.delete('lesson');
        setSearchParams(searchParams);
      } else {
        setSearchParams({ lesson });
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'SLIDES') return;
      if (e.key === 'ArrowRight') {
        if (lang === 'ar') handlePrev();
        else handleNext();
      } else if (e.key === 'ArrowLeft') {
        if (lang === 'ar') handleNext();
        else handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, currentIndex, totalCards, lang]);

  const totalMastered = cards.filter(c => masteredCards[c.id]).length;
  const masteryPercentage = totalCards > 0 ? Math.round((totalMastered / totalCards) * 100) : 0;
  const activeCard = cards[currentIndex];
  const activeTheme = LESSON_THEMES[selectedLesson];

  const labsForScope: InteractiveLabId[] =
    selectedLesson === 'ALL'
      ? ['media-mixer', 'crap-playground', 'analytics-detective', 'pdca-ab-lab']
      : selectedLesson === '4-1'
        ? ['media-mixer']
        : selectedLesson === '4-2'
          ? ['crap-playground']
          : selectedLesson === '4-3'
            ? ['analytics-detective']
            : ['pdca-ab-lab'];

  return (
    <div className="min-h-screen bg-slate-50 text-primary-navy pb-20 print:bg-white print:pb-0" dir={dir(lang)}>
      {/* Top Hero Header */}
      {!embedded && (
        <div className="bg-slate-900 text-white border-b border-slate-800 print:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 hover:text-white transition-colors border border-slate-700 cursor-pointer"
              >
                {t('Back to Dashboard', 'العودة للرئيسية', lang)}
              </button>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-500/15 text-blue-300 border border-blue-500/30">
                  {t('Unit 4 Interactive Studio', 'استوديو الوحدة الرابعة التفاعلي', lang)}
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                  {totalCards} {t('Smart Cards', 'بطاقة ذكية', lang)}
                </span>
              </div>
            </div>

            <h1 className="text-xl sm:text-3xl font-black mb-2 tracking-tight">
              {lang === 'ar' ? activeTheme.name_ar : activeTheme.name_en}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-medium max-w-2xl leading-relaxed mb-5">
              {lang === 'ar' ? activeTheme.subtitle_ar : activeTheme.subtitle_en}
            </p>

            {/* Mastery Progress Bar */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">
                  {t('Mastery Progress', 'مؤشر إتقان البطاقات', lang)} ({lang === 'ar' ? activeTheme.short_ar : activeTheme.short_en})
                </span>
                <span className="text-sky-400 font-mono text-xs sm:text-sm">
                  {totalMastered} / {totalCards} {t('Mastered', 'متقنة', lang)} ({masteryPercentage}%)
                </span>
              </div>
              <div className="w-full bg-slate-700/60 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${masteryPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar: Lesson Filter (only when not locked to a single lesson) + Mode Switcher + Print */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm mb-6 flex flex-col lg:flex-row items-center justify-between gap-3 print:hidden">
          {!isSingleLessonLocked ? (
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 w-full lg:w-auto">
              {(['4-1', '4-2', '4-3', '4-4'] as LessonFilter[]).map(lKey => {
                const theme = LESSON_THEMES[lKey];
                const isSelected = selectedLesson === lKey;
                return (
                  <button
                    key={lKey}
                    type="button"
                    onClick={() => handleSelectLesson(lKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${isSelected ? theme.activeTab : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                      }`}
                  >
                    {lang === 'ar' ? theme.short_ar : theme.short_en}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-xl text-xs font-black border ${activeTheme.badge}`}>
                {lang === 'ar' ? activeTheme.short_ar : activeTheme.short_en}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {lang === 'ar' ? activeTheme.name_ar : activeTheme.name_en}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('SLIDES')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === 'SLIDES' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Layers size={13} />
                <span>{t('Slides', 'بطاقة ببطاقة', lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('BOOKLET')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === 'BOOKLET' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <BookOpen size={13} />
                <span>{t('Booklet', 'عرض الملزمة', lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('LAB')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === 'LAB' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <FlaskConical size={13} />
                <span>{t('Interactive Labs', 'المختبر التفاعلي', lang)}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-black flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">{t('Print / PDF', 'طباعة / PDF', lang)}</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: SLIDES */}
        {viewMode === 'SLIDES' && activeCard && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-slate-200 shadow-sm print:hidden">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-black border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 disabled:opacity-30 cursor-pointer"
              >
                {t('Previous', 'السابق', lang)}
              </button>

              <div className="text-center">
                <span className="text-xs font-black text-slate-800 font-mono">
                  {t('Card', 'بطاقة', lang)} {currentIndex + 1} / {totalCards}
                </span>
                <span className="block text-[10px] font-bold text-slate-400 mt-0.5">
                  {lang === 'ar' ? activeCard.lessonName_ar : activeCard.lessonName_en}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex === totalCards - 1}
                className="px-4 py-2 rounded-xl text-xs font-black bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-30 cursor-pointer"
              >
                {t('Next', 'التالي', lang)}
              </button>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 print:hidden">
              {cards.map((card, idx) => {
                const isCurrent = idx === currentIndex;
                const isMastered = !!masteredCards[card.id];
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    title={lang === 'ar' ? card.title_ar : card.title_en}
                    className={`w-9 h-9 rounded-xl text-xs font-black transition-all flex items-center justify-center shrink-0 border cursor-pointer ${isCurrent
                        ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-slate-400 scale-105'
                        : isMastered
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'border-blue-200 bg-blue-50/70 text-blue-900 hover:bg-blue-100'
                      }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                <Ch4FlashcardView
                  card={activeCard}
                  lang={lang}
                  totalInLesson={totalCards}
                  indexNumber={currentIndex + 1}
                  isMastered={!!masteredCards[activeCard.id]}
                  isAnswerRevealed={!!revealedAnswers[activeCard.id]}
                  onToggleMastery={() => toggleMastery(activeCard.id)}
                  onToggleAnswer={() => toggleAnswer(activeCard.id)}
                  onOpenImage={(src, caption) => setPreviewImage({ src, caption })}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* VIEW 2: BOOKLET (CONTINUOUS PRINTABLE) */}
        {viewMode === 'BOOKLET' && (
          <div className="space-y-6">
            {cards.map((card, idx) => (
              <Ch4FlashcardView
                key={card.id}
                card={card}
                lang={lang}
                totalInLesson={totalCards}
                indexNumber={idx + 1}
                isMastered={!!masteredCards[card.id]}
                isAnswerRevealed={!!revealedAnswers[card.id]}
                onToggleMastery={() => toggleMastery(card.id)}
                onToggleAnswer={() => toggleAnswer(card.id)}
                onOpenImage={(src, caption) => setPreviewImage({ src, caption })}
              />
            ))}
          </div>
        )}

        {/* VIEW 3: INTERACTIVE LABS */}
        {viewMode === 'LAB' && (
          <div className="space-y-6">
            {labsForScope.map(labId => (
              <div key={labId}>{renderLabById(labId)}</div>
            ))}
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-10 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl print:hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-sky-400 block mb-1">
                {t('Next Step in Chapter 4', 'الخطوة التالية في الفصل الرابع', lang)}
              </span>
              <h3 className="text-xl sm:text-2xl font-black mb-1">
                {t('Practice Official Ministry Questions & Take Timed Quiz', 'تدرّب على أسئلة الوزارة واختبر مستواك في الكويز', lang)}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-medium max-w-xl">
                {t(
                  'Solve all Ministry Classroom Tasks, Homework, and Weekly Models (A/B/C), or take the timed evaluation quiz.',
                  'حل جميع أسئلة المهام الأدائية والواجبات المنزلية ونماذج التقييم الأسبوعي (A و B و C)، أو خض الكويز التفاعلي المعتمد.',
                  lang
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/chapter4-quiz${selectedLesson !== 'ALL' ? `?lesson=${selectedLesson}` : ''}`)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950 font-black text-xs shadow-lg cursor-pointer"
              >
                {t('Take Interactive Quiz', 'بدء الكويز التفاعلي', lang)}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/chapter4-practice${selectedLesson !== 'ALL' ? `?lesson=${selectedLesson}` : ''}`)}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 cursor-pointer"
              >
                {t('Open Practice Bank', 'فتح بنك التدريبات', lang)}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Preview Lightbox Modal */}
      <AnimatePresence>
        {previewImage && (
          <div
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={e => e.stopPropagation()}
              className="max-w-5xl w-full bg-slate-900 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 text-white">
                <span className="text-xs sm:text-sm font-bold">{previewImage.caption}</span>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  aria-label="Close preview"
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-4 bg-slate-950 flex items-center justify-center">
                <img src={previewImage.src} alt={previewImage.caption} className="max-h-[75vh] w-auto object-contain rounded-xl" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Ch4FlashcardView({
  card,
  lang,
  totalInLesson,
  indexNumber,
  isMastered,
  isAnswerRevealed,
  onToggleMastery,
  onToggleAnswer,
  onOpenImage,
}: {
  card: Ch4ReviewFlashcard;
  lang: string;
  totalInLesson: number;
  indexNumber: number;
  isMastered: boolean;
  isAnswerRevealed: boolean;
  onToggleMastery: () => void;
  onToggleAnswer: () => void;
  onOpenImage: (src: string, caption: string) => void;
}) {
  const theme = LESSON_THEMES[card.lesson];

  return (
    <div className={`bg-white rounded-3xl border ${theme.cardBorder} p-6 sm:p-8 shadow-sm print:shadow-none print:border-slate-300`}>
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-black">
            {t('Card', 'بطاقة', lang)} {indexNumber} / {totalInLesson}
          </span>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-black border ${theme.badge}`}>
            {lang === 'ar' ? theme.short_ar : theme.short_en}
          </span>
          <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            {lang === 'ar' ? card.category_ar : card.category_en}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMastery}
          className={`px-4 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer print:hidden ${isMastered ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
            }`}
        >
          {isMastered ? t('Mastered', 'تم إتقان البطاقة', lang) : t('Mark as Mastered', 'تحديد كبطاقة متقنة', lang)}
        </button>
      </div>

      {/* Title & Summary */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-2 leading-tight">
          {lang === 'ar' ? card.title_ar : card.title_en}
        </h2>
        <div className="p-3.5 rounded-2xl bg-slate-100/80 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
          {lang === 'ar' ? card.summary_ar : card.summary_en}
        </div>
      </div>

      {/* Color-Coded Mini-Blocks */}
      <div className={`grid ${getGridColsClass(card.blocks.length)} gap-4 mb-6`}>
        {card.blocks.map((block, bIdx) => {
          const colorKey = (block.colorVariant as BlockColorVariant) || DEFAULT_COLOR_ORDER[bIdx % DEFAULT_COLOR_ORDER.length];
          const color = BLOCK_COLOR_STYLES[colorKey] || BLOCK_COLOR_STYLES.blue;
          return (
            <div
              key={bIdx}
              className={`p-4 rounded-2xl border ${color.cardBorder} ${color.cardBg} border-t-4 ${color.topBorder} flex flex-col justify-between shadow-xs`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`w-7 h-7 rounded-xl ${color.badgeBg} text-xs font-black flex items-center justify-center shrink-0`}>
                    {bIdx + 1}
                  </span>
                  <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${color.tagBg} ${color.tagBorder}`}>
                    {lang === 'ar' ? block.tag_ar : block.tag_en}
                  </span>
                </div>
                <h4 className={`text-sm sm:text-base font-black ${color.titleColor} mb-2 leading-snug`}>
                  {lang === 'ar' ? block.title_ar : block.title_en}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {lang === 'ar' ? block.text_ar : block.text_en}
                </p>
              </div>
              {(block.highlight_ar || block.highlight_en) && (
                <div className={`mt-3 pt-2 border-t ${color.highlightBorder} ${color.highlightBg} px-3 py-2 rounded-xl text-[11px] font-black ${color.highlightText}`}>
                  {lang === 'ar' ? block.highlight_ar : block.highlight_en}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Visual SVG Diagram (Clickable Lightbox) */}
      {card.visualImage && (
        <div className="mb-6 rounded-2xl border border-slate-200 overflow-hidden bg-slate-950 shadow-sm">
          <div className="px-4 py-2.5 bg-slate-900 text-slate-200 flex items-center justify-between border-b border-slate-800">
            <span className="text-xs font-bold">
              {lang === 'ar' ? card.visualImage.caption_ar : card.visualImage.caption_en}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenImage(
                  card.visualImage!.src,
                  lang === 'ar' ? card.visualImage!.caption_ar : card.visualImage!.caption_en
                )
              }
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer print:hidden"
            >
              <Maximize2 size={12} />
              <span>{t('Expand', 'تكبير', lang)}</span>
            </button>
          </div>
          <div
            onClick={() =>
              onOpenImage(
                card.visualImage!.src,
                lang === 'ar' ? card.visualImage!.caption_ar : card.visualImage!.caption_en
              )
            }
            className="p-3 flex items-center justify-center cursor-pointer"
          >
            <img
              src={card.visualImage.src}
              alt={lang === 'ar' ? card.visualImage.caption_ar : card.visualImage.caption_en}
              className="w-full h-auto max-h-[420px] object-contain"
            />
          </div>
        </div>
      )}

      {/* 2-Column Comparison Table */}
      {card.comparison && (
        <div className="mb-6 rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="grid grid-cols-3 bg-slate-900 text-white text-xs font-black p-3 text-center">
            <span className="text-start ps-3 text-slate-400">{t('Aspect', 'وجه المقارنة', lang)}</span>
            <span className="bg-blue-800/80 py-1 px-2 rounded-lg">{lang === 'ar' ? card.comparison.header1_ar : card.comparison.header1_en}</span>
            <span className="bg-slate-700 py-1 px-2 rounded-lg">{lang === 'ar' ? card.comparison.header2_ar : card.comparison.header2_en}</span>
          </div>
          <div className="divide-y divide-slate-100 bg-white">
            {card.comparison.rows.map((row, rIdx) => (
              <div key={rIdx} className="grid grid-cols-3 p-3 text-xs font-medium text-slate-700 gap-2">
                <span className="font-bold text-slate-900 ps-2">{lang === 'ar' ? row.aspect_ar : row.aspect_en}</span>
                <span className="text-center px-2 bg-blue-50/50 rounded-lg py-1">{lang === 'ar' ? row.col1_ar : row.col1_en}</span>
                <span className="text-center px-2 bg-slate-100/70 rounded-lg py-1">{lang === 'ar' ? row.col2_ar : row.col2_en}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Multi-Column Comparison Table */}
      {card.multiComparison && (
        <div className="mb-6 rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
          {(card.multiComparison.title_ar || card.multiComparison.title_en) && (
            <div className="bg-slate-900 text-white text-xs font-black px-4 py-2.5">
              {lang === 'ar' ? card.multiComparison.title_ar : card.multiComparison.title_en}
            </div>
          )}
          <table className="w-full text-xs text-start border-collapse">
            <thead className="bg-slate-100 text-slate-900 font-black">
              <tr>
                {(lang === 'ar' ? card.multiComparison.headers_ar : card.multiComparison.headers_en).map((h, hIdx) => (
                  <th key={hIdx} className="p-3 border-b border-slate-200 text-start">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {card.multiComparison.rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70">
                  {(lang === 'ar' ? r.cells_ar : r.cells_en).map((cell, cIdx) => (
                    <td key={cIdx} className={`p-3 text-slate-700 ${cIdx === 0 ? 'font-black text-slate-900' : 'font-medium'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Ch2-Inspired Pedagogy: Analogy, Memory Hook, If-Asked Capsule, Exam Traps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-sky-900">
            <Lightbulb size={15} className="text-sky-600 shrink-0" />
            <span>{t('Everyday Analogy (Understand Instantly)', 'تشبيه من الحياة اليومية (افهمها فوراً)', lang)}</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-sky-950 leading-relaxed">
            {lang === 'ar' ? card.analogy_ar : card.analogy_en}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-purple-900">
            <Sparkles size={15} className="text-purple-600 shrink-0" />
            <span>{t('Memory Hook (Remember for Exam)', 'مفتاح الحفظ السريع للامتحان', lang)}</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-purple-950 leading-relaxed">
            {lang === 'ar' ? card.memoryHook_ar : card.memoryHook_en}
          </p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 mb-6 space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
          <HelpCircle size={15} className="text-emerald-600 shrink-0" />
          <span>{t('Smart Exam Tip (If asked X → answer Y)', 'نوتة ذكية للامتحان (إذا سألك كذا ← قل كذا)', lang)}</span>
        </div>
        <p className="text-xs sm:text-sm font-bold text-emerald-950 leading-relaxed">
          {lang === 'ar' ? card.ifAsked_ar : card.ifAsked_en}
        </p>
      </div>

      {card.examTraps_ar && card.examTraps_ar.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 mb-6 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-rose-900">
            <AlertTriangle size={15} className="text-rose-600 shrink-0" />
            <span>{t('Common Exam Traps', 'أخطاء وفخاخ شائعة في الامتحانات', lang)}</span>
          </div>
          <ul className="space-y-1 text-xs sm:text-sm font-bold text-rose-950">
            {(lang === 'ar' ? card.examTraps_ar : card.examTraps_en || []).map((trap, tIdx) => (
              <li key={tIdx}>{trap}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Embedded Interactive Lab (if assigned to this card) */}
      {card.interactiveLabId && (
        <div className="mb-6 print:hidden">{renderLabById(card.interactiveLabId)}</div>
      )}

      {/* Golden Exam Rule */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-100/60 to-amber-50 border-2 border-amber-300 mb-6">
        <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 block mb-1">
          {t('Golden Exam Rule', 'القاعدة الذهبية في الامتحان', lang)}
        </span>
        <p className="text-sm sm:text-base font-black text-amber-950 leading-relaxed">
          {lang === 'ar' ? card.goldenRule_ar : card.goldenRule_en}
        </p>
      </div>

      {/* Interactive Quick Self-Check */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="text-xs font-black uppercase tracking-wider text-sky-300">
            {t('Quick Self-Check', 'سؤال تطبيق سريع (تأكد من فهمك)', lang)}
          </span>
          <button
            type="button"
            onClick={onToggleAnswer}
            className="px-4 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-black cursor-pointer"
          >
            {isAnswerRevealed ? t('Hide Answer', 'إخفاء الإجابة', lang) : t('Show Model Answer', 'عرض الإجابة النموذجية', lang)}
          </button>
        </div>
        <p className="text-sm font-bold text-slate-100 leading-relaxed">
          {lang === 'ar' ? card.checkQuestion_ar : card.checkQuestion_en}
        </p>
        <AnimatePresence>
          {isAnswerRevealed && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 p-4 rounded-xl bg-slate-800 border border-sky-500/40 text-xs sm:text-sm font-semibold text-sky-100 leading-relaxed"
            >
              {lang === 'ar' ? card.checkAnswer_ar : card.checkAnswer_en}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

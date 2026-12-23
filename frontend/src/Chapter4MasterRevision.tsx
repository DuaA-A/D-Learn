import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  Printer,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Table2,
} from 'lucide-react';
import { AppContext } from './App';
import {
  CH4_EXAM_TRAPS,
  CH4_MASTER_STAGES,
  type SplitSide,
  type VisualGridItem,
} from './ch4_master_revision_data';

const t = (en: string, ar: string, lang: string) => (lang === 'ar' ? ar : en);
const dir = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

const SIDE_TONES: Record<SplitSide['tone'], { wrap: string; badge: string; arrow: string; ex: string }> = {
  slate: {
    wrap: 'border-slate-200 bg-slate-50/80',
    badge: 'bg-slate-200 text-slate-800',
    arrow: 'bg-white border-slate-200 text-slate-700',
    ex: 'bg-white border-slate-200 text-slate-700',
  },
  sky: {
    wrap: 'border-sky-200 bg-sky-50/60',
    badge: 'bg-sky-600 text-white',
    arrow: 'bg-white border-sky-200 text-sky-800',
    ex: 'bg-white border-sky-200 text-sky-900',
  },
  indigo: {
    wrap: 'border-indigo-200 bg-indigo-50/60',
    badge: 'bg-indigo-600 text-white',
    arrow: 'bg-white border-indigo-200 text-indigo-800',
    ex: 'bg-white border-indigo-200 text-indigo-900',
  },
  emerald: {
    wrap: 'border-emerald-200 bg-emerald-50/60',
    badge: 'bg-emerald-600 text-white',
    arrow: 'bg-white border-emerald-200 text-emerald-800',
    ex: 'bg-white border-emerald-200 text-emerald-900',
  },
  teal: {
    wrap: 'border-teal-200 bg-teal-50/60',
    badge: 'bg-teal-600 text-white',
    arrow: 'bg-white border-teal-200 text-teal-800',
    ex: 'bg-white border-teal-200 text-teal-900',
  },
  amber: {
    wrap: 'border-amber-200 bg-amber-50/60',
    badge: 'bg-amber-600 text-white',
    arrow: 'bg-white border-amber-200 text-amber-900',
    ex: 'bg-white border-amber-200 text-amber-950',
  },
  rose: {
    wrap: 'border-rose-200 bg-rose-50/60',
    badge: 'bg-rose-600 text-white',
    arrow: 'bg-white border-rose-200 text-rose-800',
    ex: 'bg-white border-rose-200 text-rose-900',
  },
};

const GRID_COLORS: Record<VisualGridItem['color'], { card: string; badge: string }> = {
  sky: { card: 'border-sky-200 bg-sky-50/50', badge: 'bg-sky-600 text-white' },
  indigo: { card: 'border-indigo-200 bg-indigo-50/50', badge: 'bg-indigo-600 text-white' },
  emerald: { card: 'border-emerald-200 bg-emerald-50/50', badge: 'bg-emerald-600 text-white' },
  amber: { card: 'border-amber-200 bg-amber-50/50', badge: 'bg-amber-600 text-white' },
  rose: { card: 'border-rose-200 bg-rose-50/50', badge: 'bg-rose-600 text-white' },
  teal: { card: 'border-teal-200 bg-teal-50/50', badge: 'bg-teal-600 text-white' },
};

function SideCard({ side, isAr }: { side: SplitSide; isAr: boolean }) {
  const tone = SIDE_TONES[side.tone];
  return (
    <div className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 ${tone.wrap}`}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black tracking-wide ${tone.badge}`}>
            {isAr ? side.badge_ar : side.badge_en}
          </span>
          <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${tone.arrow}`}>
            {isAr ? side.arrowLabel_ar : side.arrowLabel_en}
          </span>
        </div>

        <h4 className="text-base font-black text-slate-900">
          {isAr ? side.title_ar : side.title_en}
        </h4>

        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {(isAr ? side.bullets_ar : side.bullets_en).map((b, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold flex items-start gap-2 ${tone.ex}`}>
        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <span>{isAr ? side.examples_ar : side.examples_en}</span>
      </div>
    </div>
  );
}

export default function Chapter4MasterRevision() {
  const { lang } = React.useContext(AppContext);
  const navigate = useNavigate();
  const isAr = lang === 'ar';

  const [activeStage, setActiveStage] = useState<'ALL' | '4-1' | '4-2' | '4-3' | '4-4'>('ALL');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showTraps, setShowTraps] = useState(true);

  const visibleStages =
    activeStage === 'ALL'
      ? CH4_MASTER_STAGES
      : CH4_MASTER_STAGES.filter((s) => s.id === activeStage);

  const toggleReveal = (id: string) =>
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div dir={dir(lang)} className="min-h-screen bg-slate-50 text-slate-900 pb-24 print:bg-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 text-white border-b border-white/10 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/15 cursor-pointer"
            >
              <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              <span>{t('Back to Dashboard', 'العودة للرئيسية', lang)}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/15 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{t('Print Revision', 'طباعة الملخص', lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/chapter4-quiz')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-black shadow-md cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{t('Test Yourself (Unit 4 Quiz)', 'اختبر نفسك (كويز الوحدة)', lang)}</span>
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/20 border border-teal-300/30 text-teal-200 text-[11px] font-black mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{t('CHAPTER 4 • MASTER REVISION MAP', 'الوحدة الرابعة • خريطة المراجعة الشاملة', lang)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t(
              'Web & Media Design — Complete Linked Revision',
              'تصميم الويب والوسائط — المراجعة الشاملة المترابطة',
              lang
            )}
          </h1>
          <p className="text-teal-100/80 text-sm mt-1.5 max-w-3xl">
            {t(
              'Visual comparisons, Ministry tables, concrete real-life examples, and linked exam questions across all 4 lessons — strictly within Ministry scope.',
              'مقارنات بصرية واضحة، جداول كتاب الوزارة، أمثلة واقعية ملموسة، وأسئلة امتحانية مرتبطة بكل مفهوم — ملتزمة 100% بمنهج الوزارة.',
              lang
            )}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Big Picture Lifecycle Flow */}
        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <GitBranch className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-black text-slate-900">
              {t('1. The Big-Picture Concept Map (4-Word Anchor)', '1. الخريطة الكاملة للوحدة (احفظها في 4 كلمات)', lang)}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                id: '4-1' as const,
                word_en: '1. REACH',
                word_ar: '1. الوصول',
                sub_en: 'Choose Media & Mix (TV, Radio, Newspaper, Website, SNS)',
                sub_ar: 'اختيار الوسيلة والمزيج (تلفزيون، راديو، صحيفة، موقع، SNS)',
                cls: 'border-sky-200 bg-sky-50/70 text-sky-900',
              },
              {
                id: '4-2' as const,
                word_en: '2. CLARITY',
                word_ar: '2. الوضوح',
                sub_en: 'Persona → Wireframe → CRAP → Usability & Accessibility',
                sub_ar: 'الشخصية ← المخطط الهيكلي ← CRAP ← قابلية وإمكانية الوصول',
                cls: 'border-indigo-200 bg-indigo-50/70 text-indigo-900',
              },
              {
                id: '4-3' as const,
                word_en: '3. EVIDENCE',
                word_ar: '3. الدليل',
                sub_en: 'Quantitative (PV, Bounce, CVR) + Qualitative (Usability, Heuristics)',
                sub_ar: 'الكمية (PV، الارتداد، CVR) + النوعية (قابلية الاستخدام، الإرشادي)',
                cls: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
              },
              {
                id: '4-4' as const,
                word_en: '4. ITERATE',
                word_ar: '4. التكرار',
                sub_en: 'PDCA Cycle + Design Thinking (Non-linear) + A/B Testing',
                sub_ar: 'PDCA + التفكير التصميمي (غير خطي) + اختبار A/B',
                cls: 'border-amber-200 bg-amber-50/70 text-amber-900',
              },
            ].map((node, i) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveStage(node.id)}
                className={`text-start rounded-2xl border p-4 transition-all hover:shadow-md cursor-pointer ${node.cls}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-black px-2 py-0.5 rounded-md bg-white/80 border border-black/10">
                    {node.id}
                  </span>
                  {i < 3 && (
                    <ArrowRight className={`w-4 h-4 opacity-50 ${isAr ? 'rotate-180' : ''}`} />
                  )}
                </div>
                <div className="font-black text-base mb-1">
                  {isAr ? node.word_ar : node.word_en}
                </div>
                <p className="text-xs opacity-85 leading-relaxed">
                  {isAr ? node.sub_ar : node.sub_en}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <RefreshCw className="w-4 h-4 text-teal-600 shrink-0" />
            <span>
              {t(
                'Loop Rule: 4-4 (Iterate) feeds improvements directly back into 4-2 (Design) and 4-1 (Media Mix) — a website never finishes at launch.',
                'قاعدة الحلقة المستمرة: نتائج الدرس 4-4 (التكرار) تعود لتحسين التصميم (4-2) ومزيج الوسائط (4-1) — فالموقع لا ينتهي عند الإطلاق.',
                lang
              )}
            </span>
          </div>
        </section>

        {/* Stage Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          {(['ALL', '4-1', '4-2', '4-3', '4-4'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setActiveStage(st)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeStage === st
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {st === 'ALL'
                ? t('Full Revision Sequence (All 4 Stages)', 'تسلسل المراجعة الكامل (المراحل الأربع)', lang)
                : `${t('Stage', 'المرحلة', lang)} ${st}`}
            </button>
          ))}
        </div>

        {/* Stages Content */}
        <div className="space-y-8">
          {visibleStages.map((stage) => {
            const callout = isAr ? stage.callout_ar : stage.callout_en;
            return (
              <motion.section
                key={stage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Stage Header */}
                <div className={`bg-gradient-to-r ${stage.gradient} text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3`}>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold opacity-90 mb-1">
                      <span className="px-2.5 py-0.5 rounded-md bg-white/20 font-black">{stage.badge}</span>
                      <span>•</span>
                      <span>{isAr ? stage.time_ar : stage.time_en}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black">
                      {isAr ? stage.title_ar : stage.title_en}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                      {isAr ? stage.anchor_ar : stage.anchor_en}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/lesson/${stage.id}`)}
                    className="px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-black hover:bg-slate-100 transition-colors cursor-pointer print:hidden"
                  >
                    {t(`Open Lesson ${stage.id}`, `فتح شرح الدرس ${stage.id}`, lang)}
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-6">
                  {/* Concept Sequence Breadcrumb */}
                  <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3">
                    {(isAr ? stage.sequenceSteps_ar : stage.sequenceSteps_en).map((step, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span className={`px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-extrabold ${stage.accentText}`}>
                          {step}
                        </span>
                        {idx < arr.length - 1 && (
                          <ArrowRight className={`w-4 h-4 text-slate-400 ${isAr ? 'rotate-180' : ''}`} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Side-by-Side Split Comparisons */}
                  {stage.splitComparisons.map((comp, ci) => (
                    <div key={ci} className="space-y-3">
                      <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-teal-600" />
                        <span>{isAr ? comp.title_ar : comp.title_en}</span>
                      </h4>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <SideCard side={comp.left} isAr={isAr} />
                        <SideCard side={comp.right} isAr={isAr} />
                      </div>
                    </div>
                  ))}

                  {/* Visual Grid (CRAP / Heuristic Perspectives / Design Thinking) */}
                  {stage.gridItems && stage.gridItems.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>{isAr ? stage.gridTitle_ar : stage.gridTitle_en}</span>
                      </h4>
                      <div className={`grid grid-cols-1 sm:grid-cols-2 ${stage.gridItems.length >= 5 ? 'lg:grid-cols-5' : stage.gridItems.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-3`}>
                        {stage.gridItems.map((item) => {
                          const gTone = GRID_COLORS[item.color];
                          return (
                            <div
                              key={item.code}
                              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${gTone.card}`}
                            >
                              <div>
                                <div className="flex items-center gap-2.5 mb-2">
                                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${gTone.badge}`}>
                                    {item.code}
                                  </span>
                                  <h5 className="font-black text-sm text-slate-900 leading-snug">
                                    {isAr ? item.title_ar : item.title_en}
                                  </h5>
                                </div>
                                <p className="text-xs text-slate-700 leading-relaxed">
                                  {isAr ? item.desc_ar : item.desc_en}
                                </p>
                              </div>
                              <div className="rounded-xl bg-white/90 border border-black/5 px-3 py-2 text-[11px] font-semibold text-slate-700">
                                {isAr ? item.example_ar : item.example_en}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Structured Comparison Tables */}
                  {stage.tables.map((tbl, ti) => (
                    <div key={ti} className="space-y-2.5">
                      <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                        <Table2 className="w-4 h-4 text-teal-600" />
                        <span>{isAr ? tbl.title_ar : tbl.title_en}</span>
                      </h4>
                      <div className="overflow-x-auto rounded-2xl border border-slate-200">
                        <table className="w-full text-xs sm:text-sm text-start border-collapse">
                          <thead>
                            <tr className="bg-slate-900 text-white">
                              {(isAr ? tbl.headers_ar : tbl.headers_en).map((h, hi) => (
                                <th key={hi} className="py-3 px-4 font-black text-start whitespace-nowrap">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {tbl.rows.map((r, ri) => (
                              <tr
                                key={ri}
                                className={`border-t border-slate-200 ${
                                  r.highlight ? 'bg-teal-50/70 font-semibold' : ri % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                                }`}
                              >
                                {(isAr ? r.cells_ar : r.cells_en).map((cell, ci) => (
                                  <td key={ci} className="py-3 px-4 text-slate-800 align-top">
                                    {ci === 0 ? <span className="font-black text-slate-900">{cell}</span> : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                  {/* Stage Callout */}
                  {callout && (
                    <div
                      className={`rounded-2xl border p-4 flex items-start gap-3 ${
                        callout.tone === 'amber'
                          ? 'bg-amber-50 border-amber-200 text-amber-950'
                          : callout.tone === 'rose'
                            ? 'bg-rose-50 border-rose-200 text-rose-950'
                            : 'bg-teal-50 border-teal-200 text-teal-950'
                      }`}
                    >
                      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                      <div>
                        <div className="font-black text-sm mb-0.5">{callout.title}</div>
                        <p className="text-xs sm:text-sm leading-relaxed">{callout.body}</p>
                      </div>
                    </div>
                  )}

                  {/* Linked Exam Questions */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-sm font-black text-slate-900 mb-3">
                      <HelpCircle className="w-4 h-4 text-indigo-600" />
                      <span>
                        {t(
                          'Linked Exam Questions (Click Answer to Verify)',
                          'الأسئلة الامتحانية المرتبطة (اضغط لإظهار الإجابة والتعليل)',
                          lang
                        )}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {stage.questions.map((q) => {
                        const isOpen = !!revealed[q.id];
                        return (
                          <div key={q.id} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="space-y-1 flex-1">
                                <span className="inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                                  {isAr ? q.tag_ar : q.tag_en}
                                </span>
                                <p className="text-sm font-bold text-slate-900">
                                  {isAr ? q.q_ar : q.q_en}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleReveal(q.id)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer print:hidden"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{isOpen ? t('Hide', 'إخفاء', lang) : t('Show Answer', 'إظهار الإجابة', lang)}</span>
                              </button>
                            </div>

                            <AnimatePresence>
                              {isOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-3 space-y-2 overflow-hidden"
                                >
                                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs sm:text-sm text-emerald-950 flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                    <span className="font-bold">{isAr ? q.a_ar : q.a_en}</span>
                                  </div>
                                  <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs text-slate-600 flex items-start gap-2">
                                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{isAr ? q.why_ar : q.why_en}</span>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* Cross-Lesson Combined Scenario */}
        <section className="rounded-3xl bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-6 shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>{t('Cross-Lesson Synthesis (4-1 → 4-4)', 'سؤال الربط الشامل (4-1 ← 4-4)', lang)}</span>
          </div>
          <h3 className="text-lg font-black mb-2">
            {t(
              'Scenario: A school site gets visitors, but parents struggle on mobile and rarely click "Contact".',
              'سيناريو: موقع مدرسة يستقبل زواراً، لكن أولياء الأمور يعانون على الهاتف ونادراً ما ينقرون زر «تواصل».',
              lang
            )}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-xs">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-sky-300 mb-1">4-1 {t('Media', 'الوسائط', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Keep concise text + two-way inquiry form on the Website, announced via SNS.',
                  'نص موجز + نموذج استفسار ثنائي الاتجاه في الموقع، مع الإعلان عبر SNS.',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-indigo-300 mb-1">4-2 {t('Design', 'التصميم', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Mobile parent Persona + top-of-Main Wireframe + CRAP (Contrast on button, RTL Alignment).',
                  'شخصية ولي أمر على الهاتف + أولوية في المخطط الهيكلي + CRAP (تباين الزر ومحاذاة RTL).',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-emerald-300 mb-1">4-3 {t('Evaluate', 'التقييم', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Check Bounce Rate & CVR (what) + Usability Testing with 5 parents (why).',
                  'فحص معدل الارتداد و CVR (الكمي) + اختبار قابلية الاستخدام مع 5 أولياء أمور (لماذا).',
                  lang
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="font-black text-amber-300 mb-1">4-4 {t('Improve', 'التحسين', lang)}</div>
              <p className="text-white/85 leading-relaxed">
                {t(
                  'Run PDCA + A/B test changing ONLY button contrast/label and measure CVR after sufficient data.',
                  'تطبيق PDCA + اختبار A/B بتغيير لون/نص الزر فقط وقياس CVR بعد بيانات كافية.',
                  lang
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Top 8 Exam Traps */}
        <section className="rounded-3xl bg-white border border-rose-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTraps((p) => !p)}
            className="w-full px-6 py-4 bg-rose-50/70 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2 text-rose-900 font-black text-base">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>{t('Top 8 Ministry Exam Traps to Avoid', 'أشهر 8 فخاخ في امتحانات الوزارة', lang)}</span>
            </div>
            {showTraps ? (
              <ChevronUp className="w-5 h-5 text-rose-700" />
            ) : (
              <ChevronDown className="w-5 h-5 text-rose-700" />
            )}
          </button>
          {showTraps && (
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {CH4_EXAM_TRAPS.map((trap, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-rose-100 bg-rose-50/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                >
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{isAr ? trap.ar : trap.en}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../App';

interface DiagnosticCase {
  id: string;
  title_en: string;
  title_ar: string;
  pv: number;
  bounce: number;
  cvr: number;
  signal_en: string;
  signal_ar: string;
  bestQual_en: string;
  bestQual_ar: string;
  why_en: string;
  why_ar: string;
}

const CASES: DiagnosticCase[] = [
  {
    id: 'case1',
    title_en: 'Bookstore: High PV + Very Low CVR',
    title_ar: 'متجر كتب: مشاهدات عالية جداً + معدل تحويل منخفض',
    pv: 92,
    bounce: 42,
    cvr: 8,
    signal_en: 'Lots of visitors arrive (high PV), yet almost nobody completes a purchase (low CVR).',
    signal_ar: 'زوار كثيرون يصلون للصفحة (PV مرتفع) لكنهم لا يكملون الشراء (CVR منخفض).',
    bestQual_en: 'Usability Testing + User Interviews',
    bestQual_ar: 'اختبار قابلية الاستخدام + المقابلات المباشرة',
    why_en: 'Numbers show WHERE the drop happens; observing real users shows WHY (e.g., hidden Buy button on mobile).',
    why_ar: 'الأرقام حددت مكان الفجوة، والمراقبة والمقابلة تكشف السبب (مثل صعوبة إتمام الطلب على الهاتف).',
  },
  {
    id: 'case2',
    title_en: 'School Portal: High Bounce Rate',
    title_ar: 'موقع مدرسة: معدل ارتداد (Bounce Rate) مرتفع',
    pv: 68,
    bounce: 84,
    cvr: 14,
    signal_en: 'Most visitors leave after viewing only the first page.',
    signal_ar: 'معظم الزوار يغادرون بعد مشاهدة الصفحة الأولى فقط.',
    bestQual_en: 'Interviews + Heuristic Evaluation',
    bestQual_ar: 'المقابلات + التقييم الإرشادي للخبراء',
    why_en: 'Reveals whether landing page content mismatched expectations or navigation lacked clarity.',
    why_ar: 'يكشف هل المحتوى لم يطابق توقعات الزائر أم أن أزرار التنقل غير واضحة.',
  },
];

export default function AnalyticsEvaluationLab() {
  const { lang } = React.useContext(AppContext);
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'CASES' | 'HEURISTICS'>('CASES');
  const [selectedCase, setSelectedCase] = useState<string>('case1');
  const [revealedWhy, setRevealedWhy] = useState(false);

  const [goodConsistency, setGoodConsistency] = useState(true);
  const [goodErrorPrev, setGoodErrorPrev] = useState(true);
  const [goodStatusVis, setGoodStatusVis] = useState(true);

  const activeCase = CASES.find(c => c.id === selectedCase) || CASES[0];

  return (
    <div className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-5 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300 block">
            {isAr ? 'مختبر الدرس 4-3 التفاعلي' : 'Lesson 4-3 Interactive Lab'}
          </span>
          <h3 className="text-lg sm:text-xl font-black">
            {isAr ? 'مختبر تحليلات الويب والقواعد الإرشادية' : 'Analytics Detective & Heuristic Checker'}
          </h3>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-black">
          <button
            type="button"
            onClick={() => setTab('CASES')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              tab === 'CASES' ? 'bg-emerald-400 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isAr ? '1. تشخيص المؤشرات' : '1. Metric Detective'}
          </button>
          <button
            type="button"
            onClick={() => setTab('HEURISTICS')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              tab === 'HEURISTICS' ? 'bg-purple-400 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isAr ? '2. القواعد الإرشادية الـ 3' : '2. 3 Heuristic Rules'}
          </button>
        </div>
      </div>

      {tab === 'CASES' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {CASES.map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCase(c.id);
                  setRevealedWhy(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                  selectedCase === c.id
                    ? 'bg-white text-slate-950 border-white shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {isAr ? c.title_ar : c.title_en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { label_en: 'PV (Page Views)', label_ar: 'مشاهدات الصفحة (PV)', val: activeCase.pv, barColor: 'bg-sky-400' },
              { label_en: 'Bounce Rate', label_ar: 'معدل الارتداد', val: activeCase.bounce, barColor: 'bg-amber-400' },
              { label_en: 'CVR (Conversion)', label_ar: 'معدل التحويل (CVR)', val: activeCase.cvr, barColor: 'bg-emerald-400' },
            ].map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-slate-300">{isAr ? m.label_ar : m.label_en}</span>
                  <span className="font-mono font-black text-white">{m.val}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-700 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.val}%` }}
                    transition={{ duration: 0.45 }}
                    className={`h-full ${m.barColor} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-3">
            <p className="text-xs sm:text-sm font-bold text-amber-200">
              {isAr ? activeCase.signal_ar : activeCase.signal_en}
            </p>
            <button
              type="button"
              onClick={() => setRevealedWhy(!revealedWhy)}
              className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-black cursor-pointer"
            >
              {revealedWhy
                ? isAr ? 'إخفاء التشخيص النوعي' : 'Hide Qualitative Diagnosis'
                : isAr ? 'كيف نكتشف "لماذا"؟ (اكشف الحل النوعي)' : 'Find Out WHY (Reveal Qualitative Method)'}
            </button>

            <AnimatePresence>
              {revealedWhy && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-4 rounded-xl bg-purple-950/60 border border-purple-400/40 text-xs sm:text-sm space-y-1.5"
                >
                  <div className="font-black text-purple-200">
                    {isAr ? `الأداة النوعية الأنسب: ${activeCase.bestQual_ar}` : `Best Qualitative Method: ${activeCase.bestQual_en}`}
                  </div>
                  <p className="text-slate-200 leading-relaxed">{isAr ? activeCase.why_ar : activeCase.why_en}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* 1. Consistency */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-sky-300">{isAr ? '1. الاتساق' : '1. Consistency'}</span>
                <button
                  type="button"
                  onClick={() => setGoodConsistency(!goodConsistency)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer ${
                    goodConsistency ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
                  }`}
                >
                  {goodConsistency ? (isAr ? 'جيد' : 'Good') : (isAr ? 'سيئ' : 'Bad')}
                </button>
              </div>
              <div className="p-3 rounded-xl bg-white text-slate-900 space-y-1.5 text-xs">
                <div className={goodConsistency ? 'px-2 py-1 rounded bg-sky-600 text-white font-bold' : 'px-2 py-1 rounded bg-pink-600 text-white italic'}>
                  {goodConsistency ? (isAr ? 'حفظ' : 'Save') : (isAr ? 'موافق' : 'Submit')}
                </div>
                <div className={goodConsistency ? 'px-2 py-1 rounded bg-sky-600 text-white font-bold' : 'px-2 py-1 rounded bg-lime-600 text-black font-mono'}>
                  {goodConsistency ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'تأكيد البيانات' : 'Store Now')}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-300">
              {isAr ? 'توحيد شكل الأزرار والمسميات في كل الصفحات.' : 'Unified button styles and labels across pages.'}
            </p>
          </div>

          {/* 2. Error Prevention */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-emerald-300">{isAr ? '2. منع الأخطاء' : '2. Error Prevention'}</span>
                <button
                  type="button"
                  onClick={() => setGoodErrorPrev(!goodErrorPrev)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer ${
                    goodErrorPrev ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
                  }`}
                >
                  {goodErrorPrev ? (isAr ? 'جيد' : 'Good') : (isAr ? 'سيئ' : 'Bad')}
                </button>
              </div>
              <div className="p-3 rounded-xl bg-white text-slate-900 text-xs space-y-1.5">
                <div className="font-bold text-rose-700">{isAr ? 'حذف الحساب' : 'Delete Account'}</div>
                {goodErrorPrev ? (
                  <div className="p-2 rounded bg-amber-50 border border-amber-300 text-amber-950 text-[11px] font-bold">
                    {isAr ? 'تأكيد قبل الحذف: هل أنت متأكد؟' : 'Confirm before deleting: Are you sure?'}
                  </div>
                ) : (
                  <div className="p-2 rounded bg-rose-50 text-rose-700 text-[11px]">
                    {isAr ? 'يحذف فوراً بضغطة واحدة بلا تحذير!' : 'Deletes instantly with zero warning!'}
                  </div>
                )}
              </div>
            </div>
            <p className="text-[11px] text-slate-300">
              {isAr ? 'تقليل احتمالية وقوع المستخدم في أخطاء مكلفة.' : 'Design prevents accidental user mistakes.'}
            </p>
          </div>

          {/* 3. Visibility of System Status */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-purple-300">{isAr ? '3. وضوح الحالة' : '3. System Status'}</span>
                <button
                  type="button"
                  onClick={() => setGoodStatusVis(!goodStatusVis)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer ${
                    goodStatusVis ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
                  }`}
                >
                  {goodStatusVis ? (isAr ? 'جيد' : 'Good') : (isAr ? 'سيئ' : 'Bad')}
                </button>
              </div>
              <div className="p-3 rounded-xl bg-white text-slate-900 text-xs space-y-1.5">
                {goodStatusVis ? (
                  <>
                    <div className="flex items-center gap-2 text-indigo-700 font-bold">
                      <span className="w-3 h-3 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin inline-block" />
                      <span>{isAr ? 'جاري حفظ طلبك...' : 'Processing request...'}</span>
                    </div>
                    <div className="text-[11px] text-rose-600 font-bold">
                      {isAr ? 'خطأ: يرجى إدخال بريد إلكتروني صحيح' : 'Error: Please enter a valid email'}
                    </div>
                  </>
                ) : (
                  <div className="text-[11px] text-slate-400">
                    {isAr ? 'الشاشة جامدة بلا رسالة تحميل أو توضيح للخطأ!' : 'Frozen screen — no spinner or error message!'}
                  </div>
                )}
              </div>
            </div>
            <p className="text-[11px] text-slate-300">
              {isAr ? 'إظهار مؤشرات التحميل ورسائل أخطاء الإدخال بوضوح.' : 'Clear loading cues & input error messages.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

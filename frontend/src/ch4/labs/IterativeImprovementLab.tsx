import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../App';

const PDCA_STEPS = [
  {
    key: 'P',
    title_en: 'Plan',
    title_ar: 'خطط (Plan)',
    desc_en: 'Set a clear numeric goal (e.g., raise registration completion from 40% to 50%) and plan a form redesign.',
    desc_ar: 'حدد هدفاً رقمياً واضحاً (مثل رفع إكمال نموذج التسجيل من 40% إلى 50%) وضع خطة لتعديل النموذج.',
    color: 'bg-blue-600 border-blue-400',
  },
  {
    key: 'D',
    title_en: 'Do',
    title_ar: 'نفذ (Do)',
    desc_en: 'Apply the planned redesign to the live registration page.',
    desc_ar: 'نفّذ التعديل المخطط له على صفحة التسجيل في الموقع.',
    color: 'bg-emerald-600 border-emerald-400',
  },
  {
    key: 'C',
    title_en: 'Check',
    title_ar: 'تحقق (Check)',
    desc_en: 'Measure the new completion rate and compare it against the 40% baseline and 50% goal.',
    desc_ar: 'قِس نسبة الإكمال بعد التغيير وقارنها بخط الأساس (40%) والهدف (50%).',
    color: 'bg-purple-600 border-purple-400',
  },
  {
    key: 'A',
    title_en: 'Act',
    title_ar: 'تصرف (Act)',
    desc_en: 'If 50%+ is reached, adopt & expand! If not, plan the next improvement for a new PDCA round.',
    desc_ar: 'إذا تحقق الهدف (50%+) اعتمد التغيير ووسّعه؛ وإلا خطط لتحسين جديد في الدورة القادمة.',
    color: 'bg-amber-600 border-amber-400',
  },
];

const DT_MODES = [
  { key: 'E', en: '1. Empathize', ar: '1. التعاطف', desc_en: 'Observe & ask users to understand needs.', desc_ar: 'فهم تجربة المستخدم واحتياجاته بالملاحظة والأسئلة.' },
  { key: 'D', en: '2. Define', ar: '2. التعريف', desc_en: 'Clarify the exact problem to solve.', desc_ar: 'تحديد المشكلة المراد حلها بدقة.' },
  { key: 'I', en: '3. Ideate', ar: '3. توليد الأفكار', desc_en: 'Generate many creative ideas.', desc_ar: 'توليد أفكار كثيرة لحل المشكلة.' },
  { key: 'P', en: '4. Prototype', ar: '4. النموذج الأولي', desc_en: 'Build a quick testable draft.', desc_ar: 'إنشاء مسودة سريعة قابلة للاختبار.' },
  { key: 'T', en: '5. Test', ar: '5. الاختبار', desc_en: 'Users try the prototype and give feedback.', desc_ar: 'تجربة المستخدمين للنموذج وجمع ملاحظاتهم.' },
];

export default function IterativeImprovementLab() {
  const { lang } = React.useContext(AppContext);
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'PDCA' | 'DT' | 'AB'>('PDCA');
  const [pdcaIdx, setPdcaIdx] = useState(0);
  const [dtIdx, setDtIdx] = useState(0);
  const [dtLoopedBack, setDtLoopedBack] = useState(false);

  const [abMultiChange, setAbMultiChange] = useState(false);
  const [abSampleSize, setAbSampleSize] = useState<'SMALL' | 'SUFFICIENT'>('SUFFICIENT');

  const activePdca = PDCA_STEPS[pdcaIdx];
  const activeDt = DT_MODES[dtIdx];

  return (
    <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/80 text-white p-5 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 block">
            {isAr ? 'مختبر الدرس 4-4 التفاعلي' : 'Lesson 4-4 Interactive Lab'}
          </span>
          <h3 className="text-lg sm:text-xl font-black">
            {isAr ? 'مختبر التحسين التكراري: PDCA والتفكير التصميمي و A/B' : 'PDCA Loop, Design Thinking & A/B Test Simulator'}
          </h3>
        </div>

        <div className="flex flex-wrap bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-black gap-1">
          {([
            { id: 'PDCA', en: '1. PDCA Cycle', ar: '1. دورة PDCA' },
            { id: 'DT', en: '2. Design Thinking', ar: '2. التفكير التصميمي' },
            { id: 'AB', en: '3. A/B Testing', ar: '3. اختبار A/B' },
          ] as const).map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === item.id ? 'bg-amber-400 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
            >
              {isAr ? item.ar : item.en}
            </button>
          ))}
        </div>
      </div>

      {tab === 'PDCA' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PDCA_STEPS.map((st, idx) => (
              <button
                key={st.key}
                type="button"
                onClick={() => setPdcaIdx(idx)}
                className={`p-3 rounded-xl border text-xs font-black transition-all cursor-pointer ${
                  pdcaIdx === idx
                    ? `${st.color} text-white shadow-lg scale-[1.02]`
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {isAr ? st.title_ar : st.title_en}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePdca.key}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="p-5 rounded-2xl bg-slate-800/90 border border-amber-400/30 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-black text-amber-300">
                  {isAr ? activePdca.title_ar : activePdca.title_en}
                </h4>
                <button
                  type="button"
                  onClick={() => setPdcaIdx((pdcaIdx + 1) % PDCA_STEPS.length)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer"
                >
                  {isAr ? 'الخطوة التالية في الحلقة ↻' : 'Next Step in Loop ↻'}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                {isAr ? activePdca.desc_ar : activePdca.desc_en}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {tab === 'DT' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {DT_MODES.map((m, idx) => (
              <button
                key={m.key}
                type="button"
                onClick={() => {
                  setDtIdx(idx);
                  setDtLoopedBack(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                  dtIdx === idx
                    ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {isAr ? m.ar : m.en}
              </button>
            ))}
          </div>

          <motion.div
            key={activeDt.key + String(dtLoopedBack)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl bg-slate-800/90 border border-sky-400/30 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-lg font-black text-sky-300">{isAr ? activeDt.ar : activeDt.en}</h4>
              {dtIdx === 4 && (
                <button
                  type="button"
                  onClick={() => {
                    setDtIdx(1);
                    setDtLoopedBack(true);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer"
                >
                  {isAr ? 'الاختبار كشف فرضية خاطئة ← ارجع للتعريف!' : 'Test found a flaw → Loop Back to Define!'}
                </button>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {isAr ? activeDt.desc_ar : activeDt.desc_en}
            </p>
            {dtLoopedBack && (
              <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-400/40 text-xs font-bold text-amber-200">
                {isAr
                  ? 'تم الرجوع للخلف! التفكير التصميمي مرن وليس مساراً خطياً صارماً.'
                  : 'Looped back! Design Thinking moves back and forth rather than one strict straight line.'}
              </div>
            )}
          </motion.div>
        </div>
      )}

      {tab === 'AB' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAbMultiChange(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black border cursor-pointer ${
                !abMultiChange ? 'bg-emerald-400 text-slate-950 border-emerald-300' : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {isAr ? '✓ تغيير عنصر واحد فقط (لون الزر)' : '✓ Change 1 Element Only (Button Color)'}
            </button>
            <button
              type="button"
              onClick={() => setAbMultiChange(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black border cursor-pointer ${
                abMultiChange ? 'bg-rose-500 text-white border-rose-400' : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {isAr ? '✗ فخ: تغيير اللون + العنوان + الصورة معاً' : '✗ Trap: Change Color + Title + Image Together'}
            </button>

            <button
              type="button"
              onClick={() => setAbSampleSize(abSampleSize === 'SUFFICIENT' ? 'SMALL' : 'SUFFICIENT')}
              className="px-3.5 py-2 rounded-xl text-xs font-black border bg-slate-800 border-slate-600 text-amber-200 hover:bg-slate-700 cursor-pointer"
            >
              {abSampleSize === 'SUFFICIENT'
                ? isAr ? 'حجم العينة: كافٍ (200 زيارة)' : 'Sample: Sufficient (200 visits)'
                : isAr ? 'حجم العينة: قليل جداً (5 زيارات)' : 'Sample: Too Small (5 visits)'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white text-slate-900 space-y-2">
              <span className="text-[11px] font-black text-slate-500">Pattern A (50% traffic)</span>
              <div className="font-black text-sm">{isAr ? 'كتاب البرمجة' : 'Programming Book'}</div>
              <button type="button" className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-xs font-black">
                {isAr ? 'اشترِ الآن' : 'Buy Now'}
              </button>
              <div className="text-xs font-bold text-slate-600">
                {isAr ? 'نسبة النقر (CTR): 3.2%' : 'Click Rate: 3.2%'}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white text-slate-900 space-y-2">
              <span className="text-[11px] font-black text-slate-500">Pattern B (50% traffic)</span>
              <div className={abMultiChange ? 'font-serif italic text-lg text-purple-700' : 'font-black text-sm'}>
                {abMultiChange ? (isAr ? 'عرض خاص اليوم فقط!' : 'Special Deal Today!') : (isAr ? 'كتاب البرمجة' : 'Programming Book')}
              </div>
              <button type="button" className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-black">
                {abMultiChange ? (isAr ? 'اطلب فوراً →' : 'Order Instantly →') : (isAr ? 'اشترِ الآن' : 'Buy Now')}
              </button>
              <div className="text-xs font-bold text-emerald-700">
                {isAr ? 'نسبة النقر (CTR): 5.8%' : 'Click Rate: 5.8%'}
              </div>
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border text-xs font-bold ${
              !abMultiChange && abSampleSize === 'SUFFICIENT'
                ? 'bg-emerald-950/60 border-emerald-400/40 text-emerald-200'
                : 'bg-rose-950/70 border-rose-400/50 text-rose-200'
            }`}
          >
            {abMultiChange
              ? isAr
                ? 'تحذير: غيّرتَ عدة عناصر معاً! لا يمكنك عزل أي عنصر سبب الزيادة (أنت تقيس أثر الحزمة لا العنصر المنفرد).'
                : 'Warning: Multiple elements changed! You cannot isolate which change caused the lift (bundle effect only).'
              : abSampleSize === 'SMALL'
              ? isAr
                ? 'تحذير: العينة (5 زيارات) غير كافية! القاعدة الثانية تلزم بجمع بيانات كافية قبل اتخاذ القرار.'
                : 'Warning: 5 visits is not enough data! Wait for a sufficient sample before deciding.'
              : isAr
              ? 'اختبار A/B سليم 100%: تم عزل عنصر واحد (لون الزر) + جمع بيانات كافية ← يمكنك اعتماد الزر الأزرق بثقة!'
              : 'Valid A/B Test: 1 element isolated (button color) + sufficient sample → Safe to adopt the Blue button!'}
          </div>
        </div>
      )}
    </div>
  );
}

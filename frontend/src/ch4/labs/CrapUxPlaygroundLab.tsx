import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../App';

export default function CrapUxPlaygroundLab() {
  const { lang } = React.useContext(AppContext);
  const [stage, setStage] = useState<'PERSONA' | 'WIREFRAME' | 'CRAP'>('CRAP');

  const [contrast, setContrast] = useState(true);
  const [repetition, setRepetition] = useState(true);
  const [alignment, setAlignment] = useState(true);
  const [proximity, setProximity] = useState(true);

  const isAr = lang === 'ar';

  return (
    <div className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white p-5 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-indigo-300 block">
            {isAr ? 'مختبر الدرس 4-2 التفاعلي' : 'Lesson 4-2 Interactive Lab'}
          </span>
          <h3 className="text-lg sm:text-xl font-black">
            {isAr ? 'مختبر تجربة المستخدم ومبادئ CRAP الحية' : 'Live Wireframe & CRAP UX Playground'}
          </h3>
        </div>

        <div className="flex flex-wrap bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-black gap-1">
          {([
            { id: 'PERSONA', en: '1. Persona', ar: '1. الشخصية' },
            { id: 'WIREFRAME', en: '2. Wireframe', ar: '2. المخطط الهيكلي' },
            { id: 'CRAP', en: '3. CRAP Live', ar: '3. مبادئ CRAP' },
          ] as const).map(s => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStage(s.id)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                stage === s.id ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
            >
              {isAr ? s.ar : s.en}
            </button>
          ))}
        </div>
      </div>

      {stage === 'PERSONA' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-800/80 border border-indigo-400/30 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="sm:col-span-1 flex flex-col items-center justify-center bg-indigo-950/60 rounded-2xl p-4 border border-indigo-500/30">
            <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-2xl font-black mb-2">
              {isAr ? 'ط' : 'T'}
            </div>
            <div className="font-black text-base">{isAr ? 'طارق (32 سنة)' : 'Tarek (Age 32)'}</div>
            <div className="text-xs text-indigo-200 font-bold">{isAr ? 'موظف مكتب' : 'Office Worker'}</div>
          </div>
          <div className="sm:col-span-2 space-y-2.5 text-xs sm:text-sm">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700">
              <span className="font-black text-indigo-300 block mb-0.5">{isAr ? 'الغرض (Purpose):' : 'Purpose:'}</span>
              {isAr ? 'مقارنة المنتجات وشراء كتاب على هاتفه الذكي.' : 'Compare products and buy on his smartphone.'}
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700">
              <span className="font-black text-emerald-300 block mb-0.5">{isAr ? 'السياق والتحدي (Context & Challenge):' : 'Context & Challenge:'}</span>
              {isAr ? 'يتصفح أثناء المواصلات ويحتاج المعلومة بسرعة على شاشة صغيرة.' : 'Browsing during commute; needs key info fast on a small screen.'}
            </div>
            <div className="p-2.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs font-bold">
              {isAr ? 'تذكّر: سرعة خادم الموقع ليست من بيانات الـ Persona!' : 'Exam Trap: Server speed is NOT part of a Persona!'}
            </div>
          </div>
        </motion.div>
      )}

      {stage === 'WIREFRAME' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-200 text-slate-800 p-5 border-2 border-slate-400 space-y-3"
        >
          <div className="flex items-center justify-between text-xs font-black text-slate-600">
            <span>{isAr ? 'مخطط هيكلي رمادي (بدون ألوان أو زخارف)' : 'Grayscale Wireframe (Zero Colors or Fonts Yet)'}</span>
            <span className="px-2 py-0.5 rounded bg-slate-300 text-slate-800">
              {isAr ? 'للاتفاق على المواضع أولاً' : 'Stakeholder Agreement First'}
            </span>
          </div>
          <div className="h-10 rounded-lg bg-slate-400 flex items-center justify-center font-black text-xs text-white">
            {isAr ? 'Header — الشعار واسم الموقع' : 'Header — Logo / Site Name'}
          </div>
          <div className="h-7 rounded-lg bg-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
            {isAr ? 'Navigation — شريط التنقل' : 'Navigation Menu'}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 h-28 rounded-lg bg-white border-2 border-dashed border-slate-400 flex items-center justify-center font-bold text-xs text-slate-600 p-2 text-center">
              {isAr ? 'Main Content — قائمة المنتجات والأسعار (الأولوية الأولى)' : 'Main Content — Product Cards & Prices (Top Priority)'}
            </div>
            <div className="col-span-1 h-28 rounded-lg bg-slate-300/80 border border-slate-400 flex items-center justify-center font-bold text-xs text-slate-600 p-2 text-center">
              {isAr ? 'Sidebar — معلومات جانبية' : 'Sidebar — Related Info'}
            </div>
          </div>
          <div className="h-8 rounded-lg bg-slate-400 flex items-center justify-center font-bold text-xs text-white">
            {isAr ? 'Footer — التذييل' : 'Footer — Copyright & Contact'}
          </div>
        </motion.div>
      )}

      {stage === 'CRAP' && (
        <div className="space-y-4">
          {/* 4 CRAP Toggles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { key: 'C', val: contrast, set: setContrast, en: 'Contrast', ar: 'التباين (C)', color: 'amber' },
              { key: 'R', val: repetition, set: setRepetition, en: 'Repetition', ar: 'التكرار (R)', color: 'cyan' },
              { key: 'A', val: alignment, set: setAlignment, en: 'Alignment', ar: 'المحاذاة (A)', color: 'violet' },
              { key: 'P', val: proximity, set: setProximity, en: 'Proximity', ar: 'التقارب (P)', color: 'emerald' },
            ].map(item => (
              <button
                key={item.key}
                type="button"
                onClick={() => item.set(!item.val)}
                className={`p-2.5 rounded-xl border text-xs font-black transition-all flex items-center justify-between cursor-pointer ${
                  item.val
                    ? 'bg-white text-slate-950 border-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                <span>{isAr ? item.ar : item.en}</span>
                <span className={`px-2 py-0.5 rounded-md text-[10px] ${item.val ? 'bg-emerald-600 text-white' : 'bg-rose-900 text-rose-200'}`}>
                  {item.val ? 'ON' : 'OFF'}
                </span>
              </button>
            ))}
          </div>

          {/* Live Preview Canvas */}
          <motion.div
            layout
            dir={isAr ? 'rtl' : 'ltr'}
            className="rounded-2xl bg-white text-slate-900 p-5 border border-slate-200 shadow-inner"
          >
            {/* Header */}
            <div className={`mb-4 pb-3 border-b border-slate-200 ${alignment ? (isAr ? 'text-right' : 'text-left') : 'text-center'}`}>
              <h4
                className={
                  contrast
                    ? 'text-2xl font-black text-slate-950'
                    : 'text-xs font-normal text-slate-400'
                }
              >
                {isAr ? 'متجر الكتب التعليمية' : 'Study Books Store'}
              </h4>
              <p className={contrast ? 'text-xs text-slate-600 mt-0.5' : 'text-xs text-slate-400'}>
                {isAr ? 'مقارنة سريعة للكتب' : 'Quick book comparison'}
              </p>
            </div>

            {/* Product Cards */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${proximity ? 'gap-5' : 'gap-1'}`}>
              {[
                { name_ar: 'كتاب البرمجة', name_en: 'Programming Guide', price_ar: '120 ج.م', price_en: '120 EGP', styleOff: 'text-pink-600 italic font-serif' },
                { name_ar: 'ملخص الذكاء الاصطناعي', name_en: 'AI Summary Pack', price_ar: '150 ج.م', price_en: '150 EGP', styleOff: 'text-lime-700 font-mono uppercase' },
              ].map((prod, idx) => (
                <motion.div
                  layout
                  key={idx}
                  className={`rounded-xl border transition-all ${
                    proximity ? 'p-4 border-slate-200 bg-slate-50 space-y-2' : 'p-1 border-transparent bg-white space-y-5'
                  } ${alignment ? (isAr ? 'text-right' : 'text-left') : idx === 0 ? 'text-center' : 'text-left'}`}
                >
                  <div
                    className={
                      repetition
                        ? 'text-sm font-black text-indigo-800 flex items-center gap-1.5'
                        : `text-xs ${prod.styleOff}`
                    }
                  >
                    <span className={repetition ? 'inline-block w-2 h-2 rounded-sm bg-indigo-600' : 'hidden'} />
                    <span>{isAr ? prod.name_ar : prod.name_en}</span>
                  </div>

                  <div className={contrast ? 'text-base font-black text-slate-900' : 'text-xs text-slate-400'}>
                    {isAr ? prod.price_ar : prod.price_en}
                  </div>

                  <button
                    type="button"
                    className={
                      contrast
                        ? 'px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-sm cursor-pointer'
                        : 'px-2 py-0.5 rounded bg-slate-200 text-slate-500 text-[11px] cursor-pointer'
                    }
                  >
                    {isAr ? 'شراء الآن' : 'Buy Now'}
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] font-bold text-slate-500">
              {isAr
                ? `اتجاه المحاذاة المطبق: ${alignment ? 'من اليمين إلى اليسار (RTL) متسق للعربية' : 'عشوائي غير متسق!'}`
                : `Active Alignment: ${alignment ? 'Consistent Left-to-Right (LTR) baseline' : 'Inconsistent / scattered!'}`}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

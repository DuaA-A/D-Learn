import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../App';

type MediumKey = 'TV' | 'RADIO' | 'NEWSPAPER' | 'WEBSITE' | 'SNS';

interface MediumInfo {
  key: MediumKey;
  name_en: string;
  name_ar: string;
  info_en: string;
  info_ar: string;
  direction_en: string;
  direction_ar: string;
  internet_en: string;
  internet_ar: string;
  bestFor_en: string;
  bestFor_ar: string;
  watchOut_en: string;
  watchOut_ar: string;
  color: string;
}

const MEDIA_DATA: MediumInfo[] = [
  {
    key: 'TV',
    name_en: 'Television (TV)',
    name_ar: 'التلفزيون',
    info_en: 'Video + Audio',
    info_ar: 'فيديو + صوت',
    direction_en: 'One-Way (Sender → Receiver)',
    direction_ar: 'أحادي الاتجاه (من المرسل للمتلقي)',
    internet_en: 'No Internet required',
    internet_ar: 'لا يحتاج اتصالاً بالإنترنت',
    bestFor_en: 'Reaching millions at once with sight & sound',
    bestFor_ar: 'إعلام عدد كبير من الناس في آن واحد بالصوت والصورة',
    watchOut_en: 'Users cannot reply directly; high budget',
    watchOut_ar: 'لا يدعم التفاعل ثنائي الاتجاه؛ تكلفته أعلى',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    key: 'RADIO',
    name_en: 'Radio',
    name_ar: 'الراديو',
    info_en: 'Audio Only',
    info_ar: 'صوت فقط',
    direction_en: 'One-Way (Sender → Receiver)',
    direction_ar: 'أحادي الاتجاه',
    internet_en: 'No Internet required',
    internet_ar: 'لا يحتاج اتصالاً بالإنترنت',
    bestFor_en: 'Listening on the move alongside other tasks',
    bestFor_ar: 'الاستماع أثناء التنقل أو أداء مهام أخرى',
    watchOut_en: 'Audio only (no text, images, or video)',
    watchOut_ar: 'ينقل الصوت فقط دون صور أو نصوص',
    color: 'from-cyan-600 to-sky-700',
  },
  {
    key: 'NEWSPAPER',
    name_en: 'Newspaper',
    name_ar: 'الصحيفة المطبوعة',
    info_en: 'Text + Images',
    info_ar: 'نصوص + صور',
    direction_en: 'One-Way (Sender → Receiver)',
    direction_ar: 'أحادي الاتجاه',
    internet_en: 'No Internet required (Physical print)',
    internet_ar: 'تُقرأ بلا إنترنت (تبقى مادياً)',
    bestFor_en: 'Permanent physical copy for offline readers',
    bestFor_ar: 'الجمهور الذي لا يملك إنترنت منزلياً',
    watchOut_en: 'Cannot be updated instantly after printing',
    watchOut_ar: 'لا يمكن تحديثها فورياً بعد الطباعة',
    color: 'from-slate-600 to-slate-800',
  },
  {
    key: 'WEBSITE',
    name_en: 'Website',
    name_ar: 'الموقع الإلكتروني',
    info_en: 'Text + Images + Video + Audio',
    info_ar: 'نصوص + صور + فيديو + صوت',
    direction_en: 'One-way base + Two-way via forms/comments',
    direction_ar: 'أحادي أساساً + تفاعل ثنائي بالنماذج والتعليقات',
    internet_en: 'Requires Internet (unless cached)',
    internet_ar: 'يتطلب اتصالاً بالإنترنت عادةً',
    bestFor_en: 'Detailed specs, anytime updates, browser-only (no install)',
    bestFor_ar: 'معلومات تفصيلية بلا حد، تحديث بأي وقت، متصفح فقط بلا تثبيت',
    watchOut_en: 'Users must actively visit it; speed varies by device',
    watchOut_ar: 'لا يصل تلقائياً دون فتحه؛ يتفاوت العرض حسب الجهاز والشبكة',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    key: 'SNS',
    name_en: 'SNS (Social Media)',
    name_ar: 'وسائل التواصل الاجتماعي',
    info_en: 'Text + Images + Video + Audio',
    info_ar: 'نصوص + صور + فيديو + صوت',
    direction_en: 'Two-Way (Post, reply, share)',
    direction_ar: 'ثنائي الاتجاه بالكامل (نشر ومشاركة)',
    internet_en: 'Requires Internet',
    internet_ar: 'يتطلب اتصالاً بالإنترنت',
    bestFor_en: 'Fastest rapid spread & word-of-mouth sharing',
    bestFor_ar: 'أسرع انتشار للمعلومات والتناقل الشفهي والمشاركة',
    watchOut_en: 'Less structured for long, permanent reference specs',
    watchOut_ar: 'أقل تنظيماً للمعلومات التفصيلية مقارنة بالموقع',
    color: 'from-purple-600 to-violet-700',
  },
];

interface ScenarioItem {
  id: string;
  goal_en: string;
  goal_ar: string;
  winner_en: string;
  winner_ar: string;
  why_en: string;
  why_ar: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: 'sc1',
    goal_en: 'Make full product specs & instructions available anytime',
    goal_ar: 'إتاحة المواصفات التفصيلية وطريقة الاستخدام في أي وقت',
    winner_en: 'Website',
    winner_ar: 'الموقع الإلكتروني',
    why_en: 'No limit on information volume, organized in pages, and updatable anytime.',
    why_ar: 'لا يوجد حد لحجم المعلومات، ويمكن تنظيمها وتحديثها في أي وقت.',
  },
  {
    id: 'sc2',
    goal_en: 'Have users spread news rapidly by word of mouth',
    goal_ar: 'انتشار الخبر بسرعة عبر التناقل ومشاركة المستخدمين',
    winner_en: 'SNS (Social Networking Service)',
    winner_ar: 'وسائل التواصل الاجتماعي (SNS)',
    why_en: 'Two-way sharing lets users voluntarily repost and spread information fast.',
    why_ar: 'يتيح للمستخدمين النشر والمشاركة طوعاً بسرعة فائقة.',
  },
  {
    id: 'sc3',
    goal_en: 'Send a tailored promo directly to existing customers',
    goal_ar: 'إرسال حملة ترويجية مباشرة ومخصصة لأشخاص محددين',
    winner_en: 'Email / Direct Messages',
    winner_ar: 'البريد الإلكتروني أو الرسائل المباشرة',
    why_en: 'Delivered individually to specific recipients rather than broadcast publicly.',
    why_ar: 'تصل بشكل فردي ومخصص لكل شخص مستهدف.',
  },
  {
    id: 'sc4',
    goal_en: 'Inform millions simultaneously with video + sound',
    goal_ar: 'إعلام عدد كبير من الناس في آن واحد باستخدام الفيديو',
    winner_en: 'TV (or SNS Ads)',
    winner_ar: 'التلفزيون (أو إعلانات SNS)',
    why_en: 'Combines video + audio with massive simultaneous reach.',
    why_ar: 'يجمع الفيديو والصوت ويصل لجمهور واسع في لحظة واحدة.',
  },
  {
    id: 'sc5',
    goal_en: 'Reach families with no home Internet connection',
    goal_ar: 'الوصول لعائلات لا تملك اتصالاً منزلياً بالإنترنت',
    winner_en: 'Newspaper / Print + Local Radio / TV',
    winner_ar: 'الصحيفة المطبوعة + الراديو المحلي / التلفزيون',
    why_en: 'Websites need Internet and active visits; print and broadcast work offline.',
    why_ar: 'الموقع يتطلب إنترنت وزيارة نشطة؛ بينما المطبوعات والراديو تعمل بلا إنترنت.',
  },
];

export default function MediaMixerLab() {
  const { lang } = React.useContext(AppContext);
  const [tab, setTab] = useState<'EXPLORE' | 'MATCH'>('EXPLORE');
  const [selectedMedium, setSelectedMedium] = useState<MediumKey>('WEBSITE');
  const [selectedScenario, setSelectedScenario] = useState<string>('sc1');

  const activeMedium = MEDIA_DATA.find(m => m.key === selectedMedium) || MEDIA_DATA[3];
  const activeScenario = SCENARIOS.find(s => s.id === selectedScenario) || SCENARIOS[0];

  return (
    <div className="rounded-3xl border-2 border-sky-200 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white p-5 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-sky-300 block">
            {lang === 'ar' ? 'مختبر الدرس 4-1 التفاعلي' : 'Lesson 4-1 Interactive Lab'}
          </span>
          <h3 className="text-lg sm:text-xl font-black">
            {lang === 'ar' ? 'مستكشف الوسائط ومُطابق الأهداف' : 'Media Explorer & Purpose Matchmaker'}
          </h3>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-black">
          <button
            type="button"
            onClick={() => setTab('EXPLORE')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              tab === 'EXPLORE' ? 'bg-sky-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'ar' ? '1. قارن الوسائط الـ 5' : '1. Inspect 5 Media'}
          </button>
          <button
            type="button"
            onClick={() => setTab('MATCH')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              tab === 'MATCH' ? 'bg-emerald-400 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'ar' ? '2. اختر للهدف' : '2. Match Purpose'}
          </button>
        </div>
      </div>

      {tab === 'EXPLORE' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {MEDIA_DATA.map(m => (
              <button
                key={m.key}
                type="button"
                onClick={() => setSelectedMedium(m.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
                  selectedMedium === m.key
                    ? 'bg-white text-slate-950 border-white shadow-md scale-[1.03]'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {lang === 'ar' ? m.name_ar : m.name_en}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMedium.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl bg-gradient-to-br ${activeMedium.color} p-5 border border-white/15 shadow-lg`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4 className="text-xl font-black">{lang === 'ar' ? activeMedium.name_ar : activeMedium.name_en}</h4>
                <span className="px-3 py-1 rounded-full bg-black/25 text-xs font-bold">
                  {lang === 'ar' ? activeMedium.info_ar : activeMedium.info_en}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-black/20 border border-white/10">
                  <span className="block text-[10px] font-black uppercase text-white/70 mb-1">
                    {lang === 'ar' ? 'اتجاه الاتصال' : 'Communication Direction'}
                  </span>
                  <span className="font-bold">{lang === 'ar' ? activeMedium.direction_ar : activeMedium.direction_en}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/10">
                  <span className="block text-[10px] font-black uppercase text-white/70 mb-1">
                    {lang === 'ar' ? 'الحاجة للإنترنت' : 'Internet Requirement'}
                  </span>
                  <span className="font-bold">{lang === 'ar' ? activeMedium.internet_ar : activeMedium.internet_en}</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-300/30">
                  <span className="block text-[10px] font-black uppercase text-emerald-200 mb-1">
                    {lang === 'ar' ? 'أفضل استخدام (نقطة القوة)' : 'Best Used For (Strength)'}
                  </span>
                  <span className="font-bold text-emerald-50">{lang === 'ar' ? activeMedium.bestFor_ar : activeMedium.bestFor_en}</span>
                </div>
                <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-300/30">
                  <span className="block text-[10px] font-black uppercase text-rose-200 mb-1">
                    {lang === 'ar' ? 'القيد / انتبه في الامتحان' : 'Constraint / Watch Out'}
                  </span>
                  <span className="font-bold text-rose-50">{lang === 'ar' ? activeMedium.watchOut_ar : activeMedium.watchOut_en}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block mb-1">
              {lang === 'ar' ? 'اختر الهدف أو السيناريو:' : 'Pick a goal or scenario:'}
            </span>
            {SCENARIOS.map(sc => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedScenario(sc.id)}
                className={`w-full text-start p-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  selectedScenario === sc.id
                    ? 'bg-emerald-500/20 border-emerald-400 text-white'
                    : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {lang === 'ar' ? sc.goal_ar : sc.goal_en}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScenario.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="rounded-2xl bg-slate-800/90 border border-emerald-500/40 p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-black uppercase text-emerald-300 tracking-wider">
                  {lang === 'ar' ? 'الوسيلة الأنسب (من كتاب الوزارة)' : 'Recommended Medium (Ministry Rule)'}
                </span>
                <h4 className="text-2xl font-black text-white mt-2 mb-3">
                  {lang === 'ar' ? activeScenario.winner_ar : activeScenario.winner_en}
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {lang === 'ar' ? activeScenario.why_ar : activeScenario.why_en}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-700 text-[11px] text-amber-300 font-bold">
                {lang === 'ar'
                  ? 'تذكّر: في الواقع العملي قد نجمع عدة وسائط معاً (إعلان تلفزيوني ← موقع ← SNS).'
                  : 'Remember: In practice, media are combined (TV ad → Website → SNS).'}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

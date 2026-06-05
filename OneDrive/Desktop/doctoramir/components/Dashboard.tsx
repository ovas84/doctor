import React, { useState, useEffect } from 'react';
import type { Language } from '../types';
import { UI_STRINGS, AVICENNA_QUOTES } from '../constants';
import { Sparkles, Activity, FileCheck, Compass, Heart, ChevronLeft, ChevronRight, MessageSquareCode, Clock, ShieldAlert, Monitor, Info } from 'lucide-react';

interface DashboardProps {
  language: Language;
  onNavigateToTab: (tabId: string) => void;
  onTriggerPreset: (promptText: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ language, onNavigateToTab, onTriggerPreset }) => {
  const strings = UI_STRINGS[language];
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    // Set a random start quote
    const rand = Math.floor(Math.random() * AVICENNA_QUOTES.length);
    setQuoteIdx(rand);
  }, []);

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % AVICENNA_QUOTES.length);
  };

  const handlePrevQuote = () => {
    setQuoteIdx((prev) => (prev - 1 + AVICENNA_QUOTES.length) % AVICENNA_QUOTES.length);
  };

  const activeQuote = AVICENNA_QUOTES[quoteIdx];

  // Modern Presets
  const presetsFa = [
    { title: "خوانش دست‌خط پزشکان با هوش مصنوعی", desc: "کشف داروی ناخوانا در نسخه‌های کاغذی قدیمی خط‌خورده", text: "من یک تصویر از نسخه دستی پزشک برات فرستادم. لطفاً داروها، دوز مصرفی، مکانیسم و تداخلات تایید شده FDA را برای من استخراج کن." },
    { title: "سنجش و تفسیر آزمایش خون", desc: "بارگذاری عکس پاتولوژی، هورمون‌ها، چربی و قند خون", text: "یک عکس آزمایش غربالگری و خون برایت ارسال کرده‌ام. لطفاً فاکتورها را ساده‌سازی کن و وضعیت بیماری احتمالی و توصیه‌ها را به من بگو." },
    { title: "تداخل داروهای شیمیایی و طبیعی", desc: "بررسی تداخل داروهای گیاهی با قرص‌های شیمیایی و قلبی", text: "آیا مصرف گیاهان دارویی ایرانی با داروهای تجویزی قلبی-عروقی نظیر آتورواستاتین، آسپرین یا متوپرولول تداخل دارد؟ لطفا به تفکیک رفرنس توضیح بده." }
  ];

  const presetsEn = [
    { title: "Decipher Handwriting", desc: "Extract unreadable medications from wet prescriptions", text: "I have uploaded an image of a handwritten prescription. Please search the names, analyze, and tell me the guidelines." },
    { title: "Screening Report Checker", desc: "Interpret hormonal screening, biopsy or blood lab reports", text: "I have attached my screening laboratory document. Please simplify the outcomes and point out normal vs concerning ranges." },
    { title: "Drug-Herb Interactions Review", desc: "Verify collision of chemicals versus active traditional herbs", text: "Does traditional tea or mint distillate pose any warning/hazard with daily blood thinners (Aspirin/Atorvastatin)? Detail the chemical conflicts." }
  ];

  const activePresets = language === 'fa' ? presetsFa : presetsEn;

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-1">
      {/* 1. HERO ARCHITECTURAL CARD - BANNER (Sky-Blue Modern Medical Palace Style) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0288D1] via-[#0091ea] to-[#4FC3F7] text-white p-8 md:p-10 rounded-[36px] shadow-xl flex flex-col md:flex-row justify-between items-center gap-8 border border-sky-200/35">
        
        {/* Subtle Geometric Mandala Watermark simulation directly with SVG background */}
        <div className="absolute right-0 top-0 opacity-15 pointer-events-none transform translate-x-12 -translate-y-12 animate-spin-slow">
          <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" />
            <polygon points="50,10 90,50 50,90 10,50" stroke="currentColor" strokeWidth="0.75" fill="none" />
            <polygon points="50,20 80,50 50,80 20,50" stroke="currentColor" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        {/* Doctor clinical bio */}
        <div className="space-y-4 flex-1 relative z-10 text-right md:text-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-sky-50 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            {strings.brandSubtitle}
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {strings.headerTitle} 🩺
          </h2>
          <p className="text-sky-50 text-xs md:text-sm max-w-xl leading-relaxed">
            {language === 'fa'
              ? 'مجموعه‌ای مجهز از دپارتمان‌های فوق‌تخصصی درمانگاهی بالینی همراه با داروخانه هوشمند تندرستی آمیری تحت رهبری مجرب‌ترین پزشکان بورد تخصصی، مطابق با معتبرترین استانداردهای جامعه پزشکی دنیا.'
              : 'A state-of-the-art medical system integrating advanced clinical diagnostic algorithms with elite board certified specialists (AHA, ADA, NCCN) and a digital pharmacy.'}
          </p>

          <div className="flex gap-3 pt-2 justify-start md:justify-start">
            <button
              onClick={() => onNavigateToTab('chat')}
              className="px-6 py-3 bg-white text-[#0288D1] hover:bg-sky-50 font-black text-xs rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer transform hover:-translate-y-0.5"
            >
              {language === 'fa' ? 'شروع مشاوره فوق‌تخصصی' : 'Symptom Consultation'}
            </button>
            <button
              onClick={() => onNavigateToTab('temperament')}
              className="px-6 py-3 border border-white/30 hover:bg-white/10 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer"
            >
              {language === 'fa' ? 'بخش پزشکان فوق‌تخصص' : 'Elite Specialists Board'}
            </button>
          </div>
        </div>

        {/* Doctor Mascot Visual */}
        <div className="flex-shrink-0 w-32 h-32 md:w-36 md:h-36 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center shadow-lg relative z-10 overflow-hidden group">
          <span className="text-6xl md:text-7xl select-none transform group-hover:scale-110 transition-transform duration-300">👨‍⚕️</span>
          {/* Wave ripple ring effect */}
          <span className="absolute inset-0 border-2 border-white/30 rounded-full animate-ping opacity-20 pointer-events-none"></span>
        </div>
      </div>

      {/* 2. WISDOM APHORISMS PANEL (Heartbeat motif) */}
      <div className="bg-gradient-to-br from-[#fafcff] to-white border border-sky-100 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
        <div className="flex-shrink-0 flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#0288D1] animate-heartbeat" />
          <h4 className="font-extrabold text-[#112a3d] text-xs uppercase tracking-wider">{strings.avicennaAphorism}</h4>
        </div>

        <p className="flex-1 text-center font-medium text-xs md:text-sm text-[#112a3d] leading-relaxed max-w-2xl">
          {language === 'fa' ? activeQuote.fa : activeQuote.en}
        </p>

        <div className="flex gap-1.5">
          <button
            onClick={handlePrevQuote}
            className="p-1.5 rounded-lg border border-sky-100 text-[#0288D1] hover:bg-sky-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextQuote}
            className="p-1.5 rounded-lg border border-sky-100 text-[#0288D1] hover:bg-sky-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. BENTO GRID PORTAL STATS & METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Clinician Bento 1: Organ Map Trigger */}
        <button
          onClick={() => onNavigateToTab('bodymap')}
          className="bg-white border border-sky-100 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0288D1] transition-all flex flex-col justify-between items-start h-44 group cursor-pointer text-right w-full"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0288D1] border border-sky-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Compass className="w-5 h-5" />
          </div>
          <div className="text-right">
            <h4 className="font-extrabold text-[#112a3d] text-base mt-4">{strings.quickDiagnosis}</h4>
            <p className="text-[11px] text-[#546e7a] mt-1 leading-relaxed">
              {language === 'fa' ? 'نقشه‌برداری خلاق اندام‌ها جهت تشخیص عوارض سر، قلب، ریه‌ها، روده و کبد.' : 'Anatomy pathology analyzer of major physiological organ systems.'}
            </p>
          </div>
        </button>

        {/* Clinician Bento 2: Triage Specialists */}
        <button
          onClick={() => onNavigateToTab('temperament')}
          className="bg-white border border-sky-100 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0288D1] transition-all flex flex-col justify-between items-start h-44 group cursor-pointer text-right w-full"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div className="text-right">
            <h4 className="font-extrabold text-[#112a3d] text-base mt-4">{strings.dailyTemperament}</h4>
            <p className="text-[11px] text-[#546e7a] mt-1 leading-relaxed">
              {language === 'fa' ? 'سنجش وضعیت بیمار بر اساس علائم همراه غدد، قلب و اعصاب بورد پزشک آمیری.' : 'Dynamic clinic routing and automated clinical specialist matching.'}
            </p>
          </div>
        </button>

        {/* Clinician Bento 3: Med Alert Panel */}
        <button
          onClick={() => onNavigateToTab('medication')}
          className="bg-white border border-sky-100 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0288D1] transition-all flex flex-col justify-between items-start h-44 group cursor-pointer text-right w-full"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Clock className="w-5 h-5" />
          </div>
          <div className="text-right">
            <h4 className="font-extrabold text-[#112a3d] text-base mt-4">{strings.activeAlarms}</h4>
            <p className="text-[11px] text-[#546e7a] mt-1 leading-relaxed">
              {language === 'fa' ? 'پستو مجازی قرص‌های تجویزی با سیستم تنظیم هشدار مرافقت از بیمار.' : 'Adjust timing constraints and dosage alerts in the formulary.'}
            </p>
          </div>
        </button>
      </div>

      {/* 4. PRESET ACTIONS CLINICS PANEL (ULTRA MODERN UTILITY) */}
      <div className="bg-gradient-to-br from-[#fafcff] to-white border border-sky-100 p-6 rounded-[28px] shadow-sm text-right">
        <h4 className="font-extrabold text-[#112a3d] text-base flex items-center gap-2 mb-4 border-b border-sky-50 pb-2 justify-start">
          <MessageSquareCode className="w-5 h-5 text-[#0288D1]" />
          {language === 'fa' ? 'سرویس‌های تشخیصی تخصصی پزشک آمیری' : 'Advanced Clinical AI Analytical Ports'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {activePresets.map((pr, id) => (
            <button
              key={id}
              onClick={() => onTriggerPreset(pr.text)}
              className="p-4 rounded-xl border border-sky-100 bg-white text-right hover:border-[#0288D1] hover:shadow-md transition-all flex flex-col justify-between cursor-pointer w-full group/btn"
            >
              <div>
                <span className="block font-extrabold text-xs text-stone-850 leading-snug group-hover/btn:text-[#0288D1] transition-colors">{pr.title}</span>
                <span className="block text-[10px] text-[#546e7a] mt-2 leading-relaxed">{pr.desc}</span>
              </div>
              <div className="mt-4 flex justify-between items-center w-full">
                <span className="text-[10px] text-[#0288D1] font-bold">{language === 'fa' ? 'فراخوانی سرویس ◀' : 'Launch Unit ◀'}</span>
                <FileCheck className="w-4 h-4 text-stone-300" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

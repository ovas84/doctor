import React, { useState } from 'react';
import type { Language, LabValue } from '../types';
import { UI_STRINGS } from '../constants';
import { Beaker, CheckCircle2, AlertTriangle, AlertOctagon, RefreshCw, Send, ArrowLeft, ArrowRight } from 'lucide-react';

interface LabAnalyzerProps {
  language: Language;
  onAnalyzeLab: (reportPrompt: string) => void;
}

const LabAnalyzer: React.FC<LabAnalyzerProps> = ({ language, onAnalyzeLab }) => {
  const strings = UI_STRINGS[language];

  const defaultLabValues: LabValue[] = [
    { id: 'glucose', name: strings.glucoseName, symbol: 'FBS', value: 95, unit: 'mg/dL', minNormal: 70, maxNormal: 100, category: 'blood' },
    { id: 'hemoglobin', name: strings.hemoglobinName, symbol: 'Hb', value: 14.2, unit: 'g/dL', minNormal: 12.0, maxNormal: 17.0, category: 'blood' },
    { id: 'cholesterol', name: strings.cholesterolName, symbol: 'CHOL', value: 185, unit: 'mg/dL', minNormal: 120, maxNormal: 200, category: 'lipid' },
    { id: 'tsh', name: strings.tshName, symbol: 'TSH', value: 2.1, unit: 'uIU/mL', minNormal: 0.4, maxNormal: 4.0, category: 'hormone' },
    { id: 'vitamind', name: strings.vitaminDName, symbol: 'Vit D3', value: 14, unit: 'ng/mL', minNormal: 30, maxNormal: 100, category: 'vitamin' },
  ];

  const [labStates, setLabStates] = useState<LabValue[]>(defaultLabValues);
  const [activeLabId, setActiveLabId] = useState<string>('glucose');

  const activeLab = labStates.find(l => l.id === activeLabId) || labStates[0];

  const getStatus = (item: LabValue) => {
    if (item.value < item.minNormal) return 'low';
    if (item.value > item.maxNormal) return 'high';
    return 'normal';
  };

  const handleValueChange = (id: string, val: number) => {
    setLabStates((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value: val } : item))
    );
  };

  const status = getStatus(activeLab);

  const getStatusBadge = (stat: 'low' | 'normal' | 'high') => {
    switch (stat) {
      case 'low':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5" />
            {strings.labStatusLow}
          </span>
        );
      case 'high':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertOctagon className="w-3.5 h-3.5" />
            {strings.labStatusHigh}
          </span>
        );
      case 'normal':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {strings.labStatusNormal}
          </span>
        );
    }
  };

  const handleTriggerAnalysis = () => {
    // Generate standard prompts
    const reports = labStates.map(l => {
      const statusStr = getStatus(l);
      return `- ${l.name} (${l.symbol}): ${l.value} ${l.unit} [رنج طبیعی: ${l.minNormal} - ${l.maxNormal}] -> وضعیت: ${statusStr === 'normal' ? 'نرمال' : statusStr === 'low' ? 'کمبود/پایین' : 'افزایش/بالا'}`;
    }).join('\n');

    const fullPrompt = `${language === 'fa' ? 'لطفاً آزمایش خون من را با اطلاعات زیر تحلیل کنید:' : 'Please analyze my blood lab values:'}\n${reports}\n\n${
      language === 'fa'
        ? 'بنویس چه عوارضی می‌تواند داشته باشد و حکیم ابوعلی سینا چه پیشنهادات گیاهی و طب سنتی دارد و همزمان علم پزشکی مدرن چه داروهایی پیشنهاد می‌دهد.'
        : 'Briefly mention the possible implications from both modern and Avicennian medical wisdom.'
    }`;

    onAnalyzeLab(fullPrompt);
  };

  // Determine positions for gauge slider
  const range = activeLab.maxNormal * 1.5;
  const percentage = Math.min(Math.max((activeLab.value / range) * 100, 5), 95);

  const minNormalPct = (activeLab.minNormal / range) * 100;
  const maxNormalPct = (activeLab.maxNormal / range) * 100;

  return (
    <div className="bg-[#fcfbf7] border border-stone-200/60 rounded-3xl p-6 shadow-xl max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-stretch">
      {/* Parameters Panel List */}
      <div className="w-full lg:w-[350px] flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-stone-800 border-b border-stone-200 pb-3 flex items-center gap-2">
            <Beaker className="w-5 h-5 text-teal-600" />
            {strings.tabLabAnalyzer}
          </h3>
          <p className="text-xs text-stone-400 mt-2">
            {language === 'fa' ? 'عناوینی مایل به تحلیل را از لیست زیر تیک بزنید:' : 'Select metrics to modify for diagnostics:'}
          </p>

          <div className="space-y-2.5 mt-5">
            {labStates.map((item) => {
              const active = item.id === activeLabId;
              const currentStat = getStatus(item);
              const statusColor = currentStat === 'normal' ? 'bg-emerald-500' : currentStat === 'low' ? 'bg-amber-500' : 'bg-red-500';

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveLabId(item.id)}
                  className={`w-full text-right p-3 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                    active ? 'border-teal-600 bg-teal-50/40 shadow-sm font-semibold' : 'border-stone-200 bg-white hover:bg-stone-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${statusColor}`} />
                    <div>
                      <span className="block text-sm text-stone-800">{item.name}</span>
                      <span className="block text-[10px] text-stone-400 mt-0.5 font-mono">{item.symbol}</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="font-mono text-sm px-2 py-0.5 bg-stone-100/60 text-stone-700 rounded-lg">{item.value} {item.unit}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleTriggerAnalysis}
          className="mt-6 w-full bg-[#1b4332] text-[#f4ebe1] hover:bg-[#2d6a4f] transition-all py-3.5 px-4 rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          {strings.analyzeMyLabButton}
        </button>
      </div>

      {/* Lab Dashboard Gauge Detail Pane */}
      <div className="flex-1 bg-white border border-stone-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-100 pb-4">
            <div>
              <h4 className="text-lg font-bold text-stone-800">{activeLab.name}</h4>
              <span className="text-xs font-mono text-stone-400">{activeLab.symbol} ({activeLab.category.toUpperCase()})</span>
            </div>
            {getStatusBadge(status)}
          </div>

          {/* Interactive Range Gauge */}
          <div className="my-10">
            <h5 className="text-xs font-medium text-stone-500 mb-6">{strings.inputLabValue}</h5>

            {/* Visual Bar Indicator */}
            <div className="relative pt-4 pb-2">
              <div className="h-2.5 bg-stone-100 rounded-full relative overflow-visible">
                {/* Safe normal range marker zone */}
                <div
                  className="absolute h-full bg-emerald-500/20 border-x border-emerald-500/10"
                  style={{ left: `${minNormalPct}%`, right: `${100 - maxNormalPct}%` }}
                />

                {/* Left (Low) Marker */}
                <div className="absolute w-0.5 h-5 bg-stone-300 -top-1" style={{ left: `${minNormalPct}%` }}>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono whitespace-nowrap text-stone-400">{activeLab.minNormal}</span>
                </div>

                {/* Right (High) Marker */}
                <div className="absolute w-0.5 h-5 bg-stone-300 -top-1" style={{ left: `${maxNormalPct}%` }}>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono whitespace-nowrap text-stone-400">{activeLab.maxNormal}</span>
                </div>

                {/* Current Value pin pointer */}
                <div
                  className="absolute pointer-events-none transition-all duration-300"
                  style={{ left: `${percentage}%` }}
                >
                  <div className="w-5 h-5 rounded-full bg-teal-600 border-2 border-white shadow-md absolute -bottom-1 -ml-2.5 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div className="absolute -top-7 -ml-6 bg-stone-800 text-white font-mono text-[10px] px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                    {activeLab.value} {activeLab.unit}
                  </div>
                </div>
              </div>
            </div>

            {/* Slider control input */}
            <div className="mt-12 flex gap-3 items-center">
              <span className="text-[10px] text-stone-400">Min</span>
              <input
                type="range"
                min="0"
                max={range}
                step={activeLab.id === 'tsh' || activeLab.id === 'hemoglobin' ? 0.1 : 1}
                value={activeLab.value}
                onChange={(e) => handleValueChange(activeLab.id, parseFloat(e.target.value))}
                className="flex-1 accent-teal-600 cursor-pointer h-1.5 bg-stone-250 rounded"
              />
              <span className="text-[10px] text-stone-400">Max ({Math.round(range)})</span>
            </div>
          </div>

          {/* Clinician's Notes or Avicenna insight card */}
          <div className="mt-8 p-4.5 rounded-2xl bg-amber-50/40 border border-amber-100/70">
            <h6 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <span>🩺</span>
              {language === 'fa' ? 'توصیات بالینی ابن سینا درباره این شاخص' : 'Ibn Sina wisdom regarding this bio-marker:'}
            </h6>
            <p className="text-xs text-amber-800 leading-relaxed mt-2.5">
              {activeLab.id === 'glucose' && (
                language === 'fa'
                  ? 'رابطه مستقیم با هضم معده و رطوبت کبد دارد. قند خون بالا تجلی غلظت یا کثرت است. دم‌کرده دارچین به همراه اسطوخودوس به متعادل‌سازی آن کمک می‌کند.'
                  : 'Directly bound to liver performance and gastric warmth. High sugar levels signify excessive sweet humours.'
              )}
              {activeLab.id === 'hemoglobin' && (
                language === 'fa'
                  ? 'نماد اصلی خلط دم (خون) است. کمبود هموگلوبین نشان‌دهنده غلبه سردی و تضعیف قوای مدبره بدن است؛ سیب قرمز پوست‌کنده و عسل را ابن سینا اکسیر خون‌سازی می‌دانست.'
                  : 'The key indicator of the Sanguine (blood) humour. Deficits are corrected with pomegranate & grape nectars.'
              )}
              {activeLab.id === 'cholesterol' && (
                language === 'fa'
                  ? 'افزایش چربی خون ناشی از عدم کمال تحلیل کبد در هضم غذاها است. مالش روغن زیتون روی مفاصل و مصرف جوشانده ریشه شیرین‌بیان درمان مفیدی قلمداد می‌شود.'
                  : 'Represents inefficient liver processing of heavy nutrient humours. Cleansed by drinking thin oxymel (Sekanjabin).'
              )}
              {activeLab.id === 'tsh' && (
                language === 'fa'
                  ? 'تیروئید بر غده حلق اثرگذار است که ابن سینا آن را مقر تنفس برمی‌شمرد. برهم خوردن کار تیروئید بیشتر ناشی از سردی حاد گلو است؛ روغن‌مالی با بابونه بسیار مجرب است.'
                  : 'TSH balances the respiratory canal of throat. Imbalances are cured with localized warm seed oils.'
              )}
              {activeLab.id === 'vitamind' && (
                language === 'fa'
                  ? 'ویتامین دی نمایانگر قوت آفتاب در استخوان‌هاست. در طب قدیم، پاشویه با نمک طبیعی کوهستان، پیاده‌روی صبحگاهی زیر نور خورشید و مصرف عصاره انجیر توصیه می‌شد.'
                  : 'The indicator of cellular solar heat. Best corrected with physical exposure to nature and dry fig extracts.'
              )}
            </p>
          </div>
        </div>

        {/* Counter resets */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={() => setLabStates(defaultLabValues)}
            className="flex items-center gap-1 px-3 py-1.5 border border-stone-200 text-stone-500 rounded-lg text-xs hover:bg-stone-50 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {language === 'fa' ? 'تنظیم مجدد شاخص‌ها' : 'Reset Values'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LabAnalyzer;

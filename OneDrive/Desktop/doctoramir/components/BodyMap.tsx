import React, { useState } from 'react';
import type { Language } from '../types';
import { UI_STRINGS, SYMPTOM_DATA } from '../constants';
import { Brain, Heart, Activity, ShieldAlert, Sparkles, Send } from 'lucide-react';

interface BodyMapProps {
  language: Language;
  onSelectSymptom: (symptomText: string) => void;
}

const BodyMap: React.FC<BodyMapProps> = ({ language, onSelectSymptom }) => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const strings = UI_STRINGS[language];

  const regions = [
    { id: 'head', label: strings.headBody, icon: Brain, color: 'from-teal-500 to-teal-600', hoverBg: 'hover:bg-teal-50' },
    { id: 'chest', label: strings.chestBody, icon: Heart, color: 'from-rose-500 to-rose-600', hoverBg: 'hover:bg-rose-50' },
    { id: 'abdomen', label: strings.abdomenBody, icon: Activity, color: 'from-amber-500 to-amber-600', hoverBg: 'hover:bg-amber-50' },
    { id: 'limbs', label: strings.limbsBody, icon: Sparkles, color: 'from-emerald-500 to-emerald-600', hoverBg: 'hover:bg-emerald-50' },
    { id: 'skin', label: strings.skinBody, icon: ShieldAlert, color: 'from-purple-500 to-purple-600', hoverBg: 'hover:bg-purple-50' },
  ];

  const activeData = selectedRegion ? SYMPTOM_DATA[selectedRegion]?.[language] : null;

  return (
    <div className="bg-[#fcfbf7] border border-stone-200/60 rounded-3xl p-6 shadow-xl max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-stretch">
      {/* Visual Anatomical Region Selector */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-stone-800 border-b border-stone-200 pb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-600"></span>
            {strings.tabBodyMap}
          </h3>
          <p className="text-sm text-stone-500 mt-3 leading-relaxed">
            {strings.clickRegion}
          </p>
        </div>

        {/* Anatomical Schematic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
          {regions.map((reg) => {
            const IconComponent = reg.icon;
            const isSelected = selectedRegion === reg.id;
            return (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`flex items-center gap-4 p-4 rounded-2xl border text-right transition-all duration-300 ${reg.hoverBg} ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/50 shadow-md ring-2 ring-teal-600/20'
                    : 'border-stone-200 bg-white shadow-sm'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reg.color} text-white flex items-center justify-center shadow-sm`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <span className="block font-semibold text-stone-800 text-base">{reg.label}</span>
                  <span className="block text-xs text-stone-400 mt-0.5">
                    {language === 'fa' ? 'سنجش و ریشه‌یابی' : 'Inspect details'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Traditional Anatomy Mascot / Stylized Avatar */}
        <div className="bg-amber-50/40 border border-amber-100/60 rounded-2xl p-4 text-xs font-mono text-amber-950 flex items-center justify-between">
          <span>{language === 'fa' ? '«حکمت ابوعزّ الکثیف تشریح الاعضا»' : '“Anatomical balance keeps systemic equilibrium”'}</span>
          <span className="px-2 py-0.5 bg-amber-250/20 border border-amber-605 text-amber-800 rounded">Canon</span>
        </div>
      </div>

      {/* Symptoms & Traditional Remedies Information Deck */}
      <div className="flex-1 bg-white border border-stone-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        {selectedRegion && activeData ? (
          <div className="flex-col h-full flex justify-between">
            <div>
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <h4 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-teal-50 text-teal-700">🔎</span>
                  {activeData.title}
                </h4>
                <span className="text-xs bg-stone-100 px-3 py-1 rounded-full text-stone-500 font-medium font-mono">
                  {selectedRegion.toUpperCase()}
                </span>
              </div>

              {/* Symptom list map */}
              <div className="space-y-4 mt-5 max-h-[360px] overflow-y-auto pr-1">
                {activeData.symptoms.map((sym: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl bg-stone-50/70 border border-stone-100 hover:bg-stone-50 transition-colors">
                    <h5 className="font-bold text-stone-800 text-sm flex items-center gap-1.5">
                      <span className="text-red-500 text-xs">●</span>
                      {sym.name}
                    </h5>
                    <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                      💡 <strong>{language === 'fa' ? 'ریشه‌شناسی:' : 'Etiology:'}</strong> {sym.desc}
                    </p>
                    <p className="text-xs text-teal-700 mt-2 leading-relaxed bg-teal-50/40 border border-teal-100/40 p-2.5 rounded-lg">
                      🌿 <strong>{language === 'fa' ? 'نسخه سنتی ابن سینا:' : 'Avicenna Recipe:'}</strong> {sym.remedy}
                    </p>

                    <button
                      onClick={() => onSelectSymptom(`${language === 'fa' ? 'من علائم روبرو را دارم:' : 'I have the following symptom:'} ${sym.name}. ${language === 'fa' ? 'ریشه‌ شناسی مزاجی سنتی و راهکار درمانی نوین را برام توضیح بده.' : 'Provide traditional and modern medical suggestions.'}`)}
                      className="mt-3 w-full border border-teal-600/30 text-teal-800 hover:bg-teal-600 hover:text-white transition-all py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {strings.sendSymptomToChat}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-stone-50/30 rounded-xl border border-dashed border-stone-200">
            <span className="text-4xl text-stone-300 filter grayscale">🩺</span>
            <p className="text-stone-400 text-sm mt-3 leading-relaxed max-w-xs">
              {strings.noRegionSelected}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BodyMap;

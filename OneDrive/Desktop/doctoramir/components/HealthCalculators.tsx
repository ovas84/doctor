import React, { useState } from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { Activity, Apple, Award, Droplet, Flame, Trophy } from 'lucide-react';

interface HealthCalculatorsProps {
  language: Language;
}

const HealthCalculators: React.FC<HealthCalculatorsProps> = ({ language }) => {
  const strings = UI_STRINGS[language];

  // BMI States
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(175);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  // Hydro/Water States (Clay Pitcher animation)
  const [waterCups, setWaterCups] = useState<number>(0);
  const targetCups = 8;

  // Compute BMI
  const heightMeters = height / 100;
  const bmi = parseFloat((weight / (heightMeters * heightMeters)).toFixed(1));

  const getBmiCategory = (score: number) => {
    if (score < 18.5) return { label: language === 'fa' ? 'کمبود وزن (سرد و خشک)' : 'Underweight', color: 'text-sky-500 bg-sky-50 border-sky-200' };
    if (score < 25) return { label: language === 'fa' ? 'وزن کاملاً متعادل و ایده‌آل' : 'Normal weight', color: 'text-emerald-500 bg-emerald-50 border-emerald-200' };
    if (score < 30) return { label: language === 'fa' ? 'دارای اضافه وزن جزئی (رطوبتی)' : 'Overweight', color: 'text-amber-500 bg-amber-50 border-amber-200' };
    return { label: language === 'fa' ? 'چاقی حاد (غلبه شدید اخلاط ثانویه)' : 'Obese', color: 'text-red-500 bg-red-50 border-red-200' };
  };

  const bmiCat = getBmiCategory(bmi);

  return (
    <div className="max-w-5xl mx-auto flex flex-col md:grid md:grid-cols-2 gap-8 items-stretch">
      {/* 1. BMI CALCULATOR CARD */}
      <div className="bg-[#fcfbf7] border border-stone-200/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-stone-800 border-b border-stone-200 pb-3 flex items-center gap-2">
            <Apple className="w-5 h-5 text-teal-600" />
            {language === 'fa' ? 'محاسبه‌گر شاخص توده بدنی (BMI)' : 'Body Mass Index (BMI)'}
          </h3>

          <div className="my-5 space-y-4">
            <div className="flex gap-4">
              <button
                onClick={() => setGender('male')}
                className={`flex-1 py-1.5 rounded-xl border text-xs font-semibold ${
                  gender === 'male' ? 'bg-teal-50 border-teal-600 text-teal-800' : 'bg-white border-stone-200 text-stone-500'
                }`}
              >
                {language === 'fa' ? 'آقا 👨' : 'Male'}
              </button>
              <button
                onClick={() => setGender('female')}
                className={`flex-1 py-1.5 rounded-xl border text-xs font-semibold ${
                  gender === 'female' ? 'bg-teal-50 border-teal-600 text-teal-800' : 'bg-white border-stone-200 text-stone-500'
                }`}
              >
                {language === 'fa' ? 'خانم 👩' : 'Female'}
              </button>
            </div>

            {/* Scale weight */}
            <div>
              <div className="flex justify-between text-xs text-stone-500 mb-1.5">
                <span>{language === 'fa' ? 'وزن شما (کیلوگرم)' : 'Weight (kg)'}</span>
                <span className="font-mono font-bold text-stone-700">{weight} kg</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-stone-200 rounded"
              />
            </div>

            {/* Scale height */}
            <div>
              <div className="flex justify-between text-xs text-stone-500 mb-1.5">
                <span>{language === 'fa' ? 'قد شما (سانتی‌متر)' : 'Height (cm)'}</span>
                <span className="font-mono font-bold text-stone-700">{height} cm</span>
              </div>
              <input
                type="range"
                min="120"
                max="225"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-stone-200 rounded"
              />
            </div>
          </div>

          {/* Results Score Box */}
          <div className="mt-8 p-4 rounded-2xl bg-white border border-stone-150/80 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] text-stone-400 uppercase tracking-wider">{language === 'fa' ? 'شاخص فعلی بدنی شما' : 'Your computed BMI'}</span>
              <p className="text-3xl font-extrabold text-stone-800 font-mono mt-1">{bmi}</p>
            </div>
            <div className={`px-4 py-2 rounded-xl text-xs font-bold border ${bmiCat.color}`}>
              {bmiCat.label}
            </div>
          </div>
        </div>

        {/* Nutritional advice */}
        <div className="mt-5 p-3.5 bg-teal-50/30 border border-teal-100/60 rounded-xl text-[11px] leading-relaxed text-teal-800">
          🌱 <strong>{language === 'fa' ? 'رهنمون تغذیه حکیم ابوامیر:' : 'Abu Amir Dietary Guidance:'}</strong>{' '}
          {bmi < 18.5 && (language === 'fa' ? 'نیاز به مصرف حلیم طبیعی، گوشت پخته با گندم، و انجیر مرطوب خشک برای تامین حرارت و رطوبت غریزی دارید.' : 'Suggesting whole wheat broths, dry figs and sweet nuts to raise bodily baseline humours.')}
          {bmi >= 18.5 && bmi < 25 && (language === 'fa' ? 'تبریک! تعادل خلطی برقرار است. پیاده‌روی ملایم و مصرف کافی سبزیجات تازه این تعادل زیستی گرامی را حفظ می‌کند.' : 'Excellent state! Keep daily activities consistent & drink sufficient clean natural spring water.')}
          {bmi >= 25 && bmi < 30 && (language === 'fa' ? 'کمی غلبه رطوبت بلغمی رخ داده. توصیه می‌شود مصرف برنج سفید را کاهش داده، همراه غذا سماق سرخ بپاشید و سالاد را قبل غذا میل کنید.' : 'Slight phlegmatic moisture. Take warm digestion spices like sumac, black cumin or fennel tea.')}
          {bmi >= 30 && (language === 'fa' ? 'غلظت اخلاط بلغمی بالا است. مصرف لبنیات پاستوریزه بدون خرما، شیرینی‌ها و کربوهیدرات ساده را به طور کامل متوقف کنید.' : 'High accumulation of stagnant cold humours. Minimize dairy products, gluten and sweet carbohydrates completely.')}
        </div>
      </div>

      {/* 2. PERSAIN TURQUOISE CLAY PITCHER - HYDRATION TRACKER */}
      <div className="bg-[#fcfbf7] border border-stone-200/60 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-stone-800 border-b border-stone-200 pb-3 flex items-center gap-2">
            <Droplet className="w-5 h-5 text-sky-500 animate-pulse" />
            {language === 'fa' ? 'هیدرو هاب (کوزه آبی فیروزه‌ای ملاطفت)' : 'Sinaite Clay Pitcher (Hydration Tracker)'}
          </h3>
          <p className="text-xs text-stone-400 mt-2">
            {language === 'fa' ? 'آب گوارا، جلا دهنده کبد و صفراوی است. روزانه ۸ بار کوزه خود را پر کنید:' : 'Drinking clean water keeps toxic humers washed. Tap to record consumed cups:'}
          </p>

          {/* Clay Pitcher Aesthetic Graphic */}
          <div className="flex flex-col items-center justify-center my-8">
            <div className="relative w-28 h-36 border-4 border-teal-600 bg-sky-50 rounded-b-full rounded-t-3xl overflow-hidden flex flex-col justify-end shadow-inner">
              {/* Dynamic filling water visual */}
              <div
                className="bg-gradient-to-t from-sky-450 to-teal-400 rounded-b-full w-full transition-all duration-500 relative"
                style={{ height: `${Math.min((waterCups / targetCups) * 100, 100)}%`, backgroundColor: '#38bdf8' }}
              >
                {/* Wave effect overlay animation */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/30 animate-pulse" />
              </div>

              {/* Clay pitcher neck design handle ornament */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-4 border-2 border-teal-600 rounded-lg" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-4 bg-teal-600" />

              {/* Percentage layout on glass */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-mono text-xs font-bold text-teal-900 bg-white/70 px-2 py-0.5 rounded-full border border-teal-200/55 shadow-sm">
                  {Math.round((waterCups / targetCups) * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setWaterCups(prev => Math.min(prev + 1, 15))}
                className="px-4 py-2 rounded-xl bg-[#0077b6] text-white font-bold text-xs hover:bg-[#0096c7] transition-all shadow-md flex items-center gap-1"
              >
                <span>➕</span>
                {language === 'fa' ? 'یک فنجان نوشیدم' : 'Drink 1 Cup'}
              </button>
              <button
                onClick={() => setWaterCups(0)}
                className="px-3 py-2 rounded-xl border border-stone-200 text-stone-500 font-medium text-xs hover:bg-stone-50 transition-all"
              >
                {language === 'fa' ? 'خالی کردن' : 'Reset'}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic status badges for hydration */}
        <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center gap-3 text-xs text-blue-900">
          <Droplet className="w-5 h-5 text-blue-500 flex-shrink-0 animate-bounce" />
          <div>
            <p className="font-bold">{waterCups >= targetCups ? (language === 'fa' ? '🏆 معجزه رطوبت تندرستی!' : '🏆 Hydration target met!') : (language === 'fa' ? '💧 کبد در پی طلب رطوبت...' : '💧 Hydration in progress...')}</p>
            <p className="text-[10px] text-blue-800 mt-0.5">
              {language === 'fa'
                ? `مقدار مصرف شده: ${waterCups} از ${targetCups} لیوان آب مورد نیاز روزانه.`
                : `Consumed: ${waterCups} out of ${targetCups} recommended daily glasses.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthCalculators;

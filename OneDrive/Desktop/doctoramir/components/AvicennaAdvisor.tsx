import React, { useState } from 'react';
import type { Language, TemperamentType } from '../types';
import { UI_STRINGS, TEMPERAMENT_QUIZ_QUESTIONS, HERBAL_DATABASE } from '../constants';
import { 
  Search, Send, Brain, Compass, Sparkles, Activity, Heart,
  Shield, Stethoscope, UserCheck, Award, FileText, CheckCircle, Info, RefreshCw
} from 'lucide-react';

interface AvicennaAdvisorProps {
  language: Language;
  onConsultAboutTemperament: (consultPrompt: string) => void;
}

const AvicennaAdvisor: React.FC<AvicennaAdvisorProps> = ({ language, onConsultAboutTemperament }) => {
  const strings = UI_STRINGS[language];

  // Quiz states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [computedTemperament, setComputedTemperament] = useState<TemperamentType>('unknown');

  // Drug Database states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDrugClass, setActiveDrugClass] = useState<'all' | 'hypoglycemic' | 'lipid' | 'cardiac' | 'gastric' | 'neuro' | 'onco'>('all');

  const quizQuestions = TEMPERAMENT_QUIZ_QUESTIONS;

  const handleAnswerSelect = (optionValue: string) => {
    const updatedAnswers = { ...answers, [quizQuestions[currentQuestionIndex].id]: optionValue };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate resulting clinic with majority voting algorithm
      const counts: Record<string, number> = { 'دم': 0, 'صفرا': 0, 'بلغم': 0, 'سودا': 0 };
      Object.values(updatedAnswers).forEach(val => {
        if (counts[val] !== undefined) counts[val]++;
      });

      let maxGroup: TemperamentType = 'دم';
      let maxVal = -1;
      Object.entries(counts).forEach(([k, v]) => {
        if (v > maxVal) {
          maxVal = v;
          maxGroup = k as TemperamentType;
        }
      });

      setComputedTemperament(maxGroup);
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setQuizFinished(false);
    setComputedTemperament('unknown');
  };

  // Modern High-Fidelity Specialists Database
  const getSpecialistDetails = (routedKey: TemperamentType) => {
    switch (routedKey) {
      case 'دم': // Cardiology Clinic
        return {
          id: "cardiologist",
          doctorNameFa: "پروفسور سامان سرنا",
          doctorNameEn: "Prof. Saman Sorna, MD, FACC",
          specialtyFa: "فوق‌تخصص قلب، عروق و نارسایی‌های کرونری",
          specialtyEn: "Director of Interventional Cardiology & Cardiovascular Medicine",
          avatar: "🫀",
          taglineFa: "رئیس دپارتمان قلب و عروق پزشک آمیری",
          taglineEn: "FACC Associate, Stanford Clinical Lead Affiliate",
          color: "text-sky-700 bg-sky-50/60 border-sky-200",
          guideFa: "شیوه‌نامه‌های انجمن قلب آمریکا (AHA) و جامعه قلب اروپا (ESC) را در درمان ایسکمی، آریتمی و فشار خون شریانی به کار می‌برد.",
          guideEn: "Utilizes advanced AHA (American Heart Association) and ESC (European Society of Cardiology) protocols. Specialized in secondary infarction preventions.",
          focusFa: "کنترل فشار خون شریانی بالا هجومی، آنژین صدری، فیبریلاسیون دهلیزی و مدیریت هومودینامیک بطنی.",
          focusEn: "Hypertensive urgency regulation, anginal syndrome, ventricular mechanics, and microvascular coronary therapeutics.",
          promptTemplate: "پروفسور سامان سرنای گرامی، من اخیراً علائمی نظیر سنگینی مستمر قفسه سینه همراه با تپش قلب ناگهانی را تجربه کرده‌ام. لطفا طبق مدرن‌ترین یافته‌های انجمن قلب آمریکا AHA فارماکوتراپی و اصلاح بیولوژیک رژیم غذایی را بر روی پرونده من اعمال بنمایید."
        };
      case 'صفرا': // Endocrinology, Diabetes & Metabolism
        return {
          id: "endocrinologist",
          doctorNameFa: "دکتر مریم صدر",
          doctorNameEn: "Dr. Maryam Sadr, MD, FACE",
          specialtyFa: "فوق‌تخصص غدد درون‌ریز، متابولیسم و دیابت نوین",
          specialtyEn: "Department Lead of Clinical Endocrinology & Metabolic Disorders",
          avatar: "🧬",
          taglineFa: "عضو رسمی انجمن دیابت آمریکا (ADA)",
          taglineEn: "FACE Scholar, ADA (American Diabetes Association) Expert Board",
          color: "text-cyan-700 bg-cyan-50/60 border-cyan-200",
          guideFa: "تطبیق فاکتورهای انسولین در دیابت نوع ۲ و اختلال غده تیروئید طبق آخرین راهنماهای بالینی انجمن دیابت آمریکا (ADA).",
          guideEn: "Adheres strictly to ADA (American Diabetes Association) and AACE guidelines. Focuses on receptor titration, GLP-1 agonists, and metabolic restoration.",
          focusFa: "دیابت مداوم نوع ۱ و ۲، کم‌کاری تیروئید هاشیموتو و پرکاری گریز، اختلال کورتیزول و سندرم تخمدان پلی‌کیستیک (PCOS).",
          focusEn: "Insulin resistance syndrome, HbA1c normalization target, primary thyroiditis (TSH disorders) and adrenal cortisol balances.",
          promptTemplate: "سرکار خانم دکتر مریم صدر گرامی، به عنوان فوق‌تخصص غدد، من مکرراً علائمی شامل عطش بسیار شدید، کاهش تمرکز و تیروئید متغیر دارم. لطفا آزمایشات بیوشیمی من را بر اساس استانداردهای روز جهانی دیابت ADA تفسیر و رژیم فارماکولوژیک متناسب را ارزیابی فرمایید."
        };
      case 'بلغم': // Gastroenterology & Hepatology
        return {
          id: "gastroenterologist",
          doctorNameFa: "دکتر کیوان افشار",
          doctorNameEn: "Dr. Keyvan Afshar, MD, FACG",
          specialtyFa: "فوق‌تخصص بیماری‌های گوارش، کبد چرب و کلونوسکوپی",
          specialtyEn: "Lead Consultant of Hepato-Biliary & Gastroenterology Division",
          avatar: "🧪",
          taglineFa: "سرپرست دپارتمان کبد و گوارش پزشک آمیری",
          taglineEn: "AASLD Research Fellow, Mayo Clinic Alumnus",
          color: "text-blue-700 bg-blue-50/60 border-blue-200",
          guideFa: "بررسی الگوهای پاتولوژیک کبد چرب، ریفلاکس اسید مری (GERD) بر اساس راهبردهای کالج گوارش آمریکا (ACG) و AASLD.",
          guideEn: "Applies American Association for the Study of Liver Diseases (AASLD) biomarkers. Specializes in non-alcoholic fatty liver disease (NAFLD) reversal.",
          focusFa: "کبد چرب پیشرفته گریدهای ۲ و ۳، ریفلاکس شدید و پایدار اسید معده، سندرم روده‌ تحریک‌پذیر (IBS) و عفونت هلیکوباکتر.",
          focusEn: "Advanced NAFLD/NASH regression, severe ulcerative GERD, bowel motility, and H. pylori eradication therapy.",
          promptTemplate: "جناب دکتر کیوان افشار گرامی، از دپارتمان کبد و گوارش، من دچار کبد چرب گرید ۲ و سوزش مکرر معده به همراه درد شکم پس از خوردن چربی هستم. تقاضا دارم طبق جدیدترین یافته‌های انجمن کبد آمریکا AASLD راهکارهای دارویی مدرن و درمان‌های رژیمی را نسخه بفرمایید."
        };
      case 'سودا': // Neurology & Cognitive Sciences
        return {
          id: "neurologist",
          doctorNameFa: "دکتر پریسا علوی",
          doctorNameEn: "Dr. Parisa Alavi, MD, PhD",
          specialtyFa: "فوق‌تخصص مغز، اعصاب و علوم شناختی",
          specialtyEn: "Associate Professor of Clinical Neurology & Cognitive Sciences",
          avatar: "🧠",
          taglineFa: "فوق دکتری سیستم عصبی و خواب از دانشگاه استنفورد",
          taglineEn: "AAN Active Member, World Stroke Organization Associate",
          color: "text-indigo-700 bg-indigo-50/60 border-indigo-200",
          guideFa: "تشخیص افتراقی انواع سردردها، نوروپاتی‌های پیرامونی بر اساس پروتکل‌های آکادمی نورولوژی آمریکا (AAN).",
          guideEn: "Pioneering therapies in adherence to American Academy of Neurology (AAN). Specialized in central neuropathies and migraine prophylaxis.",
          focusFa: "میگرن‌های هجومی با اورا، بی‌خوابی مفرط، بی‌حسی اندام‌ها، نوروپاتی دیابتی، و پارکینسون.",
          focusEn: "Refractory headache prophylaxis, sensory neuropathies, cellular neuroprotection, and restorative REM sleep patterns.",
          promptTemplate: "سرکار خانم دکتر پریسا علوی گرامی، به عنوان فوق‌تخصص مغز و اعصاب، من از مواجهه نزدیک با سردردهای وحشتناک ضربان‌دار هجومی ناتوان شده‌ام که به همراه آن لرزش و بی‌حسی انگشتان دست دارم. خواهشمندم طبق آخرین متدهای نورولوژی آکادمی مغز و اعصاب آمریکا AAN من را واکاوی و دارودرمانی کنید."
        };
      default: // Oncology & Hematology (replaces unknown/general)
        return {
          id: "oncologist",
          doctorNameFa: "دکتر آرش رادمنش",
          doctorNameEn: "Dr. Arash Radmanesh, MD",
          specialtyFa: "فوق‌تخصص هماتولوژی بالینی و انکولوژی سرطان",
          specialtyEn: "Attending Professor of Medical Oncology & Blood Malignancies",
          avatar: "🩸",
          taglineFa: "برنده نشان پژوهش نوین ایمونوتراپی سرطان",
          taglineEn: "ASCO Member, European Society for Medical Oncology ESMO Associate",
          color: "text-purple-700 bg-purple-50/60 border-purple-200",
          guideFa: "تدوین الگوهای تخصصی ایمونوتراپی تومور مارکرها و پایش سلول‌های خونی بر اساس استانداردهای شبکه جامع ملی سرطان آمریکا (NCCN).",
          guideEn: "Operates advanced molecular targeted immunotherapy in compliance with National Comprehensive Cancer Network (NCCN) clinical standards.",
          focusFa: "پایش تومورمارکرها، آنمی‌های مقاوم خونی، ایمونوتراپی هدفمند، شیمی‌درمانی تخصصی و پایش فاکتورهای کبدی و کلیوی.",
          focusEn: "Biomarker target immunotherapy, blood dyscrasias, cytogenetic profiling, and high-fidelity toxicological chemotherapy protections.",
          promptTemplate: "جناب دکتر آرش رادمنش عالی‌قدر، از دپارتمان انکولوژی و خون، من برگه آزمایش خونی دارم که نشان‌دهنده افت یا افزایش برخی فاکتورهای گلبول‌ها و تومورمارکرهاست. تمنی دارم طبق عالی‌ترین رفرنس‌های سازمان انکولوژی بالینی آمریکا ASCO من را هدایت و نسخه نویسی نمایید."
        };
    }
  };

  const doctorRef = getSpecialistDetails(computedTemperament);

  const handleApplyReferral = (manualDocSelected?: any) => {
    const selectedDoc = manualDocSelected || doctorRef;
    if (!selectedDoc) return;
    onConsultAboutTemperament(selectedDoc.promptTemplate);
  };

  // Filter Modern Drugs in digital pharmacy database
  const filteredDrugs = HERBAL_DATABASE.filter(drug => {
    const matchesSearch = drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drug.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drug.benefits.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = activeDrugClass === 'all' ||
                         (activeDrugClass === 'hypoglycemic' && drug.nature === 'active_hypoglycemic') ||
                         (activeDrugClass === 'lipid' && drug.nature === 'lipid_lowering') ||
                         (activeDrugClass === 'cardiac' && drug.nature === 'cardiac_antihypertensive') ||
                         (activeDrugClass === 'gastric' && drug.nature === 'gastric_acid_reducer') ||
                         (activeDrugClass === 'neuro' && drug.nature === 'neurological_antimigraine') ||
                         (activeDrugClass === 'onco' && drug.nature === 'oncological_immunotherapy');
                         
    return matchesSearch && matchesClass;
  });

  // Manual list of doctors for the hospital directory
  const allSpecialists = [
    getSpecialistDetails('دم'),
    getSpecialistDetails('صفرا'),
    getSpecialistDetails('بلغم'),
    getSpecialistDetails('سودا'),
    getSpecialistDetails('unknown')
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-1">
      {/* Upper hospital title */}
      <div className="text-center md:text-right space-y-2 max-w-4xl mx-auto md:mr-0">
        <h3 className="text-2xl font-extrabold text-[#112a3d] tracking-tight flex items-center gap-2 justify-center md:justify-start">
          <Stethoscope className="w-7 h-7 text-[#0288D1]" />
          {language === 'fa' ? 'دپارتمان‌های فوق‌تخصصی و داروخانه هوشمند پزشک آمیری' : 'Amir Medical AI Specialists & Smart Pharmacy'}
        </h3>
        <p className="text-xs text-[#546e7a] leading-relaxed">
          {language === 'fa' 
            ? 'بخش تریاژ بالینی ارجاع‌پذیری پزشک هوشمند تندرستی آمیری، متعهد به پایش داروها طبق آخرین فارماکوپه رسمی FDA و راهنماهای معتبر بین‌المللی.'
            : 'Evidence-based clinical triage directory incorporating major medical guilds (AHA, ADA, NCCN) and active drug registry indices.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Triage System & Doctor Directory (7 Cols) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* A. Dynamic Triage Quiz / Referral Display */}
          <div className="bg-white border border-sky-100/90 rounded-3xl p-6 shadow-sm relative overflow-hidden transition-all">
            
            {!quizFinished ? (
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-sky-50 pb-3">
                  <h4 className="text-sm font-extrabold text-[#1a1a1a] flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#0288D1] animate-spin animate-duration-[12s]" />
                    {language === 'fa' ? 'سنجش و تریاژ بالینی ارجاع پزشک تخصصی' : 'Smart Clinical Triage Referral System'}
                  </h4>
                  <span className="text-[10px] text-[#0288D1] bg-sky-50 px-3 py-1 rounded-full font-mono font-bold border border-sky-100">
                    {language === 'fa' ? 'پرسش' : 'Step'} {currentQuestionIndex + 1} / {quizQuestions.length}
                  </span>
                </div>

                <div className="p-4 bg-[#f0f8ff] rounded-2xl border border-sky-100">
                  <h5 className="font-extrabold text-[#112a3d] text-xs leading-relaxed md:text-sm">
                    {language === 'fa' ? quizQuestions[currentQuestionIndex].questionFa : quizQuestions[currentQuestionIndex].questionEn}
                  </h5>
                </div>

                <div className="space-y-2.5">
                  {quizQuestions[currentQuestionIndex].options.map((opt, id) => (
                    <button
                      key={id}
                      onClick={() => handleAnswerSelect(opt.value)}
                      className="w-full text-right md:text-right p-4 border border-[#e0e0e0] rounded-2xl text-[11px] font-bold text-stone-700 bg-white hover:border-[#0288D1] hover:bg-sky-50/20 hover:text-[#0288D1] transition-all focus:ring-1 focus:ring-[#4FC3F7] cursor-pointer shadow-sm relative pr-10"
                    >
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-stone-200 flex items-center justify-center text-[10px] text-stone-400 group-hover:border-[#0288D1] font-mono">
                        {id + 1}
                      </span>
                      <span className="pr-1">{language === 'fa' ? opt.textFa : opt.textEn}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              doctorRef && (
                <div className="space-y-5">
                  <div className="flex justify-between items-center border-b border-sky-50 pb-3">
                    <h4 className="text-sm font-extrabold text-stone-800 flex items-center gap-1.5">
                      <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                      {language === 'fa' ? 'برگه ارجاع الکترونیکی بورد تخصصی پزشک آمیری' : 'Amir Medical Specialist Referral Ticket'}
                    </h4>
                    <button
                      onClick={resetQuiz}
                      className="text-[11px] font-extrabold text-[#0288D1] bg-[#e3f2fd] border border-sky-200 px-3 py-1 rounded-xl hover:bg-sky-100 transition-all cursor-pointer flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      {language === 'fa' ? 'تریاژ مجدد' : 'Reset Triage'}
                    </button>
                  </div>

                  {/* High Fidelity Doctor Referral Card */}
                  <div className={`p-5 rounded-2xl border ${doctorRef.color} flex flex-col sm:flex-row gap-5 items-stretch relative overflow-hidden backdrop-blur`}>
                    
                    {/* Glowing background icon hint */}
                    <span className="absolute -bottom-10 -right-10 text-9xl font-extrabold opacity-10 leading-none select-none">
                      {doctorRef.avatar}
                    </span>

                    <div className="sm:w-20 sm:h-20 w-16 h-16 rounded-2xl bg-white border border-sky-100 shadow-md flex items-center justify-center text-4xl sm:text-5xl flex-shrink-0">
                      {doctorRef.avatar}
                    </div>

                    <div className="space-y-1.5 flex-1 relative z-10 text-right md:text-right">
                      <span className="inline-block px-2.5 py-0.5 bg-[#0288D1] text-white font-bold text-[8px] uppercase tracking-wider rounded-md">
                        {language === 'fa' ? 'بخش تایید شده ارجاع سیستم' : 'APPROVED SYSTEM ROUTING'}
                      </span>
                      <h5 className="font-extrabold text-sm text-stone-900">
                        {language === 'fa' ? doctorRef.doctorNameFa : doctorRef.doctorNameEn}
                      </h5>
                      <p className="text-xs font-semibold text-stone-600 leading-tight">
                        🩺 {language === 'fa' ? doctorRef.specialtyFa : doctorRef.specialtyEn}
                      </p>
                      <p className="text-[10px] text-[#0288D1] font-mono tracking-tight font-extrabold uppercase mt-1">
                        🎖️ {language === 'fa' ? doctorRef.taglineFa : doctorRef.taglineEn}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-sky-50/20 rounded-2xl border border-sky-100 space-y-3.5 text-right md:text-right">
                    <div>
                      <h6 className="text-[10px] text-[#0288D1] uppercase tracking-wider font-extrabold mb-1">
                        🔬 {language === 'fa' ? 'شیوه‌نامه درمانی دپارتمان (Standard Protocol):' : 'Evidence-Based Clinical Guidelines:'}
                      </h6>
                      <p className="text-xs text-stone-700 leading-relaxed font-semibold">
                        {language === 'fa' ? doctorRef.guideFa : doctorRef.guideEn}
                      </p>
                    </div>
                    
                    <div>
                      <h6 className="text-[10px] text-amber-700 uppercase tracking-wider font-extrabold mb-1">
                        🎯 {language === 'fa' ? 'تمرکز بالینی کلینیک (Clinical Specialty):' : 'Clinical Specialization:'}
                      </h6>
                      <p className="text-xs text-[#112a3d] leading-relaxed bg-white p-2.5 rounded-xl border border-sky-100 shadow-sm font-semibold">
                        {language === 'fa' ? doctorRef.focusFa : doctorRef.focusEn}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleApplyReferral()}
                    className="w-full bg-[#0288D1] text-white hover:bg-[#0277bd] active:scale-[0.98] transition-all py-3.5 px-4 rounded-xl text-xs font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-sky-300/20"
                  >
                    <Send className="w-4 h-4" />
                    {language === 'fa' ? `انتقال پرونده و ارجاع تخصصی به ${doctorRef.doctorNameFa}` : `Send Intake file to ${doctorRef.doctorNameEn}`}
                  </button>
                </div>
              )
            )}
          </div>

          {/* B. Full Academic Directory of In-House Specialists */}
          <div className="bg-white border border-sky-50 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-xs font-extrabold text-stone-500 uppercase tracking-widest flex items-center gap-1.5 justify-start">
              <UserCheck className="w-5 h-5 text-[#0288D1]" />
              {language === 'fa' ? 'اعضای بورد تخصصی پزشکان تندرستی پزشک آمیری' : 'Elite Specialists Board & Clinicians Council'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {allSpecialists.map((doc, idx) => (
                <div 
                  key={doc.id || idx} 
                  className="p-4 bg-sky-50/10 border border-sky-50 rounded-2xl flex flex-col justify-between hover:bg-sky-50/20 hover:border-sky-200 hover:shadow-md transition-all gap-4 text-right"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center text-2xl shadow-inner">
                        {doc.avatar}
                      </div>
                      <div>
                        <h5 className="font-extrabold text-xs text-stone-800">
                          {language === 'fa' ? doc.doctorNameFa : doc.doctorNameEn}
                        </h5>
                        <p className="text-[9px] text-[#0288D1] font-bold uppercase tracking-wider font-mono">
                          {language === 'fa' ? 'کادر درمان فوق‌تخصص آمیری' : 'AMIR BOARD SPECIALIST'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1 text-right">
                      <p className="text-[11px] font-extrabold text-[#0288D1] leading-snug">
                        {language === 'fa' ? doc.specialtyFa : doc.specialtyEn}
                      </p>
                      <p className="text-[10px] text-[#546e7a] leading-normal font-medium">
                        📚 {language === 'fa' ? doc.guideFa.slice(0, 80) + "..." : doc.guideEn.slice(0, 95) + "..."}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleApplyReferral(doc)}
                    className="w-full py-2 px-3 border border-sky-100 rounded-xl text-[10px] font-extrabold text-[#0288D1] bg-white hover:bg-[#0288D1] hover:text-white hover:border-transparent transition-all cursor-pointer shadow-sm"
                  >
                    {language === 'fa' ? 'انتخاب و مشاوره اختصاصی دپارتمان' : 'Direct consultation'}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Modern Pharmacy Database Module (5 Cols) */}
        <div className="md:col-span-5 bg-white border border-sky-100 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="border-b border-sky-50 pb-3 text-right">
            <h4 className="text-sm font-extrabold text-[#112a3d] flex items-center gap-1.5 justify-start">
              <Brain className="w-5 h-5 text-[#0288D1] animate-heartbeat" />
              {language === 'fa' ? 'فارماکوپه دیجیتال داروخانه هوشمند آمیری' : 'Amir Smart Pharmacy & Formulary'}
            </h4>
            <p className="text-[10px] text-[#546e7a] mt-1.5 leading-relaxed">
              {language === 'fa' 
                ? 'جستجوی مکانیسم ملکولی دانه به دانه داروها، دوزهای مجاز و تداخلات تایید شده دارویی بر اساس گایدلاین رسمی FDA:' 
                : 'Lookup biochemical pathways, standard dosages, warning notes, and drug half-life parameters approved by FDA:'}
            </p>
          </div>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'fa' ? 'برند، فرمولاسیون یا اندیکاسیون دارو...' : 'Search active drug, brand, or pathway...'}
              className="w-full border border-sky-100 bg-[#f7fbfe] rounded-xl py-2 pl-3 pr-10 text-xs focus:ring-1 focus:ring-[#0288D1] text-stone-800 outline-none font-bold text-right"
              style={{ direction: language === 'fa' ? 'rtl' : 'ltr' }}
            />
            <Search className="w-4 h-4 text-stone-400 absolute right-3 top-2.5" />
          </div>

          {/* Drug Class Filters in Pharmacy */}
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'all', labelFa: 'همه', labelEn: 'All' },
              { id: 'hypoglycemic', labelFa: 'کاهش قند', labelEn: 'Diabetes' },
              { id: 'lipid', labelFa: 'کنترل چربی', labelEn: 'Lipid' },
              { id: 'cardiac', labelFa: 'قلب و فشار', labelEn: 'Cardiac' },
              { id: 'gastric', labelFa: 'معده و گوارش', labelEn: 'GI' },
              { id: 'neuro', labelFa: 'مغز و اعصاب', labelEn: 'Neuro' },
              { id: 'onco', labelFa: 'انکولوژی', labelEn: 'Onco' }
            ].map((genre) => (
              <button
                key={genre.id}
                onClick={() => setActiveDrugClass(genre.id as any)}
                className={`px-2 py-1 rounded-lg text-[9px] font-extrabold transition-all cursor-pointer ${
                  activeDrugClass === genre.id 
                    ? 'bg-[#0288D1] text-white shadow-sm' 
                    : 'bg-[#fafcfd] text-stone-500 border border-sky-50 hover:bg-sky-50 hover:text-[#0288D1]'
                }`}
              >
                {language === 'fa' ? genre.labelFa : genre.labelEn}
              </button>
            ))}
          </div>

          {/* Dynamic Drug Lists container scrolling */}
          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
            {filteredDrugs.length > 0 ? (
              filteredDrugs.map((drug) => (
                <div key={drug.id} className="p-4 bg-[#f8fbfe] border border-sky-100/50 rounded-2xl hover:bg-sky-50/10 hover:border-sky-300 hover:shadow-sm transition-all text-right space-y-2.5">
                  <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-sky-50 shadow-inner">
                    <div className="text-right">
                      <h5 className="font-extrabold text-stone-800 text-xs">{drug.name}</h5>
                      <span className="text-[9px] text-stone-400 font-mono uppercase tracking-widest font-extrabold">
                        {drug.scientificName}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-800 flex items-center justify-center text-sm font-bold border border-sky-100">
                      💊
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-600 leading-relaxed font-semibold">
                    💡 <strong className="text-stone-800">{language === 'fa' ? 'اندیکاسیون بالینی:' : 'Clinical Indications:'}</strong> {language === 'fa' ? drug.benefits : drug.benefitsEn}
                  </p>

                  <div className="text-[11px] text-sky-900 leading-relaxed bg-[#e3f2fd]/35 p-3 rounded-xl border border-sky-100 space-y-1 font-semibold">
                    <span className="font-extrabold flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-[#0288D1]" />
                      {language === 'fa' ? 'دستورالعمل دوزها و هشدارهای مهم:' : 'FDA Standard Dosing Parameters:'}
                    </span>
                    <p className="text-[#546e7a] text-[10px] pr-4 font-semibold">
                      {language === 'fa' ? drug.usage : drug.usageEn}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-sky-100 rounded-2xl">
                <p className="text-xs text-stone-400 font-bold">
                  {language === 'fa' ? 'هیچ دارویی در گروه‌بندی یافت نشد.' : 'No matched pharmaceuticals in pharmacology database.'}
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AvicennaAdvisor;

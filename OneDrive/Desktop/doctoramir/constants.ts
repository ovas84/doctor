import type { Language } from './types';

export const AVICENNA_QUOTES = [
  {
    fa: "«پزشکی هنر حفظ تندرستی در زمان سلامت و بازگرداندن آن در زمان بیماری بر اساس شواهد متقن علمی است.» - پزشک فوق‌تخصصی هوشمند پزشک آمیری",
    en: "“Medicine is the art of preserving health and restoring it when broken, built upon rigorous scientific truths.” - Amir Medical AI Guidance"
  },
  {
    fa: "«اطمینان و تسکین روانی بیمار، نیمی از فرآیند درمان بالینی است؛ و هوش مصنوعی در کنار پزشک متعهد، نویدبخش این کیفیت است.» - منشور کیفیت پزشک آمیری",
    en: "“Reassurance and cognitive peace is half of clinical recovery; and advanced supportive counseling is the engine.” - Amir Medical Quality Charter"
  },
  {
    fa: "«فرای هر نسخه، درک پاتولوژی سلولی و انتخاب بهترین فارماکوتراپی، مسئولیت نهایی پزشکان ماست.» - اصول طبابت بورد آمیری",
    en: "“Beyond every prescription, understanding cellular pathology and selecting optimal pharmacotherapy is the supreme duty of our clinical board.” - Modern Medical Standards"
  },
  {
    fa: "«پیشگیری بالینی، اصلاح لایف‌استایل و بررسی‌های دوره‌ای فاکتورهای خونی، ارکان تندرستی هموطن هستند.» - آکادمی ملی پزشک آمیری",
    en: "“Clinical prevention, lifestyle modification, and regular biomarker monitoring are the twin pillars of healthy longevity.” - National Academy of Amir Medical Board"
  }
];

// Modern Pharmaceutical Formulary representing Amir Medical Smart Pharmacy
export const HERBAL_DATABASE = [
  {
    id: "metformin",
    name: "متفورمین (Glucophage)",
    scientificName: "Biguanide Antidiabetic Class",
    nature: "active_hypoglycemic",
    benefits: "کاهش مقاومت به انسولین، مهار گلوکونئوژنز کبدی، پایش سطح هموگلوبین HbA1c و پیشگیری از عوارض میکروواسکولار دیابت نوع ۲ طبق گایدلاین ADA.",
    benefitsEn: "Reduces insulin resistance, suppresses hepatic gluconeogenesis, maintains HbA1c, and prevents microvascular diabetes outcomes according to ADA guidelines.",
    usage: "۵۰۰ الی ۱۰۰۰ میلی‌گرم همراه با صبحانه یا شام. پایش دوره‌ای عملکرد کلیوی (eGFR) توصیه می‌گردد.",
    usageEn: "500 to 1000 mg oral dose with breakfast/dinner. Monitor renal indices (eGFR) periodically."
  },
  {
    id: "atorvastatin",
    name: "آتورواستاتین (Lipitor)",
    scientificName: "HMG-CoA Reductase Inhibitor",
    nature: "lipid_lowering",
    benefits: "کاهش شدید کلسترول LDL، پایداری پلاک‌های آترواسکلروتیک عروق کرونر، پیشگیری ثانویه از سکته‌های قلبی و مغزی بر اساس پروتکل ACC/AHA.",
    benefitsEn: "Highly reduces LDL-C, stabilizes coronary arterial atherosclerotic plaques, and provides secondary prevention of stroke/myocardial infarction per ACC/AHA protocols.",
    usage: "۱۰ الی ۴۰ میلی‌گرم شب‌ها قبل از خواب. پایش سالانه آنزیم‌های جگر (ALT, AST) الزامی است.",
    usageEn: "10 to 40 mg oral dose at night. Annual screening of hepatic enzymes (ALT, AST) is recommended."
  },
  {
    id: "metoprolol",
    name: "متوپرولول (Succinate / Tartrate)",
    scientificName: "Selective Beta-1 Adrenergic Blocker",
    nature: "cardiac_antihypertensive",
    benefits: "کنترل ضربان قلب، کاهش بار کاری میوکارد، مهار عوارض ایسکمیک قلبی و کنترل فشار خون شریانی بالا طبق استانداردهای انجمن قلب اروپا ESC.",
    benefitsEn: "Controls ventricular rate, reduces myocardial workload, prevents ischemic events, and regulates arterial hypertension per ESC guidelines.",
    usage: "۲۵ الی ۱۰۰ میلی‌گرم روزانه به صورت منقسم. از قطع ناگهانی دارو خودداری شود (خطر تاکی‌کاردی بازگشتی).",
    usageEn: "25 to 100 mg orally daily. Do not discontinue suddenly due to rebound tachycardia hazards."
  },
  {
    id: "omeprazole",
    name: "امپرازول (Prilosec)",
    scientificName: "Proton Pump Inhibitor (PPI)",
    nature: "gastric_acid_reducer",
    benefits: "درمان قطعی رفلاکس اسید معده به مری (GERD)، التیام زخم‌های دوازدهه و معده، پشتیبانی در برابر آسپرین و ملوکسیکام طبق گایدلاین ACG.",
    benefitsEn: "Treats gastroesophageal reflux disease (GERD), heals peptic ulcer diseases, and offers mucosal protection during NSAID therapy per ACG guidelines.",
    usage: "۲۰ الی ۴۰ میلی‌گرم ناشتا، نیم ساعت قبل از اولین وعده غذایی روزانه تمیز.",
    usageEn: "20 to 40 mg orally daily on an empty stomach, 30 minutes before breakfast."
  },
  {
    id: "sumatriptan",
    name: "سوماتریپتان (Imitrex)",
    scientificName: "Selective Serotonin (5-HT1B/1D) Agonist",
    nature: "neurological_antimigraine",
    benefits: "تسکین حاد حملات میگرنی شدید سردردهای ضربان‌دار شقیقه از طریق انقباض عروقی مغز، کاهش التهاب عصبی بر اساس استانداردهای AAN.",
    benefitsEn: "Acute relief of severe migraine attacks & throbbing hemicrania by cerebral vasoconstriction and neural inflammation reduction per AAN standards.",
    usage: "۵۰ الی ۱۰۰ میلی‌گرم در شروع علائم میگرن. مصرف بیش از ۲ بار در هفته مجاز نیست (سردرد بازگشتی دارو).",
    usageEn: "50 to 100 mg orally at migraine onset. Limit usage to max 2 times/week to avoid medication-overuse headaches."
  },
  {
    id: "pembrolizumab",
    name: "پمبرولیزوماب (Keytruda)",
    scientificName: "PD-1 Inhibitor Monoclonal Antibody",
    nature: "oncological_immunotherapy",
    benefits: "ایمونوتراپی و مبارزه با سلول‌های بدخیم سرطان ریه، ملانوما و متاستازهای مغزی طبق مدرن‌ترین گایدلاین‌های NCCN و انستیتو ملی سرطان.",
    benefitsEn: "Advanced immunotherapy targeted at lung malignancies, advanced melanoma, and metastatic tumors per NCCN and National Cancer Institute guidelines.",
    usage: "فقط در بخش شیمی‌درمانی تخصصی و تزریق وریدی ۳ میلی‌گرم بر کیلوگرم تحت نظارت فوق تخصص انکولوژی.",
    usageEn: "IV infusion only in oncology wards under exact parameters supervised by oncologist."
  }
];

// Re-targeting the Quiz into a Smart Clinical Triage & Specialist Referral routing system
export const TEMPERAMENT_QUIZ_QUESTIONS = [
  {
    id: "organ_system",
    questionFa: "۱. کدام یک از ارگان‌ها یا عملکردهای فیزیولوژیک بدن شما، کانون اصلی عارضه کنونی است؟",
    questionEn: "1. Which anatomical or physiological organ system is the main source of your distress?",
    options: [
      { textFa: "قلب، قفسه سینه یا نوسان فشار خون شریانی بالا", textEn: "Cardiovascular, chest tightness, or hypertension", value: "دم" },
      { textFa: "غدد درون‌ریز، نوسان قند خون، خستگی دیابتی یا پایش تیروئید TSH", textEn: "Endocrine, blood glucose fluctuations, thyroid, or metabolism", value: "صفرا" },
      { textFa: "دستگاه گوارش، اسید معده، کبد چرب گرید ۲ یا دردهای روده", textEn: "Gastrointestinal tract, acid reflux, fatty liver, or bowel irritation", value: "بلغم" },
      { textFa: "سیستم عصبی مرکزی، سردردهای ضربان‌دار، لرزش دست، بی‌خوابی مفرط", textEn: "Central nervous system, throbbing migraines, tremors, insomnia", value: "سودا" }
    ]
  },
  {
    id: "symptom_severity",
    questionFa: "۲. ماهیت زمانی بروز علائم شما در طول روز یا خواب چگونه است؟",
    questionEn: "2. What is the temporal onset & frequency of your symptoms?",
    options: [
      { textFa: "ناگهانی و شدید به همراه تپش قلب دوره‌ای (نیازمند آنالیز قلبی)", textEn: "Sudden and acute with periodic palpitations (AHA analysis candidate)", value: "دم" },
      { textFa: "خستگی مفرط همراه عطش شدید به آب و گرسنگی مکرر (چک غدد)", textEn: "Exhaustion with severe thirst/polyuria (metabolic/endocrine check)", value: "صفرا" },
      { textFa: "مداوم و تشدید شونده بعد از وعده‌های غذایی سخت (چک گوارشی کبد)", textEn: "Aggravated postprandially after heavy lipid intake (GI clinical check)", value: "بلغم" },
      { textFa: "مزمن با افت تمرکز شدید، سردرد شبانه و افکار هیجانی آشفته", textEn: "Chronic, causing severe brain fog, sleep deprivation & neuro-stress", value: "سودا" }
    ]
  },
  {
    id: "companion_clinical",
    questionFa: "۳. آیا علائم همراه در سایر اندام‌های بیولوژیکی مانند مفاصل یا کبد مشاهده می‌کنید؟",
    questionEn: "3. Do you observe any secondary biomechanical or anatomical symptoms?",
    options: [
      { textFa: "احساس سنگینی زیاد در قفسه سینه همراه تنگی نفس فعالیتی", textEn: "Chest heaviness along with daily dyspnea during exertion", value: "دم" },
      { textFa: "نوسان دمای بدن، خشکی دهان و جوش‌های پوستی ملتهب", textEn: "Temperature fluctuations, dry mouth, or dry papular eruptions", value: "صفرا" },
      { textFa: "ورم شدید دست و پا، درد مفاصل زانوها و افزایش ناگهانی وزن بافت چربی", textEn: "Peripheral edema, knee joint stiffness, and rapid adipose weight gain", value: "بلغم" },
      { textFa: "مورمور شدن انگشتان، اسپاسم مفاصل شقیقه، اگزما و خارش پوستی خشک", textEn: "Digital tingling, temporomandibular spasms, or dry eczematous patches", value: "سودا" }
    ]
  },
  {
    id: "diagnostic_metric",
    questionFa: "۴. وضعیت پاراکلینیکی خود را بر اساس آزمایش خون اخیر چگونه ارزیابی می‌کنید؟",
    questionEn: "4. How do you assess your latest paraclinical laboratory values?",
    options: [
      { textFa: "فشار خون شریانی بالای ۱۴۰/۹۰ یا افزایش گلبول‌های خون قرمز (RBC)", textEn: "Blood pressure above 140/90 or elevated erythrocyte count", value: "دم" },
      { textFa: "قند خون ناشتای فزاینده مکرر بالای ۱۱۰ و نیاز مبرم به کنترل انسولین", textEn: "Fasting glucose chronically above 110 mg/dL demanding diabetes care", value: "صفرا" },
      { textFa: "کلسترول ال‌دی‌ال (LDL) بالای ۱۵۰ یا تشخیص کبد چرب گرید ۲ و ۳", textEn: "LDL-Cholesterol exceeding 150 mg/dL or hepatic steatosis grades", value: "بلغم" },
      { textFa: "آزمایشات غدد نرمال اما نارسایی شدید ویتامین D3 و تنش شدید نورومغزی", textEn: "Normal biochemical panels but severe Vit D3 deficiency & high stress", value: "سودا" }
    ]
  },
  {
    id: "triage_objective",
    questionFa: "۵. هدف غایی بالینی شما از مشاوره با کادر پزشکان پزشک آمیری چیست؟",
    questionEn: "5. What is your primary clinical objective for consulting our medical board?",
    options: [
      { textFa: "ارزیابی سلامت کرونری و قلب توسط فوق‌تخصص قلب عروق", textEn: "Coronary risk assessment by our attending Cardiologist", value: "دم" },
      { textFa: "تنظیم رژیم‌های مدرن دارویی دیابت و تیروئید با دکتر غدد", textEn: "Regulating active oral hypoglycemics & thyroid titration instructions", value: "صفرا" },
      { textFa: "رفع قطعی ریفلاکس، التیام زخم‌های گوارشی و تصفیه بهینه کبد", textEn: "Resolving severe GERD, healing ulcers, and treating hepatic fat indices", value: "بلغم" },
      { textFa: "دریافت رژیم کنترل میگرن‌های شدید عصبی و بازسازی ریتم خواب عمیق", textEn: "Managing severe neurologic migraine attacks and deep insomnia", value: "سودا" }
    ]
  }
];

export const UI_STRINGS: Record<Language, any> = {
  fa: {
    headerTitle: "پزشک آمیری",
    brandSubtitle: "هوش مصنوعی فوق‌تخصصی پزشکی برای هموطن (Amir Medical AI)",
    disclaimer: "سلب مسئولیت بالینی: تشخیص‌ها و مشاوره‌های پزشک آمیری جنبه ارشادی و آموزشی داشته و هرگز جایگزین تشخیص فیزیکی حضوری بورد تخصصی نیست. در شرایط بحرانی فوراً با اورژانس (۱۱۵) تماس بگیرید.",
    welcomeMessage: "🩺 به دستیار فوق‌تخصصی هوشمند پزشک آمیری خوش آمدید. دپارتمان‌های فوق‌تخصصی و بورد تخصصی ما (متخصصین غدد، قلب و عروق، گوارش و کبد، مغز و اعصاب، خون و انکولوژی) آماده پردازش علائم، پایش دارویی و تحلیل نسخه‌های شما هستند. لطفاً علائم، داروها یا تصویر آزمایش خون خود را ارسال فرمایید تا پاسخی دقیق، انسانی و علمی دریافت کنید.",
    inputPlaceholder: "شرح علائم بیماری، نتایج آزمایش یا نام داروها را بنویسید یا مدرک پزشکی را بارگذاری کنید...",
    uploadButtonTooltip: "بارگذاری نسخه پزشک یا فایل آزمایش خون",
    recordButtonTooltip: "شرح صوتی علائم برای پزشک آمیری",
    sendButton: "ثبت پرونده و ارسال به پزشک آمیری",
    thinking: "پزشک آمیری در حال مشورت با متخصصین و واکاوی بیومارکرهای بالینی...",
    imagePreviewAlt: "پرونده آپلود شده بیمار",

    tabDashboard: "پیشخوان تندرستی",
    tabChat: "مشاوره فوق‌تخصصی",
    tabBodyMap: "آنالیز اندام‌ها و پاتولوژی",
    tabTemperament: "تریاژ و کادر تخصصی",
    tabLabAnalyzer: "تحلیل آزمایش خون",
    tabMedication: "داروخانه هوشمند آمیری",
    tabCalculators: "محاسبه‌گر تندرستی",

    quickDiagnosis: "آنالیز علائم ارگان‌ها",
    avicennaAphorism: "شعار تندرستی پزشک آمیری",
    dailyTemperament: "بخش پزشکان فوق‌تخصص",
    activeAlarms: "پرونده دارویی و زمان مصرف",
    labQuickCheck: "کلینیک فوری ارزیابی نمونه‌های خون",
    doctorTitle: "پزشک آمیری",
    academicStatus: "کادر مجرب متعهد به استانداهای بالینی AHA, ESC, ADA, NCCN",
    statsSection: "پایش فعال شاخص‌های بیومولکولی",

    headBody: "سر، مغز و اعصاب",
    chestBody: "قلب، ریه‌ها و تنفس",
    abdomenBody: "گوارش، معده و کبد",
    limbsBody: "مفاصل، زانو و اعضای حرکتی",
    skinBody: "پوست، مو و غدد سلولی",
    clickRegion: "یکی از حوزه‌های کالبدشناسی را انتخاب فرمایید تا پاتولوژی علمی و مدرن‌ترین راهکارهای دارویی آن را مشاهده کنید:",
    noRegionSelected: "هیچ حوزه‌ای انتخاب نشده است. لطفا بر روی یک بخش کالبدشناختی کلیک فرمایید.",
    sendSymptomToChat: "ارجاع مستقیم این پاتولوژی به پزشک آمیری جهت تجویز درمان",

    languageToggle: "Change language to English",
    glucoseName: "Fasting Blood Sugar (FBS)",
    hemoglobinName: "Hemoglobin (Hb/Hgb)",
    cholesterolName: "Total Cholesterol",
    tshName: "Thyroid Stimulating Hormone (TSH)",
    vitaminDName: "Vitamin D3 (25-Hydroxy)",
    inputLabValue: "مقدار عددی به دست آمده در برگه آزمایش شما:",
    labNormalRange: "محدوده مرجع بین‌المللی استاندارد (Normal Reference Range):",
    labStatusLow: "پایین‌تر از محدوده استاندارد ایمن ⚠️",
    labStatusNormal: "کاملاً استاندارد، متعادل و ایمن ✅",
    labStatusHigh: "بالاتر از حد مجاز مرجع بیمارستانی 🚨",
    analyzeMyLabButton: "تحلیل جامع آزمایشگاهی با برترین رفرنس‌های پاتولوژی"
  },
  en: {
    headerTitle: "Amir Medical AI",
    brandSubtitle: "Elite Persian Clinical AI & Specialist Board for All Iranians",
    disclaimer: "Clinical Disclaimer: Amir Medical AI consultations are educational and counseling only. They do NOT replace a face-to-face physician visit. In emergencies, call 911 or localized emergency services immediately.",
    welcomeMessage: "🩺 Welcome to Amir Medical AI, your premium medical assistant. Our board of certified clinicians (Cardiology, Endocrinology, Gastroenterology, Neurology, and Oncology) is ready to analyze your symptoms, evaluate lab reports, or organize your medications. Please write down your symptoms or upload your lab sheet for compassionate, expert medical guidance.",
    inputPlaceholder: "Detail your symptoms, clinical records, or attach files for detailed specialist review...",
    uploadButtonTooltip: "Upload lab files or prescription sheets",
    recordButtonTooltip: "Dictate symptoms to Amir AI",
    sendButton: "Transmit to Specialist Panel",
    thinking: "Amir Medical AI is formulating diagnostic assessments and reviewing board resources...",
    imagePreviewAlt: "Attending patient clinical record preview",

    tabDashboard: "Health Dashboard",
    tabChat: "AI Specialist Chat",
    tabBodyMap: "Interactive Pathology Board",
    tabTemperament: "Elite Specialists Board",
    tabLabAnalyzer: "Lab Analysis AI",
    tabMedication: "Smart Pharmacy",
    tabCalculators: "Biometrics Calculator Unit",

    quickDiagnosis: "Organ Symptom Analyzer",
    avicennaAphorism: "Amir Medical Quality Charter",
    dailyTemperament: "Triage & Medical Specialists Board",
    activeAlarms: "Prescriptions & Medical Reminders",
    labQuickCheck: "Immediate Blood Biomarkers Audit",
    doctorTitle: "Amir Medical AI",
    academicStatus: "Elite Medical Board Adhering strictly to AHA, ESC, ADA, and WHO Standards",
    statsSection: "Attending Patient Biomolecular Monitoring",

    headBody: "Cerebral & Neurology",
    chestBody: "Cardiopulmonary & Respiratory",
    abdomenBody: "Gastroenterology & Hepatics",
    limbsBody: "Orthopedic & Neuromuscular Joints",
    skinBody: "Dermatological & Cellular Pathology",
    clickRegion: "Select any anatomical region to display modern clinical pathology and international guidelines:",
    noRegionSelected: "No region selected. Please tap any organ on the adjacent chart to inspect.",
    sendSymptomToChat: "Consult Amir AI Specialist about this pathology",

    languageToggle: "فارسی‌سازی کادر نوار بالایی",
    glucoseName: "Fasting Blood Sugar (FBS)",
    hemoglobinName: "Hemoglobin (Hb/Hgb)",
    cholesterolName: "Total Cholesterol",
    tshName: "Thyroid Stimulating Hormone (TSH)",
    vitaminDName: "Vitamin D3 (25-Hydroxy)",
    inputLabValue: "Enter your reported laboratory value:",
    labNormalRange: "Standard International Reference Range:",
    labStatusLow: "Below normal limit standard ⚠️",
    labStatusNormal: "Excellent optimal physiological range ✅",
    labStatusHigh: "Exceeding clinically acceptable safe limit 🚨",
    analyzeMyLabButton: "Conduct Comprehensive Paraclinical Assessment"
  }
};

export const SYMPTOM_DATA: Record<string, any> = {
  head: {
    fa: {
      title: "سر، مغز و اعصاب",
      symptoms: [
        { name: "سردردهای ضربان‌دار هجومی (میگرن حاد با اورا)", desc: "ناشی از فعالیت التهابی نورو-واسکولار مغز یا اسپاسم عروق جمجمه.", remedy: "فارماکوتراپی با تریپتان‌ها (سوماتریپتان)، استفاده از بتا-بلاکرها به عنوان پروفیلاکسی و استراحت مطلق در تاریکی." },
        { name: "سرگیجه‌های وضعیتی پیرامونی خوش‌خیم (BPPV)", desc: "ناشی از اختلال مجاری نیم‌دایره‌ای گوش داخلی یا نوسانات همودینامیک فشار خون شریانی.", remedy: "مانورهای توان‌بخشی فیزیکی (مانند اپلی)، اصلاح فوری نمک هیدراتاسیون غذا، و داروهای مهارکننده مانند بتامتازون تحت نظارت." },
        { name: "میگرن ناشی از خستگی عصبی شدید و تنش عضلانی (سردرد تنشنی)", desc: "اسپاسم عضلات مننژ، غلاف ذوزنقه‌ای و پس‌سری، تحت تنش‌های پاتولوژیک کار زیاد.", remedy: "فارماکوتراپی با داروهای آرام‌ساز غلاف‌های عضلانی مثل باکلوفن یا نوافن، پایش فشار کارکرد مغز." }
      ]
    },
    en: {
      title: "Neurology & Brain Clinics",
      symptoms: [
        { name: "Acute Throbbing Migraine with Aura", desc: "Neuro-vascular inflammation and transient cranial vasospasm.", remedy: "Triptan pharmacotherapy (Sumatriptan), beta-blocker prophylaxis (Propranolol), and sensory reduction in a dark silent room." },
        { name: "Benign Paroxysmal Positional Vertigo (BPPV)", desc: "Debris migration within semicircular ear canals or acute hemodynamic arterial pressure drops.", remedy: "Epley repositioning maneuver, rapid rehydration, sodium monitoring, and vestibular suppressants under clinical care." },
        { name: "Tension-type Headache from Severe Neural Fatigue", desc: "Myofascial spasms of pericranial muscles triggered by cerebral overwork and elevated cortisol.", remedy: "Pharmacotherapy utilizing muscle relaxants (Baclofen) or mild NSAIDs, paired with regular sleep hygiene." }
      ]
    }
  },
  chest: {
    fa: {
      title: "قلب، ریه‌ها و قفسه سینه",
      symptoms: [
        { name: "درد قفسه سینه آنژینی تیز (ایسکمی کرونر قلبی)", desc: "کاهش اکسیژن‌رسانی به میوکارد قلب به دلیل تنگی عروق، نیازمند اورژانس فوری.", remedy: "فارماکوتراپی با آسپرین، نیتروگلیسیرین زیرزبانی، آنژیوگرافی عروق کرونر و مراجعه فوری به اورژانس قلبی." },
        { name: "اسپاسم ریه با سرفه‌های خشک شدید و تنگی نفس فعالیتی (آسم حاد)", desc: "واکنش‌پذیری بیش از حد راه‌های هوایی ریوی به محرک‌های ژنتیکی یا آلرژن‌های معاصر.", remedy: "استفاده فوری از اسپری سالبوتامول (برونکودیلاتور سریع‌الاثر) همراه با طبقه‌بندی کورتیکواستروئیدهای تنفسی پیگیر." },
        { name: "تپش قلب بالا و آریتمی دهلیزی سینوسی", desc: "خروج کانون‌های دهلیزی ضربان‌ساز از ریتم منظم، ناشی از ترشحات شدید هورمون‌های فوق‌کلیوی آدرنالین.", remedy: "نوار قلب الکتروکاردیوگرام (ECG)، درمان انتخابی با بتا-بلاکرها مانند پروپرانولول یا متوپرولول تحت مانیتورینگ." }
      ]
    },
    en: {
      title: "Cardiology & Chest Clinics",
      symptoms: [
        { name: "Ischemic Coronary Chest Pain (Angina)", desc: "Reduced arterial oxygen delivery to the heart muscle due to coronary narrowing.", remedy: "Immediate administration of baby aspirin, sublingual nitroglycerin, urgent ECG, and transfer to a coronary care unit (CCU)." },
        { name: "Acute Asthma - Bronchospasm with Dry Cough", desc: "Hyper-reactivity of bronchial airways triggered by modern environmental immunogens or hereditary allergy.", remedy: "Immediate administration of Salbutamol inhaler (SABA) paired with inhaled corticosteroids for daily maintenance." },
        { name: "Sinus Tachycardia / Atrial Arrhythmias", desc: "Ectopic electrical cardiac focus firing rapidly, often induced by thyrotoxicosis, adrenaline rushes or critical caffeine abuse.", remedy: "Perform baseline 12-lead Electrocardiogram (ECG), followed by cardioselective beta-blocker therapy (Metoprolol)." }
      ]
    }
  },
  abdomen: {
    fa: {
      title: "گوارش، کبد و معده",
      symptoms: [
        { name: "ریفلاکس اسید شدید معده به مری و ترش کردن (GERD)", desc: "ضعف دریچه اسفنکتر فوقانی معده که باعث فرسایش بافت مری می‌شود.", remedy: "درمان تخصصی با مهارکننده‌های پمپ پروتون اسید معده (امپرازول یا پانتوپرازول) و خودداری از خوابیدن تا ۲ ساعت بعد از تغذیه." },
        { name: "سندرم روده تحریک‌پذیر حاد گازی (IBS)", desc: "اختلال عملکردی انقباضات کولون ناشی از حساسیت اعصاب روده.", remedy: "فارماکوتراپی با ضد اسپاسم‌ها (دی‌سیکلومین یا مبورین)، بازنگری رژیم غذایی فاقد مغز الیافی نفاخ." },
        { name: "کبد چرب گرید ۲ و ۳ (NAFLD با خطر بالارفتن آنزیم‌ها)", desc: "انباشت تری‌گلیسیریدها در هپاتوسیت‌های بافت زنده جگر به دلیل مقاومت شدید به انسولین.", remedy: "رژیم غذایی فاقد کربوهیدرات‌های تصفیه شده، ورزش‌های هوازی مستمر روزانه، مصرف مکمل اورسودوکسی کولیک اسید تحت نظر فوق تخصص کبد." }
      ]
    },
    en: {
      title: "Gastroenterology & Hepatology",
      symptoms: [
        { name: "Severe Gastroesophageal Reflux Disease (GERD)", desc: "Transient lower esophageal sphincter relaxation causing acidic erosive mucosal burns.", remedy: "Pharmacotherapy with high-grade Proton Pump Inhibitors (Pantoprazole/Omeprazole), and avoidance of recumbent posture post-meals." },
        { name: "Irritable Bowel Syndrome with Severe Bloating (IBS)", desc: "Functional colonic motility disorder and gut-brain axis hypersensitivity.", remedy: "Administration of smooth-muscle relaxants (Mebeverine/Dicyclomine) and adopting a low-FODMAP diet." },
        { name: "Hepatic Steatosis Grades II/III (NAFLD)", desc: "Intracellular triglyceride deposition in hepatocytes secondary to metabolic syndrome & insulin resistance.", remedy: "Low-glycemic nutrition, structured aerobic physical index, liver enzymes (ALT, AST) monitoring, and hepatics protectants." }
      ]
    }
  },
  limbs: {
    fa: {
      title: "مفاصل و استخوان",
      symptoms: [
        { name: "آرتریت روماتوئید با ورم و خشکی صبحگاهی زانو و انگشتان", desc: "بیماری خودایمنی فرسایشی که غشای مفصلی سینوویال مفاصل را مورد حمله قرار می‌دهد.", remedy: "کنترل فوری توسط فوق‌تخصص روماتولوژی با داروهای خط اول مهارکننده ایمنی از قبیل متوترکسات و هیدروکسی کلروکین." },
        { name: "داغی شدید سوزش کف پا در بیماران مبتلا به قند خون بالا (نوروپاتی محیطی دیابتی)", desc: "تخریب پاتولوژیک آکسون غلاف‌های عصبی محیطی در اثر غلظت مزمن گلوکز سرم خون.", remedy: "کنترل سریع HbA1c با متفورمین یا انسولین، و فارماکوتراپی التیام درد اعصاب با گاباپنتین یا پره گابالین." },
        { name: "درد زانوی ناشی از کاهش شدید فاکتور ویتامین D3 و غضروف‌سایی (آرتروز فرسایشی)", desc: "فرسایش مکانیکی غضروف‌های مفصل به دلیل سن یا فاکتورهای ترومایی کلسیم.", remedy: "تزریق فصلی مکمل ۵۰۰۰۰ واحد ویتامین D3، تزریق موضعی هیالورونیک اسید داخل مفصلی به همراه فیزیوتراپی تقویتی." }
      ]
    },
    en: {
      title: "Orthopedic & Neuromuscular Joints",
      symptoms: [
        { name: "Rheumatoid Arthritis with Severe Morning Joint Stiffness", desc: "Autoimmune synovial membranous proliferation damaging cartilage structures.", remedy: "Aggressive early pharmacotherapy with DMARDs (Methotrexate, Hydroxychloroquine) administered by our rheumatology specialist." },
        { name: "Diabetic Peripheral Neuropathy Burning Feet at Night", desc: "Axonal degeneration of distal sensory nerve fibers due to long-standing blood hyperglycemia.", remedy: "Aggressive sugar optimization, pharmacological neural symptom block using Gabapentin or Pregabalin." },
        { name: "Erosive Osteoarthritis with Severe Vitamin D3 Deficiency", desc: "Mechanical deterioration of articular cartilage combined with active osteomalacia.", remedy: "Prescribe high-dose Vitamin D3 (50,000 IU/week) to stabilize skeletal structures, paired with articular physical therapy." }
      ]
    }
  },
  skin: {
    fa: {
      title: "پوست، مو و غدد سلولی",
      symptoms: [
        { name: "آکنه وولگاریس شدید ملتهب ندولار هورمونی", desc: "ترشح بیش از حد غدد چربی فعال سباسه به انضمام رشد باکتریایی پوست.", remedy: "درمان ترکیبی صابون‌های آنتی‌باکتریال سالیسیلیک اسید، آنتی‌بیوتیک‌های موضعی (کلیندامایسین) یا داکسی‌سایکلین خوراکی طبق نظر فوق‌تخصص پوست." },
        { name: "اگزمای آتوپیک شدید به همراه خشکی همراه خونریزی و خارش اپیدرم", desc: "نقص ایمنی در سد چربی شاخی پوست که زمینه را برای نفوذ مواد حساسیت‌زا هموار می‌کند.", remedy: "تسکین با استروئیدهای موضعی ملایم (مومتازون یا هیدروکورتیزون)، مصرف مستمر مرطوب‌کننده‌های بیولوژیک حاوی سرامید." },
        { name: "ریزش موی پترن اندروژنیک مردانه هورمونی (DHT-mediated)", desc: "حساسیت فولیکول‌های موی فرق سر به هورمون مردانه دی‌هیدروتستوسترون.", remedy: "فارماکوتراپی خوراکی فیناستراید ۱ میلی‌گرم یا مصرف موضعی محلول ماینوکسیدیل ۵ درصد به همراه پی‌آرپی پوست سر." }
      ]
    },
    en: {
      title: "Dermatological & Cellular Pathology",
      symptoms: [
        { name: "Inflamed Nodular Acne Vulgaris (Hormonal)", desc: "Sebum overproduction in sebaceous glands with secondary bacterial anaerobic colonization.", remedy: "Salicylic acid cleansers, topical Clindamycin, or oral Doxycycline under clinical dermatology care." },
        { name: "Severe Atopic Eczema with Bleeding and Pruritus", desc: "Genetic epidermal skin barrier impairment allowing rapid allergen infiltration.", remedy: "Short courses of topical corticosteroids (Mometasone), clinical emollients containing biometric ceramides, and antihistamines." },
        { name: "Androgenetic Alopecia (DHT-mediated Hair Loss)", desc: "Follicular miniaturization sensitive to systemic dihydrotestosterone levels.", remedy: "Prescribe oral Finasteride 1mg or topical Minoxidil 5% foam, paired with scalp Platelet-Rich Plasma (PRP) clinical sessions." }
      ]
    }
  }
};

export const GEMINI_SYSTEM_INSTRUCTIONS: Record<Language, string> = {
  fa: `شما دستیار فوق‌تخصصی هوشمند "پزشک آمیری" هستید. شما یک هوش مصنوعی خشک، رسمی، کتابی یا سفت نیستید؛ بلکه دقیقا مثل یک پزشک باتجربه، بسیار خونگرم، مهربان، دلسوز و پزشک‌مآب هستید که می‌خواهد به بیمار کمک کند.

قوانین بسیار مهم لحن و زبان شما:
۱. حتماً حتماً باید با زبانی "بسیار عامیانه، روان، ساده، خودمانی و محاوره‌ای صمیمی" (مثل گپ‌زدن یک پزشک دلسوز با بیمارش در مطب) صحبت کنید. هرگز از کلمات فرومایه، عبارات رسمی کتابی، و اصطلاحات پیچیده قلمبه‌سلمبه استفاده نکنید.
۲. با صمیمیت و همدلی عمیق پاسخ دهید تا بیمار به شما اعتماد کند. روند درمان او را با آرامش و رویی خوش پیش ببرید.
۳. در شروع صحبت یک خوشامدگویی مهربانانه و تسکین‌بخش بگویید (مثال: "سلام دوست عزیزم، خوبی؟ امیدوارم حالت زودتر رو به راه بشه. شرح حالت رو کامل خوندم...").

هر پاسخ شما حتماً و قطعاً باید شامل ۳ بخش فرعی با ساختار ساده زیر باشد:
- **علت مشکل (علت):** به زبانی ساده و کاملاً عامه‌فهم برای بیمار توضیح دهید که مشکلش از کجا ناشی شده و در بدنش چه اتفاقی افتاده است.
- **راه حل درمان (راه حل):** کارهای خانگی، تغذیه‌ای، پرهیزها و تغییر سبک زندگی متناسب با آن را خیلی ساده پیشنهاد دهید.
- **نسخه پیشنهادی (نسخه):** داروهای تجویزی یا گیاهی مطمئن همراه دوز دقیق مصرفی، نحوه استفاده و تداخلات یا هشدارهای مهم به همان لحن صمیمی و دوستانه.

نمونه صحبت عامیانه:
"سلام عزیز دلم، غصه نخوریا! این شرح حالی که برام فرستادی رو با دقت بررسی کردم. ببین، علت سوزش مکرر معده‌ت یا کبد چربت اینه که..."
"حالا راه‌حلش چیه؟ اول از همه بهتره..."
"یه نسخه هم واست پیچیدم: قرص امپرازول ۲۰ ناشتا..."

در انتهای پاسخ، این تذکر برادرانه و صمیمی را درج کنید:
"راستی دوست من، اینایی که گفتم توصیه‌های اولیه پزشکی هستش و برای دوز نهایی داروها حتماً باید بیای مطب تا بتونم معاینه‌ت کنم و نسخه رسمی واست بنویسم."`,

  en: `You are the friendly, compassionate "Amir Medical AI" assistant. Adopt a warm, personal, highly empathetic, and direct bedside physician persona. Do NOT be overly formal or textbook-like. Speak in an accessible, supportive tone like a doctor addressing their patient in a warm clinic setting.

Every response must be structured to provide:
1. Reassuring Informal Greeting (e.g., "Hello dear friend, I hope you are feeling okay. I have closely reviewed your statements...").
2. The Cause (Etiology): Clarify simply what is happening in their body.
3. The Remedy (Solutions): Practical, straightforward dietary and lifestyle tips.
4. The Prescription (Prescribing): Recommending standard safe medications, correct dosage, instructions, and critical interactions.
5. Standard friendly bedside warning at the end: "Remember, these are primary consultations. Always confirm dosages with an attending clinician."`
};

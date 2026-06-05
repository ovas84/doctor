import { GoogleGenAI } from "@google/genai";
import type { Language } from '../types';
import { GEMINI_SYSTEM_INSTRUCTIONS } from '../constants';

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;

if (!API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ 
  apiKey: API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export const generateResponse = async (
  prompt: string,
  language: Language,
  mode: 'modern' | 'avicenna' | 'hybrid' = 'hybrid',
  image?: string
): Promise<string> => {
  try {
    let modeInstruction = "";

    if (mode === 'modern') {
      modeInstruction = language === 'fa' 
        ? "\n\nتمرکز پاسخ شما بر روی علم فارماکولوژی نوین، مکانیسم ملکولی دقیق داروها، دوزهای استاندارد، تداخلات تایید شده FDA، و یافته‌های مقالات بالینی معتبر باشد." 
        : "\n\nEnsure your answers focus explicitly on Modern Clinical Pharmacology, molecular mechanics of action, FDA-approved dosages, and verified clinical trial guidelines.";
    } else if (mode === 'avicenna') {
      modeInstruction = language === 'fa' 
        ? "\n\nتمرکز پاسخ شما بر مکمل‌های طب سنتی حمایتی و اصلاح سبک زندگی به عنوان درمان کمکی (تغذیه، خواب، هیدراتاسیون) در حاشیه طبابت نوین غربی باشد." 
        : "\n\nEnsure your answers focus on supportive holistic care and clinical lifestyle modifications as auxiliary, non-primary adjuncts to western evidence-based medicine.";
    } else {
      modeInstruction = language === 'fa' 
        ? "\n\nروحیه کارکردی شما شورایی باشد؛ از نظر دپارتمان‌های فوق‌تخصصی بیمارستان (قلب، غدد، مغز و اعصاب، کبد گوارش، خون سرطان) مشورت دهید و روندهای درمانی نوین را هماهنگ کنید." 
        : "\n\nAdopt an attending board methodology: Synthesize expert guidance from Abu Ali's key clinical departments (Cardiology, Endocrinology, Neurology, Gastroenterology, Oncology) to draft the ultimate therapeutic roadmap.";
    }

    const systemInstruction = GEMINI_SYSTEM_INSTRUCTIONS[language] + modeInstruction;

    const parts: any[] = [{ text: prompt }];

    if (image) {
      const mimeType = image.substring(image.indexOf(':') + 1, image.indexOf(';'));
      const base64Data = image.split(',')[1];
      parts.unshift({
        inlineData: {
          mimeType: mimeType,
          data: base64Data
        }
      });
    }

    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: { parts: parts },
        config: {
            systemInstruction: systemInstruction,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error generating response from Gemini:", error);
    if (language === 'fa') {
        return "متاسفانه مشکلی در ارتباط با سرور پزشکی دکتر ابوامیر رخ داده است. لطفاً ارتباط خود را چک کرده و دوباره تلاش فرمایید.";
    }
    return "A connection error occurred while communicating with Dr. Abu Amir's diagnostic server. Please try again.";
  }
};

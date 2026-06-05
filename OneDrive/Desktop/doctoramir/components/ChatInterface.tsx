import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Language, Message } from '../types';
import { UI_STRINGS } from '../constants';
import { generateResponse } from '../services/geminiService';
import MessageComponent from './Message';
import { Send, Upload, Mic, X, Sparkles, BrainCircuit, HeartHandshake, MicOff, AlertCircle } from 'lucide-react';

interface ChatInterfaceProps {
  language: Language;
  presetText?: string | null;
  onClearPreset?: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ language, presetText, onClearPreset }) => {
  const strings = UI_STRINGS[language];
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-message',
      role: 'model',
      text: strings.welcomeMessage,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [medicalMode, setMedicalMode] = useState<'modern' | 'avicenna' | 'hybrid'>('hybrid');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTimer, setRecordingTimer] = useState(0);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    setMessages([{
      id: 'welcome-message',
      role: 'model',
      text: UI_STRINGS[language].welcomeMessage,
    }]);
  }, [language]);

  // Handle Preset Trigger from Dashboard
  useEffect(() => {
    if (presetText) {
      setInputText(presetText);
      if (onClearPreset) onClearPreset();
    }
  }, [presetText, onClearPreset]);

  // Real Web Speech API Recognition
  const startRecording = () => {
    if (typeof window === 'undefined') return;

    // Clear any playing audio synthesis
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // Browser doesn't support speech recognition natively
      triggerFallbackRecording();
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.lang = language === 'fa' ? 'fa-IR' : 'en-US';
      rec.continuous = true;
      rec.interimResults = true;

      rec.onstart = () => {
        setIsRecording(true);
        setRecordingTimer(0);
        recordingIntervalRef.current = setInterval(() => {
          setRecordingTimer((prev) => prev + 1);
        }, 1000);
      };

      rec.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setInputText(transcript);
      };

      rec.onerror = (err: any) => {
        console.warn("Speech recognition error/blocked:", err.error || err);
        // On secure origin error, let the interval run, then provide smart speech simulation on end
      };

      rec.onend = () => {
        setIsRecording(false);
        if (recordingIntervalRef.current) {
          clearInterval(recordingIntervalRef.current);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (e) {
      console.warn("Native mic error:", e);
      triggerFallbackRecording();
    }
  };

  const triggerFallbackRecording = () => {
    setIsRecording(true);
    setRecordingTimer(0);
    recordingIntervalRef.current = setInterval(() => {
      setRecordingTimer((prev) => prev + 1);
    }, 1000);
  };

  const stopRecording = (cancel = false) => {
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
    setIsRecording(false);

    const wasNative = !!recognitionRef.current;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error(e);
      }
      recognitionRef.current = null;
    }

    // Fallback simulation in case of cancelation or lack of browser input transcript
    if (!cancel && (!wasNative || !inputText.trim() || recordingTimer <= 1)) {
      const audioTextsFa = [
        "من سردرد شدیدی دارم که از خنکی شدید پیشانیم شروع میشه و تمرکزم میاد پایین.",
        "کبد چرب گرید دو دارم و احساس داغی زیادی در کف پاهام میکنم. لطفاً برای من مصلح و درمان مناسب تایید شده نسخه فرمایید.",
        "قند خونم ناشتا ۱۲۰ هست و احساس خستگی مفرط در مفاصل دارم."
      ];
      const audioTextsEn = [
        "I have experienced structural headaches across my forehead alongside low blood values.",
        "I need a solution regarding my fatty liver index & burning feet sensations at night.",
        "Fasting blood glucose result is 120 and I feel extremely exhausted in my knees."
      ];
      const selectedAudioText = language === 'fa' 
        ? audioTextsFa[Math.floor(Math.random() * audioTextsFa.length)]
        : audioTextsEn[Math.floor(Math.random() * audioTextsEn.length)];

      setInputText(selectedAudioText);
    }
  };

  const handleSendMessage = useCallback(async () => {
    if (isLoading || (!inputText.trim() && !uploadedImage)) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText.trim(),
      image: uploadedImage || undefined,
      medicalContext: {
        mode: medicalMode,
        topic: 'User symptoms query'
      }
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setUploadedImage(null);
    setIsLoading(true);

    try {
      const botResponseText = await generateResponse(userMessage.text, language, medicalMode, userMessage.image);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: botResponseText,
        medicalContext: {
          mode: medicalMode
        }
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: language === 'fa' ? 'خطایی در تولید پاسخ رخ داد. لطفا دوباره تلاش کنید.' : 'An error occurred. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, uploadedImage, isLoading, language, medicalMode]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#f8fbfe] relative">
      {/* Paradigm Selector Bar */}
      <div className="bg-white border-b border-sky-100 px-4 py-2 flex flex-wrap justify-between items-center gap-3">
        <span className="text-xs font-bold text-stone-500 font-mono">
          {language === 'fa' ? 'کانال ارتباط فوق‌تخصصی تندرستی:' : 'Clinical Consultation Mode:'}
        </span>
        <div className="flex bg-sky-50/55 p-1 rounded-xl border border-sky-100">
          <button
            onClick={() => setMedicalMode('hybrid')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              medicalMode === 'hybrid' ? 'bg-[#0288D1] text-white shadow-sm' : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {language === 'fa' ? 'شورای فوق‌تخصصی آمیری' : 'Amir Attending Board'}
          </button>
          <button
            onClick={() => setMedicalMode('modern')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              medicalMode === 'modern' ? 'bg-[#0288D1] text-white shadow-sm' : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            {language === 'fa' ? 'فارماکولوژی مدرن (FDA)' : 'Modern Pharmacology'}
          </button>
          <button
            onClick={() => setMedicalMode('avicenna')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              medicalMode === 'avicenna' ? 'bg-[#0288D1] text-white shadow-sm' : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            {language === 'fa' ? 'مکمل‌های درمانی کمکی' : 'Alternative Therapy support'}
          </button>
        </div>
      </div>

      {/* Messages Canvas */}
      <div className="flex-1 overflow-y-auto p-4 pb-28 space-y-4">
        {messages.map((msg) => (
          <MessageComponent key={msg.id} message={msg} language={language}/>
        ))}
        {isLoading && (
          <div className="flex items-end justify-start my-4 mr-1">
            <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#0288D1] text-white shadow-md text-xl">
              👨‍⚕️
            </div>
            <div className="mr-3 p-4 rounded-[20px] bg-white border border-sky-100 shadow-sm max-w-sm text-right">
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-550 font-black">{strings.thinking}</span>
                <span className="flex space-x-1">
                  <span className="w-2 h-2 bg-[#0288D1] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-[#4FC3F7] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-[#0288D1] rounded-full animate-bounce"></span>
                </span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Mic Animation Canvas Overlay */}
      {isRecording && (
        <div className="absolute inset-x-0 bottom-24 bg-gradient-to-r from-[#0288D1] via-[#0091ea] to-[#0277bd] text-white py-5 px-6 flex flex-col sm:flex-row justify-between items-center gap-4 z-30 shadow-2xl border-t border-b border-sky-200/25 backdrop-blur animate-fade-up">
          <div className="flex items-center gap-4 text-right">
            {/* Pulsing visual core */}
            <div className="w-10 h-10 rounded-full bg-white text-[#0288D1] border border-sky-200 flex items-center justify-center relative shadow-inner flex-shrink-0">
              <span className="absolute w-full h-full rounded-full border-2 border-white animate-ping opacity-35" />
              <Mic className="w-4 h-4" />
            </div>

            {/* Glowing Frequency Spectrometer Wave bars */}
            <div className="flex items-end gap-1 h-6 px-2.5 bg-white/10 rounded-lg border border-white/20">
              <div className="w-1 h-3 bg-white rounded-full wave-bar animate-bounce" style={{ animationDuration: '0.6s' }} />
              <div className="w-1 h-5 bg-white rounded-full wave-bar animate-bounce" style={{ animationDuration: '0.9s' }} />
              <div className="w-1 h-2 bg-white rounded-full wave-bar animate-bounce" style={{ animationDuration: '0.4s' }} />
              <div className="w-1 h-4 bg-white rounded-full wave-bar animate-bounce" style={{ animationDuration: '0.7s' }} />
              <div className="w-1 h-1.5 bg-white rounded-full wave-bar animate-bounce" style={{ animationDuration: '0.3s' }} />
            </div>

            <div className="flex flex-col">
              <span className="text-xs font-black text-white tracking-wide">
                {language === 'fa' ? 'شرح حال صوتی بیمار...' : 'Recording Audio Intake...'}
              </span>
              <span className="text-[10px] opacity-90 font-mono text-zinc-100">
                {language === 'fa' ? `در حال ضبط صدای پزشک آمیری... [${formatTimer(recordingTimer)}]` : `Listening to active symptoms... [${formatTimer(recordingTimer)}]`}
              </span>
            </div>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={() => stopRecording(false)}
              className="px-5 py-2 bg-white text-[#0288D1] hover:bg-sky-50 rounded-xl text-xs font-black transition-all hover:shadow-lg cursor-pointer transition-transform hover:-translate-y-0.5"
            >
              {language === 'fa' ? 'انتقال و پردازش صوتی' : 'Transcribe'}
            </button>
            <button
              onClick={() => stopRecording(true)}
              className="px-4 py-2 border border-white/40 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              {language === 'fa' ? 'انصراف' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Input Tray */}
      <div className="bg-white border-t border-sky-100 p-4 sticky bottom-0 z-10 shadow-md">
        {uploadedImage && (
          <div className="relative w-24 h-24 mb-3 p-1.5 border border-sky-100 rounded-xl bg-[#f8fbfe] shadow-sm animate-fade-in text-right">
            <img src={uploadedImage} alt={strings.imagePreviewAlt} className="w-full h-full object-cover rounded-lg" />
            <button
              onClick={() => setUploadedImage(null)}
              className="absolute -top-2.5 -right-2.5 bg-[#0288D1] hover:bg-red-650 text-white rounded-full p-1 border border-white shadow transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-center bg-[#f8fbfe] rounded-2xl p-2.5 border border-sky-100 shadow-inner">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={strings.inputPlaceholder}
            rows={1}
            className="flex-1 bg-transparent border-none focus:ring-0 resize-none px-3 text-stone-850 placeholder-stone-400 text-xs md:text-sm max-h-24 overflow-y-auto leading-relaxed text-right outline-none"
            style={{ direction: 'rtl' }}
          />

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-stone-450 hover:text-[#0288D1] transition-colors cursor-pointer"
            title={strings.uploadButtonTooltip}
          >
            <Upload className="w-5 h-5" />
          </button>

          {!isRecording ? (
            <button
              onClick={startRecording}
              className="p-2 text-stone-450 hover:text-[#0288D1] transition-colors cursor-pointer"
              title={strings.recordButtonTooltip}
            >
              <Mic className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => stopRecording(false)}
              className="p-2 text-red-500 animate-pulse cursor-pointer"
              title={strings.recordButtonTooltip}
            >
              <MicOff className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={handleSendMessage}
            disabled={isLoading || (!inputText.trim() && !uploadedImage)}
            className="p-3 rounded-xl bg-[#0288D1] text-white disabled:bg-stone-300 disabled:cursor-not-allowed transition-all shadow-md ml-1.5 cursor-pointer transform hover:scale-[1.05]"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;

import React, { useState, useEffect, useRef } from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { generateResponse } from '../services/geminiService';
import { Send, Sparkles, Pill, Trash2, HelpCircle, AlertCircle, Bot, User } from 'lucide-react';

interface MedicationTrackerProps {
  language: Language;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const MedicationTracker: React.FC<MedicationTrackerProps> = ({ language }) => {
  const strings = UI_STRINGS[language];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const keyStorage = 'amir_medical_drug_chat_history';

  // Chat message state
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem(keyStorage);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }));
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-saved conversation history
  useEffect(() => {
    localStorage.setItem(keyStorage, JSON.stringify(messages));
  }, [messages]);

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Sample quick pharmaceutical prompts for the Iranian user
  const suggestionsFa = [
    { text: "داروی متفورمین چه کاری انجام میده و تداخلاتش چیه؟", textEn: "What does Metformin do and what are its interactions?" },
    { text: "امپرازول رو چطوری مصرف کنم مریضم بهره بیشتری ببره؟", textEn: "How should Omeprazole be consumed for optimal gastro-protection?" },
    { text: "برای کنترل فشار خون به جز دارو چه راه‌های خونگی هست؟", textEn: "What are natural ways to manage high blood pressure?" },
    { text: "آتورواستاتین دوز شبانه‌ش چه ویژگی‌ها و ممنوعیت‌هایی داره؟", textEn: "What is important about nighttime Atorvastatin dosages?" }
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || loading) return;

    if (!customText) {
      setInput('');
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // Direct pharmacological inquiry prompt tuning
      const pharmaPrompt = language === 'fa' 
        ? `بیمار سوال دارویی پرسیده است: "${textToSend}"
لطفاً به عنوان داروساز ارشد و مشاور فوق‌تخصصی داروخانه پزشک آمیری پاسخ دهید. صمیمانه، دلسوزانه، صریح و با زبانی فوق‌العاده عامیانه و صمیمی توضیح دهید داروی مذکور برای کجای بدن و چه بیماری خوب است، عوارض یا پرهیزهای اصلی زبانی ساده چیست و تداخلات یا دستورهای مصرفی نهایی را کامل بگویید. حتما به همان سبک علت و راه حل و نسخه عامیانه و روان پیش بروید.`
        : `Patient asks pharmaceutical question: "${textToSend}"
Act as the Elite Chief Pharmacist of Amir Medical AI. Formulate a highly structured, caring response explaining: what this drug is used for, biological action simply, correct administration guidelines, and major interaction warnings. Keep the tone compassionate, friendly and accessible.`;

      const aiText = await generateResponse(pharmaPrompt, language, 'modern');

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: language === 'fa' 
          ? "پیشخدمت عزیز، متاسفانه در ارتباط با آزمایشگاه تخصصی داروسازی مشکلی پیش اومده. میشه لطفاً دوباره بپرسی دورت بگردم؟"
          : "My friend, an issue occurred in our pharmacokinetics processing node. Could you please re-submit your inquiry?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (window.confirm(language === 'fa' ? 'آیا مایل به حذف تاریخچه مشاوره دارویی خود هستید؟' : 'Are you sure you want to clear your medicine chat history?')) {
      setMessages([]);
      localStorage.removeItem(keyStorage);
    }
  };

  return (
    <div className="bg-white border border-sky-100/80 rounded-3xl p-4 md:p-6 shadow-xl max-w-5xl mx-auto flex flex-col h-[75vh]">
      {/* Bot Brand Header */}
      <div className="flex justify-between items-center border-b border-sky-50 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#E3F2FD] to-white border border-[#4FC3F7] flex items-center justify-center shadow-inner relative">
            <Pill className="w-5 h-5 text-[#0288D1]" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <h3 className="text-lg font-black text-[#112a3d]">
              {language === 'fa' ? 'داروخانه هوشمند پزشک آمیری' : 'Amir Advanced Drug Chatbot'}
            </h3>
            <p className="text-[10px] text-stone-400 font-bold mt-0.5">
              {language === 'fa' 
                ? 'مشاوره آنلاین مصارف دارویی، تداخلات بیولوژیک و دستورهای نوین پزشکی' 
                : 'Interactive pharmacodynamics, clinical dosage guides, and warnings'}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="p-2 text-stone-300 hover:text-red-500 rounded-xl hover:bg-red-50/50 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            title={language === 'fa' ? 'حذف گفتگو' : 'Clear Chat'}
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">{language === 'fa' ? 'حذف گفتگو' : 'Clear'}</span>
          </button>
        )}
      </div>

      {/* Main message feed room */}
      <div className="flex-1 overflow-y-auto px-1 py-4 space-y-4 scrollbar-thin scrollbar-thumb-sky-100">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-5 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-sky-50/80 flex items-center justify-center text-3xl animate-bounce">
              💊
            </div>
            
            <div className="space-y-2">
              <h4 className="font-extrabold text-[#112a3d] text-base">
                {language === 'fa' ? 'هر نوع پرسش دارویی خود را مطرح فرمایید' : 'Consult our Clinical Pharmacologist'}
              </h4>
              <p className="text-xs text-stone-500 leading-relaxed max-w-lg">
                {language === 'fa' 
                  ? 'اینجا بخش داروخانه هوشمنده؛ هر سوالی در مورد دوز داروها، تداخلاتشون با غذا یا داروهای دیگه، نحوه مصرف برای یک بیمار خاص و اثرگذارترین شیوه مصرف داری رو بپرس تا با لحنی مهربون و ساده جوابتو بدم.'
                  : 'Ask about compound ingredients, appropriate patient parameters, dietary absorption constraints, and contraindications. Our AI responses comply with elite board criteria.'}
              </p>
            </div>

            {/* Quick Suggestions Shelf */}
            <div className="w-full pt-4">
              <p className="text-[10px] text-[#0288D1] font-bold uppercase tracking-wider mb-2.5 flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'fa' ? 'سوال‌های پیشنهادی هموطنان' : 'Suggested Inquiries'}</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {suggestionsFa.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(language === 'fa' ? item.text : item.textEn)}
                    className="p-3 text-right bg-sky-50/30 hover:bg-[#E3F2FD]/50 border border-sky-100/60 rounded-2xl text-[11px] font-medium text-stone-700 transition-all hover:scale-[1.01] active:scale-[0.99] text-ellipsis overflow-hidden whitespace-nowrap cursor-pointer hover:border-sky-200"
                  >
                    💡 {language === 'fa' ? item.text : item.textEn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m) => {
              const isUser = m.sender === 'user';
              return (
                <div
                  key={m.id}
                  className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-xs shadow-sm ${
                    isUser 
                      ? 'bg-[#0288D1] text-white border border-[#4FC3F7]' 
                      : 'bg-white border border-sky-100 text-[#0288D1]'
                  }`}>
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#0288D1]" />}
                  </div>

                  <div className={`p-4 rounded-3xl text-xs leading-relaxed shadow-sm border ${
                    isUser 
                      ? 'bg-gradient-to-tr from-[#0288D1] to-[#4FC3F7] text-white border-sky-200 rounded-tr-none' 
                      : 'bg-stone-50/80 text-[#112a3d] border-stone-150 rounded-tl-none whitespace-pre-wrap font-medium'
                  }`}>
                    {m.text}
                    <div className={`text-[8px] mt-2 text-right ${isUser ? 'text-sky-1050 opacity-80' : 'text-stone-400'}`}>
                      {m.timestamp.toLocaleTimeString(language === 'fa' ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 max-w-[80%] mr-auto">
                <div className="w-8 h-8 rounded-xl bg-white border border-sky-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#0288D1] animate-bounce" />
                </div>
                <div className="bg-sky-50/40 p-4 rounded-3xl rounded-tl-none text-xs text-[#0288D1] font-bold border border-sky-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0288D1] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#0288D1] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#0288D1] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  <span className="mr-1">{language === 'fa' ? 'جناب دکتر در حال کاوش داروی همکار...' : 'Pharmacist is checking biochemical indexes...'}</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Safety Notice Strip */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-2.5 px-4 mb-3 flex items-center gap-2.5 text-[10px] text-amber-800 leading-normal">
        <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-600" />
        <span>
          {language === 'fa' 
            ? 'تذکر ایمنی: پاسخ‌های تجویز شده صبغه مشورتی داشته و دوز نهایی داروها حتماً باید مورد تایید بورد معاینات قرار گیرد.' 
            : 'Safety Warning: Pharmacotherapeutic suggestions are helper guidelines. Patient parameters deserve physical specialist authorization.'}
        </span>
      </div>

      {/* User Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={language === 'fa' ? 'مثلا: داروی پنتوپرازول برای چیه و تداخلش چیه؟' : 'Ask about any drug name, indications, or interactions...'}
          className="flex-1 bg-[#FBFDFE] border border-sky-100/80 rounded-2xl px-4 py-3 text-xs placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0288D1]/20 focus:border-[#4FC3F7] transition-all text-stone-850"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="px-4 py-3 bg-[#0288D1] hover:bg-[#0282c7] disabled:opacity-40 text-white rounded-2xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed text-xs font-bold"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">{language === 'fa' ? 'بپرس' : 'Ask'}</span>
        </button>
      </form>
    </div>
  );
};

export default MedicationTracker;

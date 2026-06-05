import React, { useState, useEffect } from 'react';
import type { Message } from '../types';
import { Sparkles, BrainCircuit, HeartHandshake, User, Volume2, Square } from 'lucide-react';

interface MessageProps {
  message: Message;
  language: 'fa' | 'en';
}

const formatText = (text: string) => {
  // Elegant regex-based markdown formatter for HTML injection
  const formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/(\n\s*-\s*)/g, '<br/>&bull; ')
    .replace(/\n\s*(\d+)\.\s*/g, '<br/><strong>$1.</strong> ')
    .replace(/\n/g, '<br/>');
  return <div dangerouslySetInnerHTML={{ __html: formattedText }} />;
};

const MessageComponent: React.FC<MessageProps> = ({ message, language }) => {
  const isUser = message.role === 'user';
  const isRTL = language === 'fa';
  const [isPlayingText, setIsPlayingText] = useState(false);

  useEffect(() => {
    return () => {
      if (isPlayingText) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlayingText]);

  const toggleSpeech = () => {
    if (isPlayingText) {
      window.speechSynthesis.cancel();
      setIsPlayingText(false);
      return;
    }

    window.speechSynthesis.cancel();
    // Strip markdown markers for cleaner TTS speech quality
    const cleanText = message.text
      .replace(/[*#_\-`~[\]()]/g, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/&bull;/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'fa' ? 'fa-IR' : 'en-US';
    
    // Set natural rate
    utterance.rate = 1.05;

    // Detect Persian voice if available
    if (language === 'fa') {
      const voices = window.speechSynthesis.getVoices();
      const faVoice = voices.find(
        (v) =>
          v.lang.includes('fa') ||
          v.name.toLowerCase().includes('persian') ||
          v.name.toLowerCase().includes('farsi') ||
          v.name.toLowerCase().includes('iran')
      );
      if (faVoice) {
        utterance.voice = faVoice;
      }
    }

    utterance.onend = () => {
      setIsPlayingText(false);
    };

    utterance.onerror = () => {
      setIsPlayingText(false);
    };

    setIsPlayingText(true);
    window.speechSynthesis.speak(utterance);
  };

  const bubbleClasses = isUser
    ? `bg-[#0288D1] text-white shadow-md border border-sky-300/35 ${isRTL ? 'rounded-l-3xl rounded-tr-3xl rounded-br-md' : 'rounded-r-3xl rounded-tl-3xl rounded-bl-md'}`
    : `bg-white border border-sky-100/90 shadow-sm text-stone-850 ${isRTL ? 'rounded-r-3xl rounded-tl-3xl rounded-bl-md' : 'rounded-l-3xl rounded-tr-3xl rounded-br-md'}`;
  
  const icon = isUser ? (
    <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center border border-sky-200">
      <User className="w-5 h-5 text-[#0288D1]" />
    </div>
  ) : (
    <div className="w-10 h-10 rounded-full bg-[#0288D1] border border-sky-300/30 text-white flex items-center justify-center shadow-md text-base relative">
      👨‍⚕️
      {isPlayingText && (
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-sky-400 rounded-full flex items-center justify-center text-[8px] animate-pulse">
          🔊
        </span>
      )}
    </div>
  );

  const messageOrder = isUser 
    ? (isRTL ? 'flex-row' : 'flex-row-reverse') 
    : (isRTL ? 'flex-row-reverse' : 'flex-row');

  const activeMode = message.medicalContext?.mode;

  return (
    <div className={`flex items-start gap-4 my-6 ${messageOrder}`}>
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-1 w-full max-w-2xl text-right md:text-right" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        {/* Mode Tag Indicator & Speaker */}
        {!isUser && (
          <div className={`flex items-center gap-2.5 text-[9px] font-bold tracking-wider uppercase mb-1 ${isRTL ? 'justify-start' : 'justify-end'}`}>
            {activeMode === 'avicenna' && (
              <span className="bg-sky-50 text-sky-800 border border-sky-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <HeartHandshake className="w-3 h-3 text-[#0288D1]" />
                {language === 'fa' ? 'طب قانون ابن سینا' : 'CANON TRADITIONAL'}
              </span>
            )}
            {activeMode === 'modern' && (
              <span className="bg-blue-50 text-blue-800 border border-blue-150 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <BrainCircuit className="w-3 h-3 text-[#0288D1]" />
                {language === 'fa' ? 'پزشکی مدرن کلینیکال' : 'MODERN CLINICAL'}
              </span>
            )}
            {activeMode === 'hybrid' && (
              <span className="bg-cyan-50 text-cyan-800 border border-cyan-150 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#0288D1]" />
                {language === 'fa' ? 'طبابت تلفیقی هوشمند' : 'HYBRID DIAGNOSIS'}
              </span>
            )}

            {/* Read outloud controls */}
            <button
              onClick={toggleSpeech}
              title={language === 'fa' ? 'شنیدن صوتی پاسخ دکتر آمیری' : 'Listen to response text'}
              className={`flex items-center gap-1 px-2.5 py-0.5 border rounded-full text-[9px] font-bold transition-all cursor-pointer ${
                isPlayingText 
                  ? 'bg-[#0288D1] text-white border-[#0288D1] hover:bg-[#0277bd] animate-pulse' 
                  : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200 hover:text-[#0288D1]'
              }`}
            >
              {isPlayingText ? (
                <>
                  <Square className="w-2.5 h-2.5 fill-current animate-spin" style={{ animationDuration: '3s' }} />
                  <span>{language === 'fa' ? 'توقف' : 'STOP'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-2.5 h-2.5" />
                  <span>{language === 'fa' ? 'خوانش صوتی' : 'LISTEN'}</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className={`p-5 transition-all text-sm leading-relaxed ${bubbleClasses}`}>
          {message.image && (
            <div className="mb-4 bg-sky-50/20 border border-sky-100 p-2 rounded-2xl flex justify-center shadow-inner max-h-72">
              <img src={message.image} alt="Patient uploaded file context" className="rounded-xl max-h-64 object-contain" />
            </div>
          )}
          <div className="leading-relaxed whitespace-pre-wrap">{formatText(message.text)}</div>
        </div>
      </div>
    </div>
  );
};

export default MessageComponent;

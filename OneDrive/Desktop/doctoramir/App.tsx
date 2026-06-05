import React, { useState, useEffect } from 'react';
import type { Language } from './types';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import Disclaimer from './components/Disclaimer';
import LabAnalyzer from './components/LabAnalyzer';
import MedicationTracker from './components/MedicationTracker';
import { UI_STRINGS } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('fa');
  const [activeTab, setActiveTab] = useState<string>('chat');
  const [chatPresetText, setChatPresetText] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  }, [language]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const handleTriggerPreset = (promptText: string) => {
    setChatPresetText(promptText);
    setActiveTab('chat');
  };

  const handleClearPreset = () => {
    setChatPresetText(null);
  };

  return (
    <div className="h-screen w-screen bg-[#fcfdff] flex flex-col overflow-hidden text-stone-800">
      <Header
        language={language}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onLanguageChange={handleLanguageChange}
      />
      
      <main className="flex-1 overflow-y-auto px-4 py-6 md:p-8 pb-16 bg-[#fafcfe]">
        {activeTab === 'chat' && (
          <ChatInterface
            language={language}
            presetText={chatPresetText}
            onClearPreset={handleClearPreset}
          />
        )}
        
        {activeTab === 'lab' && (
          <LabAnalyzer
            language={language}
            onAnalyzeLab={handleTriggerPreset}
          />
        )}
        
        {activeTab === 'medication' && (
          <MedicationTracker
            language={language}
          />
        )}
      </main>

      <Disclaimer text={UI_STRINGS[language].disclaimer} />
    </div>
  );
};

export default App;

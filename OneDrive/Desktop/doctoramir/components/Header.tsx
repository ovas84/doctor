import React from 'react';
import type { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { Globe, MessageSquareText, Beaker, Pill } from 'lucide-react';

interface HeaderProps {
  language: Language;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onLanguageChange: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ language, activeTab, onTabChange, onLanguageChange }) => {
  const strings = UI_STRINGS[language];

  const tabs = [
    { id: 'chat', label: strings.tabChat, icon: MessageSquareText },
    { id: 'lab', label: strings.tabLabAnalyzer, icon: Beaker },
    { id: 'medication', label: strings.tabMedication, icon: Pill },
  ];

  const toggleLanguage = () => {
    const newLang = language === 'fa' ? 'en' : 'fa';
    onLanguageChange(newLang);
  };

  return (
    <header className="bg-white border-b border-sky-100/80 shadow-sm sticky top-0 z-40">
      {/* Upper Brand panel - White/SkyBlue Luxury Medical look */}
      <div className="bg-gradient-to-r from-[#e3f2fd] via-white to-[#f7fbfe] border-b border-sky-50 py-3.5 px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#4FC3F7] shadow-sm flex items-center justify-center text-xl select-none animate-pulse">
            🩺
          </div>
          <div className="text-right md:text-right">
            <h1 className="text-xl md:text-2xl font-black text-[#112a3d] tracking-tight">
              {strings.headerTitle}
            </h1>
            <p className="text-[10px] text-[#0288D1] font-bold tracking-wide mt-0.5 opacity-90">
              {strings.brandSubtitle}
            </p>
          </div>
        </div>

        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#0288D1] border border-sky-200 rounded-xl hover:bg-[#0288D1] hover:text-white transition-all bg-white shadow-sm hover:shadow"
        >
          <Globe className="w-3.5 h-3.5 animate-spin-slow" />
          <span>{strings.languageToggle}</span>
        </button>
      </div>

      {/* Navigation Tab Bar */}
      <div className="container mx-auto px-4 overflow-x-auto scrollbar-none scroll-smooth">
        <nav className="flex space-x-1.5 md:space-x-3 py-2.5 min-w-max justify-start md:justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-[#112a3d] gap-2 px-4 py-2 text-xs font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  active
                    ? 'bg-[#0288D1] text-white shadow-md ring-1 ring-[#0288D1]/25 transform scale-[1.03]'
                    : 'text-stone-600 hover:bg-[#e3f2fd]/40 hover:text-[#0288D1] border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;

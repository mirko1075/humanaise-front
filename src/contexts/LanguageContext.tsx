import React, { createContext, useState, useEffect } from 'react';
import type { Language } from '../types/language';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {}
});

interface LanguageProviderProps {
  children: React.ReactNode;
  // Language from the URL prefix (/it/...). Wins over localStorage so the first client render
  // matches the HTML prerendered for that URL (scripts/prerender.mjs), and hydration does not mismatch.
  initialLanguage?: Language;
}

export function LanguageProvider({ children, initialLanguage }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    if (initialLanguage) return initialLanguage;
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && ['en', 'it', 'es', 'fr'].includes(savedLang)) {
      return savedLang;
    }
    return 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

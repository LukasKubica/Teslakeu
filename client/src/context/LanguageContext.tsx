import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'sk' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (sk: string, en: string) => string;
}

const defaultValue: LanguageContextType = {
  language: 'sk',
  setLanguage: () => {},
  t: (sk, en) => sk,
};

const LanguageContext = createContext<LanguageContextType>(defaultValue);

export const useLanguage = () => useContext(LanguageContext);

interface LanguageProviderProps {
  children: ReactNode;
}

// Get the current language from cookies and URL parameters
function getCurrentLanguage(): Language {
  // Check URL parameters first
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get('lang');
  
  if (langParam === 'en') return 'en';
  if (langParam === 'sk') return 'sk';
  
  // Then check cookies
  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    if (cookie.startsWith('language=')) {
      const value = cookie.substring('language='.length, cookie.length);
      if (value === 'en') return 'en';
      if (value === 'sk') return 'sk';
    }
  }
  
  // Default to Slovak
  return 'sk';
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('sk');

  useEffect(() => {
    // Set the initial language on client-side
    setLanguage(getCurrentLanguage());
  }, []);

  // Translation helper function
  const t = (sk: string, en: string) => {
    return language === 'sk' ? sk : en;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
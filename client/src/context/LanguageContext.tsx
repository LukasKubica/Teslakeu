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

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('sk');

  useEffect(() => {
    // Check if there's a stored language preference, default to Slovak
    const storedLanguage = localStorage.getItem('language') as Language;
    if (storedLanguage && (storedLanguage === 'sk' || storedLanguage === 'en')) {
      setLanguage(storedLanguage);
    } else {
      // Set Slovak as default language
      setLanguage('sk');
      localStorage.setItem('language', 'sk');
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  // Translation helper function
  const t = (sk: string, en: string) => {
    return language === 'sk' ? sk : en;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
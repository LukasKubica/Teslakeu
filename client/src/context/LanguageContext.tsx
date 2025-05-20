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

// Simplified function to directly get the current language from localStorage
export function getCurrentLanguage(): Language {
  // Check browser storage
  const stored = localStorage.getItem('language');
  // Return stored value if valid, otherwise default to Slovak
  return (stored === 'en') ? 'en' : 'sk';
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Initialize with the correct language from localStorage
  const [language, setLanguage] = useState<Language>(getCurrentLanguage());

  useEffect(() => {
    // Initialize language preference from localStorage
    const storedLanguage = localStorage.getItem('language') as Language;
    if (storedLanguage && (storedLanguage === 'sk' || storedLanguage === 'en')) {
      setLanguage(storedLanguage);
    } else {
      // Set Slovak as default language
      localStorage.setItem('language', 'sk');
    }

    // Add a storage event listener to handle language changes from other tabs
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'language' && event.newValue) {
        if (event.newValue === 'sk' || event.newValue === 'en') {
          setLanguage(event.newValue as Language);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleSetLanguage = (lang: Language) => {
    localStorage.setItem('language', lang);
    setLanguage(lang);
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
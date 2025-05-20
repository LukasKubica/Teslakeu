import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  // Handle language change with direct manipulation
  const handleLanguageChange = (lang: 'sk' | 'en') => {
    if (lang !== language) {
      // Set in localStorage first
      localStorage.setItem('language', lang);
      
      // Then set in state
      setLanguage(lang);
      
      // Force reload to apply changes everywhere
      window.location.reload();
    }
  };

  return (
    <div className="fixed top-5 right-5 z-50">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-md border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex text-sm">
          <button
            onClick={() => handleLanguageChange('sk')}
            className={`px-3 py-1.5 font-medium transition-colors duration-200 ${
              language === 'sk' 
                ? 'bg-black text-white' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="Slovak language"
            aria-pressed={language === 'sk'}
          >
            SK
          </button>
          <div className="w-px bg-gray-200"></div>
          <button
            onClick={() => handleLanguageChange('en')}
            className={`px-3 py-1.5 font-medium transition-colors duration-200 ${
              language === 'en' 
                ? 'bg-black text-white' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="English language"
            aria-pressed={language === 'en'}
          >
            EN
          </button>
        </div>
      </div>
    </div>
  );
}
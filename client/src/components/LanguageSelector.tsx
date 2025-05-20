import React from "react";
import { getCurrentLanguage } from "@/context/LanguageContext";

export default function LanguageSelector() {
  // Get the current language directly from localStorage
  const currentLang = getCurrentLanguage();
  
  // Create a simple direct function that doesn't use context
  const switchLanguage = (lang: 'sk' | 'en') => {
    // Only process if we're changing languages
    if (lang !== currentLang) {
      // Set in localStorage
      localStorage.setItem('language', lang);
      // Force reload the page to apply changes everywhere
      window.location.reload();
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded border border-gray-200 shadow-sm">
        <div className="flex divide-x divide-gray-200">
          <button
            onClick={() => switchLanguage('sk')}
            className={`px-4 py-2 font-medium transition ${
              currentLang === 'sk' 
                ? 'bg-black text-white' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="Slovak language"
          >
            SK
          </button>
          <button
            onClick={() => switchLanguage('en')}
            className={`px-4 py-2 font-medium transition ${
              currentLang === 'en' 
                ? 'bg-black text-white' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="English language"
          >
            EN
          </button>
        </div>
      </div>
    </div>
  );
}
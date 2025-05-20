import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // Ensure component only renders client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle language change
  const changeLanguage = (lang: 'sk' | 'en') => {
    setLanguage(lang);
    // Force reload to ensure all components update their language
    window.location.reload();
  };

  if (!mounted) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex space-x-2 md:right-10">
      <button
        className={`w-10 h-10 text-sm font-medium rounded-full ${
          language === 'sk' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-70 backdrop-blur-sm'
        }`}
        onClick={() => changeLanguage('sk')}
        aria-label="Slovak language"
      >
        SK
      </button>
      <button
        className={`w-10 h-10 text-sm font-medium rounded-full ${
          language === 'en' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-70 backdrop-blur-sm'
        }`}
        onClick={() => changeLanguage('en')}
        aria-label="English language"
      >
        EN
      </button>
    </div>
  );
}
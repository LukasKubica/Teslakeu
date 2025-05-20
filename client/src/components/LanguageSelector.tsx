import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";
import { Globe } from "lucide-react";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // Ensure component only renders client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle language toggle
  const toggleLanguage = () => {
    const newLang = language === 'sk' ? 'en' : 'sk';
    setLanguage(newLang);
    // Force refresh the page to ensure all components use the new language
    window.location.reload();
  };

  if (!mounted) return null;

  return (
    <div className="fixed top-4 right-4 z-50 md:right-8">
      <button
        className="flex items-center bg-black text-white px-3 py-2 rounded shadow-md hover:bg-gray-800 transition-colors"
        onClick={toggleLanguage}
        aria-label="Toggle language"
      >
        <Globe className="h-4 w-4 mr-2" />
        <span className="text-xs font-semibold">{language === 'sk' ? 'SK' : 'EN'}</span>
      </button>
    </div>
  );
}
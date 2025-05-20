import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  
  const setLanguageToSlovak = () => {
    setLanguage('sk');
    document.cookie = "language=sk;path=/;max-age=31536000";
  };

  const setLanguageToEnglish = () => {
    setLanguage('en');
    document.cookie = "language=en;path=/;max-age=31536000";
  };

  // Check current language from context
  const isSlovak = language === 'sk';

  return (
    <div className="fixed bottom-5 left-5 z-50 flex space-x-0.5">
      <button 
        onClick={setLanguageToSlovak}
        className={`px-3 py-1 text-xs font-medium ${
          isSlovak 
            ? 'bg-black bg-opacity-80 text-white' 
            : 'bg-black bg-opacity-30 text-white hover:bg-opacity-50'
        }`}
      >
        SK
      </button>
      <button 
        onClick={setLanguageToEnglish}
        className={`px-3 py-1 text-xs font-medium ${
          !isSlovak 
            ? 'bg-black bg-opacity-80 text-white' 
            : 'bg-black bg-opacity-30 text-white hover:bg-opacity-50'
        }`}
      >
        EN
      </button>
    </div>
  );
}
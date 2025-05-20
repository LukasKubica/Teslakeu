export default function LanguageSelector() {
  // Simple direct JavaScript functions that don't rely on React state
  const setLanguageToSlovak = () => {
    document.cookie = "language=sk;path=/;max-age=31536000";
    window.location.href = window.location.pathname + "?lang=sk";
  };

  const setLanguageToEnglish = () => {
    document.cookie = "language=en;path=/;max-age=31536000";
    window.location.href = window.location.pathname + "?lang=en";
  };

  // Simple way to check current language
  const isSlovak = document.cookie.includes("language=sk") || 
    !document.cookie.includes("language=en");

  return (
    <div className="fixed top-5 right-5 z-50 flex space-x-1">
      <a 
        href="#" 
        onClick={(e) => { e.preventDefault(); setLanguageToSlovak(); }}
        className={`inline-block px-3 py-1 text-sm font-bold border ${
          isSlovak 
            ? 'bg-black text-white border-black' 
            : 'bg-white text-black border-gray-300 hover:border-black'
        }`}
      >
        SK
      </a>
      <a 
        href="#" 
        onClick={(e) => { e.preventDefault(); setLanguageToEnglish(); }}
        className={`inline-block px-3 py-1 text-sm font-bold border ${
          !isSlovak 
            ? 'bg-black text-white border-black' 
            : 'bg-white text-black border-gray-300 hover:border-black'
        }`}
      >
        EN
      </a>
    </div>
  );
}
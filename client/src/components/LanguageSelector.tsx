import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-50 flex space-x-2 md:right-10">
      <motion.button
        className={`w-8 h-8 text-xs font-medium rounded-sm ${
          language === 'sk' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-70 backdrop-blur-sm'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage('sk')}
        aria-label="Slovak language"
      >
        SK
      </motion.button>
      <motion.button
        className={`w-8 h-8 text-xs font-medium rounded-sm ${
          language === 'en' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-70 backdrop-blur-sm'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage('en')}
        aria-label="English language"
      >
        EN
      </motion.button>
    </div>
  );
}
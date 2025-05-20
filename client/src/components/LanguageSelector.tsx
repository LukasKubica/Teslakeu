import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-50 flex space-x-2">
      <motion.button
        className={`w-10 h-10 text-sm font-medium rounded-full ${
          language === 'sk' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-50 backdrop-blur-sm'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage('sk')}
        aria-label="Slovak language"
      >
        SK
      </motion.button>
      <motion.button
        className={`w-10 h-10 text-sm font-medium rounded-full ${
          language === 'en' 
            ? 'bg-black text-white' 
            : 'bg-white text-black bg-opacity-50 backdrop-blur-sm'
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
import { motion, useAnimation, MotionValue, useTransform, useScroll } from "framer-motion";
import { ChevronDown, MousePointer, Youtube, Instagram } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import WorkingBookingDialog from "./WorkingBookingDialog";

export default function HeroSection() {
  const { t, language } = useLanguage();
  const controls = useAnimation();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Parallax effect values
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  // Interactive elements state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  // Handle mouse move for parallax effect on title
  const handleMouseMove = (e: React.MouseEvent) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setMousePosition({ x: x / 50, y: y / 50 });
    }
  };

  useEffect(() => {
    controls.start({ opacity: 1, y: 0 });
  }, [controls]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('/img/stefan-lehner-jQSNiYd6oUM-unsplash.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.div 
        className="absolute inset-0 bg-black bg-opacity-40"
        style={{ opacity }}
      />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          transition={{ 
            duration: 0.8,
            type: "spring",
            stiffness: 100,
            damping: 20
          }}
          style={{ 
            y,
            x: mousePosition.x,
            rotateX: mousePosition.y / 10,
            rotateY: -mousePosition.x / 10,
          }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-white via-gray-300 to-white text-transparent bg-clip-text"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            {t("Zažite Elektrinu Na Plný Výkon", "Experience Electricity At Full Power")}
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {t(
              "Vyskúšajte Teslu Model 3 Performance v Bratislave", 
              "Try the Tesla Model 3 Performance in Bratislava"
            )}
          </motion.p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-2">
            <WorkingBookingDialog>
              <motion.button
                className="w-full sm:w-auto px-6 py-3 bg-white text-black font-medium rounded-sm hover:bg-opacity-90 transition duration-300 text-center"
                whileHover={{ scale: 1.05, backgroundColor: "#ffffff" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {t("REZERVOVAŤ", "BOOK NOW")}
              </motion.button>
            </WorkingBookingDialog>
            <motion.a
              href="#experience"
              className="w-full sm:w-auto px-6 py-3 bg-transparent border border-white text-white font-medium rounded-sm hover:bg-white hover:bg-opacity-10 transition duration-300 text-center"
              whileHover={{ scale: 1.05, borderColor: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              {t("PRESKÚMAŤ", "EXPLORE")}
            </motion.a>
          </div>
          
          <motion.div 
            className="mt-10 text-gray-300 flex items-center justify-center opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovering ? 0.7 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <MousePointer className="h-4 w-4 mr-2" />
            <span className="text-sm">{t("Pohybujte myšou pre interaktívny efekt", "Move your cursor for interactive effect")}</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Social Media Icons */}
      <div className="fixed bottom-5 right-5 z-50 flex space-x-2">
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-black bg-opacity-30 p-2 hover:bg-opacity-50 text-white transition-all duration-200"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a 
          href="https://youtube.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-black bg-opacity-30 p-2 hover:bg-opacity-50 text-white transition-all duration-200"
        >
          <Youtube className="h-4 w-4" />
        </a>
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.a
          href="#experience"
          className="text-white inline-block"
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5,
            ease: "easeInOut"
          }}
          whileHover={{ scale: 1.2 }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.a>
      </div>
    </section>
  );
}

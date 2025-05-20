import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import WorkingBookingDialog from "./WorkingBookingDialog";

export default function PricingSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Define pricing options specifically for Model 3 Performance
  const model3PricingOptions = [
    {
      id: "day_1",
      title: { sk: "1 Deň", en: "1 Day" },
      subtitle: { 
        sk: "Ideálne pre rýchlu testovaciu jazdu", 
        en: "Perfect for a quick test drive" 
      },
      price: "€200",
      period: { sk: "/deň", en: "/day" },
      features: [
        { sk: "24-hodinový prenájom", en: "24-hour rental" },
        { sk: "300 km v cene", en: "300 km included" },
        { sk: "Kompletné poistenie", en: "Comprehensive insurance" },
        { sk: "Bezplatné nabíjanie", en: "Free supercharging" },
        { sk: "24/7 cestná asistencia", en: "24/7 roadside assistance" }
      ],
      popular: false
    },
    {
      id: "days_2_3",
      title: { sk: "2-3 Dni", en: "2-3 Days" },
      subtitle: { 
        sk: "Dokonalý víkendový únik", 
        en: "The ultimate weekend getaway" 
      },
      price: "€150",
      period: { sk: "/deň", en: "/day" },
      features: [
        { sk: "2-3 dni prenájmu", en: "2-3 days rental" },
        { sk: "800 km v cene", en: "800 km included" },
        { sk: "Kompletné poistenie", en: "Comprehensive insurance" },
        { sk: "Bezplatné nabíjanie", en: "Free supercharging" },
        { sk: "24/7 cestná asistencia", en: "24/7 roadside assistance" },
        { sk: "Bezplatné doručenie v rámci Bratislavy", en: "Free delivery within Bratislava" }
      ],
      popular: true
    },
    {
      id: "days_3_7",
      title: { sk: "3-7 Dní", en: "3-7 Days" },
      subtitle: { 
        sk: "Predĺžený zážitok s Teslou", 
        en: "Extended Tesla experience" 
      },
      price: "€120",
      period: { sk: "/deň", en: "/day" },
      features: [
        { sk: "3-7 dní prenájmu", en: "3-7 days rental" },
        { sk: "1500 km v cene", en: "1500 km included" },
        { sk: "Kompletné poistenie", en: "Comprehensive insurance" },
        { sk: "Bezplatné nabíjanie", en: "Free supercharging" },
        { sk: "24/7 cestná asistencia", en: "24/7 roadside assistance" },
        { sk: "Bezplatné doručenie a vyzdvihnutie", en: "Free delivery & pickup" },
        { sk: "Tipy na výkonnostnú jazdu", en: "Performance driving tips" }
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gray-100" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-gray-800 via-black to-gray-800 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {t("Cenník Model 3 Performance", "Model 3 Performance Pricing")}
        </motion.h2>

        <motion.p
          className="text-gray-600 text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t(
            "Vyberte si balík prenájmu, ktorý vyhovuje vašim potrebám. Zažite čiernu Teslu Model 3 Performance s našimi cenami all-inclusive – žiadne skryté poplatky alebo prekvapenia. Všetky ceny sú uvedené vrátane DPH.",
            "Choose the rental package that fits your needs. Experience the black Tesla Model 3 Performance with our all-inclusive pricing – no hidden fees or surprises. All prices include VAT."
          )}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {model3PricingOptions.map((option, index) => (
            <motion.div
              key={option.id}
              className={`bg-white overflow-hidden shadow-lg ${
                option.popular
                  ? "border-2 border-black relative z-10"
                  : "border border-gray-200"
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`bg-black text-white p-6 text-center ${option.popular ? 'p-8 relative' : ''}`}>
                {option.popular && (
                  <div className="absolute top-0 right-0 bg-white text-black text-xs font-medium px-3 py-1">
                    {t("NAJPOPULÁRNEJŠIE", "MOST POPULAR")}
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">
                  {option.title[language]}
                </h3>
                <p className="opacity-80 text-sm mb-4">
                  {option.subtitle[language]}
                </p>
                <div className="text-3xl font-bold">
                  {option.price}
                  <span className="text-sm font-normal">{option.period[language]}</span>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-4 w-4 mt-1 mr-2 text-green-500" />
                      <span className="text-sm">
                        {feature[language]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <WorkingBookingDialog>
            <button
              className="px-12 py-4 bg-black text-white font-medium rounded-sm hover:bg-opacity-80 transition duration-300 text-center"
            >
              {t("REZERVOVAŤ TERAZ", "BOOK NOW")}
            </button>
          </BookingFormDialog>
        </motion.div>
      </div>
    </section>
  );
}

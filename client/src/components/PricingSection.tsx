import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PricingSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Define pricing options specifically for Model 3 Performance
  const model3PricingOptions = [
    {
      id: "day_trip",
      title: { sk: "Jednodňový Zážitok", en: "Day Experience" },
      subtitle: { 
        sk: "Ideálne pre rýchlu testovaciu jazdu", 
        en: "Perfect for a quick test drive" 
      },
      price: "€180",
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
      id: "weekend",
      title: { sk: "Víkendový Výkon", en: "Weekend Performance" },
      subtitle: { 
        sk: "Dokonalý víkendový únik", 
        en: "The ultimate weekend getaway" 
      },
      price: "€450",
      period: { sk: "/víkend", en: "/weekend" },
      features: [
        { sk: "3-dňový prenájom (Pia-Ne)", en: "3-day rental (Fri-Sun)" },
        { sk: "800 km v cene", en: "800 km included" },
        { sk: "Kompletné poistenie", en: "Comprehensive insurance" },
        { sk: "Bezplatné nabíjanie", en: "Free supercharging" },
        { sk: "24/7 cestná asistencia", en: "24/7 roadside assistance" },
        { sk: "Bezplatné doručenie v rámci Berlína", en: "Free delivery within Berlin" }
      ],
      popular: true
    },
    {
      id: "weekly",
      title: { sk: "Týždeň Výkonu", en: "Week of Power" },
      subtitle: { 
        sk: "Predĺžená jazda s vysokým výkonom", 
        en: "Extended high-performance drive" 
      },
      price: "€980",
      period: { sk: "/týždeň", en: "/week" },
      features: [
        { sk: "7-dňový prenájom", en: "7-day rental" },
        { sk: "2000 km v cene", en: "2000 km included" },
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
            "Vyberte si balík prenájmu, ktorý vyhovuje vašim potrebám. Zažite čiernu Teslu Model 3 Performance s našimi cenami all-inclusive – žiadne skryté poplatky alebo prekvapenia.",
            "Choose the rental package that fits your needs. Experience the black Tesla Model 3 Performance with our all-inclusive pricing – no hidden fees or surprises."
          )}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <a
                  href="#book-now"
                  className={`block text-center py-3 ${
                    option.popular
                      ? "bg-black text-white"
                      : "border border-black text-black hover:bg-black hover:text-white"
                  } font-medium rounded-sm transition duration-300`}
                >
                  {t("VYBRAŤ BALÍK", "SELECT PACKAGE")}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

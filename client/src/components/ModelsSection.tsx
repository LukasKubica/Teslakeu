import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Gauge, Clock, ShieldCheck, Car } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import TeslaModel3DViewer from "./TeslaModel3DViewer";

export default function ModelsSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Single model data for Tesla Model 3 Performance
  const modelData = {
    name: "Model 3 Performance",
    description: {
      sk: "Vysoko výkonný elektrický športový sedan so vzrušujúcim zrýchlením a ovládaním",
      en: "The high-performance electric sport sedan with thrilling acceleration and handling"
    },
    image: "https://images.unsplash.com/photo-1631191651949-e5537df885da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&h=700&q=90",
    specs: [
      { label: { sk: "Zrýchlenie", en: "Acceleration" }, value: "0-100 km/h in 3.3s" },
      { label: { sk: "Maximálna rýchlosť", en: "Top Speed" }, value: "261 km/h" },
      { label: { sk: "Dojazd", en: "Range" }, value: "547 km (WLTP)" },
      { label: { sk: "Výkon", en: "Power" }, value: "450+ hp (Dual Motor AWD)" }
    ],
    features: [
      { icon: "zap", text: { sk: "Dvojmotorový pohon všetkých kolies", en: "Dual Motor All-Wheel Drive" } },
      { icon: "performance", text: { sk: "Režim na pretekársku dráhu", en: "Track Mode" } },
      { icon: "interior", text: { sk: "Prémiový interiér", en: "Premium Interior" } },
      { icon: "wheels", text: { sk: "20\" Überturbine kolesá", en: "20\" Überturbine Wheels" } },
      { icon: "brakes", text: { sk: "Výkonné brzdy", en: "Performance Brakes" } },
      { icon: "spoiler", text: { sk: "Karbónový spojler", en: "Carbon Fiber Spoiler" } }
    ]
  };

  return (
    <section id="models" className="py-24 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-black via-gray-700 to-black text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {t("Dokonalý Stroj na Jazdu", "The Ultimate Driving Machine")}
        </motion.h2>

        <motion.p
          className="text-gray-600 text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t(
            "Zažite mimoriadnu Teslu Model 3 Performance v úžasnej čiernej farbe. Navrhnutá pre precíznu jazdu s okamžitým krútiacim momentom a schopnosťami na pretekársku dráhu.",
            "Experience the extraordinary Tesla Model 3 Performance in stunning black finish. Engineered for precision driving with instant torque and track-ready capabilities."
          )}
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-6">
              {modelData.name}
            </h3>
            <p className="text-gray-600 mb-8">
              {modelData.description[language]}
            </p>
            
            <div className="mb-8">
              <h4 className="text-xl font-bold mb-4">
                {t("Parametre", "Specifications")}
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <div className="grid grid-cols-2 gap-6">
                  {modelData.specs.map((spec, index) => (
                    <div key={index} className="border-l-4 border-black pl-4">
                      <p className="text-sm font-medium">{spec.label[language]}</p>
                      <p className="font-medium">{spec.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-md overflow-hidden shadow-lg bg-gray-50 mt-4 lg:mt-0">
                  <div className="h-64 lg:h-80 relative">
                    <TeslaModel3DViewer className="h-full" />
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                      {t("Interaktívny 3D model - otáčajte a približujte", "Interactive 3D model - rotate and zoom")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {modelData.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <span className="mt-1">{getFeatureIcon(feature.icon)}</span>
                  <span className="ml-2">
                    <span className="block text-sm">{feature.text[language]}</span>
                  </span>
                </li>
              ))}
            </ul>
            
            <a
              href="#book-now"
              className="inline-block px-8 py-3 bg-black text-white font-medium rounded-sm hover:bg-opacity-90 transition duration-300"
            >
              {t("REZERVOVAŤ TERAZ", "RESERVE NOW")}
            </a>
          </motion.div>
          
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-video rounded-sm overflow-hidden shadow-2xl">
              <div className="w-full h-full relative">
                <TeslaModel3DViewer className="h-full" />
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                  {t("Interaktívny 3D model - otáčajte a približujte", "Interactive 3D model - rotate and zoom")}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          className="bg-gray-100 p-8 md:p-12 rounded-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold mb-2 text-center">
            {t("Balík prenájmu zahŕňa", "Rental Package Includes")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center mt-8">
            <div>
              <div className="bg-white w-12 h-12 mx-auto rounded-sm flex items-center justify-center mb-2">
                <Zap className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                {t("Neobmedzené Nabíjanie", "Unlimited Supercharging")}
              </p>
            </div>
            <div>
              <div className="bg-white w-12 h-12 mx-auto rounded-sm flex items-center justify-center mb-2">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                {t("Plné Poistenie", "Full Insurance")}
              </p>
            </div>
            <div>
              <div className="bg-white w-12 h-12 mx-auto rounded-sm flex items-center justify-center mb-2">
                <Clock className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                {t("24/7 Podpora", "24/7 Support")}
              </p>
            </div>
            <div>
              <div className="bg-white w-12 h-12 mx-auto rounded-sm flex items-center justify-center mb-2">
                <Gauge className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                {t("500km Denne v Cene", "500km Included Daily")}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function getFeatureIcon(icon: string) {
  switch (icon) {
    case "zap":
      return <Zap className="h-4 w-4" />;
    case "performance":
      return <Gauge className="h-4 w-4" />;
    case "interior":
      return <Car className="h-4 w-4" />;
    case "wheels":
      return <Car className="h-4 w-4" />;
    case "brakes":
      return <Car className="h-4 w-4" />;
    case "spoiler":
      return <Car className="h-4 w-4" />;
    default:
      return <Car className="h-4 w-4" />;
  }
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Gauge, Timer, BatteryCharging, Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ExperienceSection() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="experience" className="py-24 bg-black text-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-white via-gray-400 to-white text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {t("Zážitok s Model 3 Performance", "The Model 3 Performance Experience")}
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t(
            "Tesla Model 3 Performance redefinuje, čím športový sedan môže byť. S ohromujúcim zrýchlením, precíznym ovládaním a minimalistickým luxusom poskytuje vzrušujúci zážitok z jazdy, ktorý nemá obdoby.",
            "The Tesla Model 3 Performance redefines what a sports sedan can be. With blistering acceleration, precision handling, and minimalist luxury, it delivers an exhilarating driving experience unlike any other."
          )}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          <motion.div
            className="bg-gray-900 p-8 rounded-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-white p-3 rounded-sm mr-4">
                <Zap className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-medium">
                {t("Ohromujúca Rýchlosť", "Blistering Speed")}
              </h3>
            </div>
            <p className="text-gray-400">
              {t(
                "0-100 km/h len za 3,3 sekundy. Zažite dych vyrážajúce zrýchlenie dvojmotorového pohonu všetkých kolies a výkonu 450+ koní.",
                "0-100 km/h in just 3.3 seconds. Experience the breathtaking acceleration of dual-motor AWD and 450+ horsepower."
              )}
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900 p-8 rounded-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-white p-3 rounded-sm mr-4">
                <Gauge className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-medium">
                {t("Track Mode", "Track Mode")}
              </h3>
            </div>
            <p className="text-gray-400">
              {t(
                "Špeciálne vyvinutý softvér, ktorý maximalizuje výkon na pretekárskej dráhe s nastaviteľnou kontrolou stability a distribúciou výkonu.",
                "Specially developed software that maximizes performance on the track with adjustable stability control and power distribution."
              )}
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900 p-8 rounded-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-white p-3 rounded-sm mr-4">
                <BatteryCharging className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-medium">
                {t("Neobmedzené Nabíjanie", "Unlimited Supercharging")}
              </h3>
            </div>
            <p className="text-gray-400">
              {t(
                "Nemusíte sa obávať o dojazd. Zahŕňame neobmedzený prístup k nabíjacej sieti Tesla Supercharger počas celého vášho prenájmu.",
                "Never worry about range. We include unlimited access to Tesla's Supercharger network throughout your rental."
              )}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white via-gray-400 to-white text-transparent bg-clip-text">
              {t("Prémiový All-Inclusive Zážitok", "Premium All-Inclusive Experience")}
            </h3>
            <p className="text-gray-400 mb-6">
              {t(
                "Náš prenájom Model 3 Performance prichádza so všetkým, čo potrebujete pre nezabudnuteľný zážitok. Od komplexného poistenia až po 24/7 podporu, mysleli sme na všetko, aby ste sa mohli sústrediť na radosť z jazdy.",
                "Our Model 3 Performance rental comes with everything you need for an unforgettable experience. From comprehensive insurance to 24/7 support, we've thought of everything so you can focus on enjoying the drive."
              )}
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-white p-3 rounded-sm mr-4">
                  <Timer className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">
                    {t("Flexibilné Doby Prenájmu", "Flexible Rental Periods")}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {t(
                      "Od jedného dňa po celý týždeň, vyberte si dobu prenájmu, ktorá vyhovuje vašim plánom.",
                      "From a single day to a full week, choose the rental period that fits your plans."
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white p-3 rounded-sm mr-4">
                  <Shield className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">
                    {t("Plné Poistné Krytie", "Full Insurance Coverage")}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {t(
                      "Jazdite s pokojom v duši s vedomím, že ste plne krytí našou komplexnou poistnou politikou.",
                      "Drive with peace of mind knowing you're fully covered by our comprehensive insurance policy."
                    )}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1620891549027-942faa8b4ed8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
              alt={t(
                "Interiér čiernej Tesla Model 3 Performance s minimalistickou palubnou doskou", 
                "Black Tesla Model 3 Performance interior with minimalist dashboard"
              )}
              className="w-full h-auto rounded-sm shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

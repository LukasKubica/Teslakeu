import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Gauge, Timer, BatteryCharging, Shield } from "lucide-react";

export default function ExperienceSection() {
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
          <span className="block">Zážitok s Model 3 Performance</span>
          <span className="text-xl font-medium mt-2 block">The Model 3 Performance Experience</span>
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="block mb-2">
            Tesla Model 3 Performance redefinuje, čím športový sedan môže byť. S ohromujúcim zrýchlením, 
            precíznym ovládaním a minimalistickým luxusom poskytuje vzrušujúci zážitok z jazdy, ktorý nemá obdoby.
          </span>
          <span className="block text-sm text-gray-500">
            The Tesla Model 3 Performance redefines what a sports sedan can be. With blistering acceleration, 
            precision handling, and minimalist luxury, it delivers an exhilarating driving experience unlike any other.
          </span>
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
                <span className="block">Ohromujúca Rýchlosť</span>
                <span className="text-xs text-gray-400">Blistering Speed</span>
              </h3>
            </div>
            <p className="text-gray-400">
              <span className="block mb-2">0-100 km/h len za 3,3 sekundy. Zažite dych vyrážajúce zrýchlenie dvojmotorového pohonu všetkých kolies a výkonu 450+ koní.</span>
              <span className="block text-sm text-gray-500">0-100 km/h in just 3.3 seconds. Experience the breathtaking acceleration of dual-motor AWD and 450+ horsepower.</span>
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
                <span className="block">Track Mode</span>
                <span className="text-xs text-gray-400">Track Mode</span>
              </h3>
            </div>
            <p className="text-gray-400">
              <span className="block mb-2">Špeciálne vyvinutý softvér, ktorý maximalizuje výkon na pretekárskej dráhe s nastaviteľnou kontrolou stability a distribúciou výkonu.</span>
              <span className="block text-sm text-gray-500">Specially developed software that maximizes performance on the track with adjustable stability control and power distribution.</span>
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
                <span className="block">Neobmedzené Nabíjanie</span>
                <span className="text-xs text-gray-400">Unlimited Supercharging</span>
              </h3>
            </div>
            <p className="text-gray-400">
              <span className="block mb-2">Nemusíte sa obávať o dojazd. Zahŕňame neobmedzený prístup k nabíjacej sieti Tesla Supercharger počas celého vášho prenájmu.</span>
              <span className="block text-sm text-gray-500">Never worry about range. We include unlimited access to Tesla's Supercharger network throughout your rental.</span>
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
              <span className="block">Prémiový All-Inclusive Zážitok</span>
              <span className="text-lg font-medium mt-1">Premium All-Inclusive Experience</span>
            </h3>
            <p className="text-gray-400 mb-6">
              <span className="block mb-2">
                Náš prenájom Model 3 Performance prichádza so všetkým, čo potrebujete pre nezabudnuteľný zážitok. 
                Od komplexného poistenia až po 24/7 podporu, mysleli sme na všetko, aby ste sa mohli sústrediť na radosť z jazdy.
              </span>
              <span className="block text-sm text-gray-500">
                Our Model 3 Performance rental comes with everything you need for an unforgettable experience. 
                From comprehensive insurance to 24/7 support, we've thought of everything so you can focus on enjoying the drive.
              </span>
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-white p-3 rounded-sm mr-4">
                  <Timer className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">
                    <span className="block">Flexibilné Doby Prenájmu</span>
                    <span className="text-xs text-gray-500">Flexible Rental Periods</span>
                  </h4>
                  <p className="text-sm text-gray-400">
                    <span className="block mb-1">Od jedného dňa po celý týždeň, vyberte si dobu prenájmu, ktorá vyhovuje vašim plánom.</span>
                    <span className="text-xs text-gray-500">From a single day to a full week, choose the rental period that fits your plans.</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white p-3 rounded-sm mr-4">
                  <Shield className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">
                    <span className="block">Plné Poistné Krytie</span>
                    <span className="text-xs text-gray-500">Full Insurance Coverage</span>
                  </h4>
                  <p className="text-sm text-gray-400">
                    <span className="block mb-1">Jazdite s pokojom v duši s vedomím, že ste plne krytí našou komplexnou poistnou politikou.</span>
                    <span className="text-xs text-gray-500">Drive with peace of mind knowing you're fully covered by our comprehensive insurance policy.</span>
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
              alt="Black Tesla Model 3 Performance interior with minimalist dashboard"
              className="w-full h-auto rounded-sm shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

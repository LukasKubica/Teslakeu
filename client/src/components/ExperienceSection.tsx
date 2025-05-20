import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bolt, Car, BatteryCharging } from "lucide-react";

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="experience" className="py-20 bg-gray-100" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          The TeslaK Experience
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-semibold mb-4">
              Experience the Future of Driving
            </h3>
            <p className="text-gray-500 mb-6">
              At TeslaK, we believe everyone deserves to experience the thrill
              of driving a Tesla. Our premium rental service gives you access to
              the most innovative vehicles on the road today.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-white p-3 rounded-full shadow-md mr-4">
                  <Bolt className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Instant Acceleration</h4>
                  <p className="text-sm text-gray-500">
                    Feel the thrill of Tesla's instant torque and responsiveness.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white p-3 rounded-full shadow-md mr-4">
                  <Car className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Autopilot Experience</h4>
                  <p className="text-sm text-gray-500">
                    Test the future of driving with Tesla's advanced driver
                    assistance.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white p-3 rounded-full shadow-md mr-4">
                  <BatteryCharging className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Free Supercharging</h4>
                  <p className="text-sm text-gray-500">
                    Access to Tesla's Supercharger network included with every
                    rental.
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
              src="https://images.unsplash.com/photo-1551829142-d9b8cf2c9232?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
              alt="Tesla interior with minimalist dashboard"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

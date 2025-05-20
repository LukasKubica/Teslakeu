import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { models } from "@/lib/data";
import { Bolt, TrafficCone, Car } from "lucide-react";

export default function ModelsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="models" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          Our Fleet
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {models.map((model, index) => (
            <motion.div
              key={model.id}
              className="rounded-lg overflow-hidden shadow-lg group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-60 object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent py-4 px-4">
                  <h3 className="text-white text-xl font-semibold">
                    {model.name}
                  </h3>
                  <p className="text-gray-300 text-sm">{model.performance}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">{model.price}</span>
                  <span className="text-sm text-gray-500">
                    {model.included}
                  </span>
                </div>
                <ul className="text-sm text-gray-500 mb-4">
                  {model.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center mb-2">
                      {getFeatureIcon(feature.icon)}
                      <span className="ml-2">{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#book-now"
                  className="block text-center py-2 border border-black text-black font-semibold rounded hover:bg-black hover:text-white transition duration-300"
                >
                  RESERVE
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getFeatureIcon(icon: string) {
  switch (icon) {
    case "bolt":
      return <Bolt className="h-4 w-4" />;
    case "road":
      return <TrafficCone className="h-4 w-4" />;
    case "car":
      return <Car className="h-4 w-4" />;
    default:
      return <Car className="h-4 w-4" />;
  }
}

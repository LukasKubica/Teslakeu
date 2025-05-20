import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { pricingOptions } from "@/lib/data";
import { Check } from "lucide-react";

export default function PricingSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="pricing" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          Simple & Transparent Pricing
        </motion.h2>

        <motion.p
          className="text-gray-500 text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Choose the rental option that suits your needs best. All of our
          packages include insurance, free supercharging, and 24/7 roadside
          assistance.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingOptions.map((option, index) => (
            <motion.div
              key={option.id}
              className={`rounded-lg shadow-lg overflow-hidden ${
                option.popular
                  ? "transform md:scale-105 z-10"
                  : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`bg-black text-white p-6 text-center ${option.popular ? 'p-8 relative' : ''}`}>
                {option.popular && (
                  <div className="absolute top-0 right-0 bg-white text-black text-xs font-bold px-3 py-1">
                    POPULAR
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{option.title}</h3>
                <p className="opacity-80 text-sm mb-4">{option.subtitle}</p>
                <div className="text-3xl font-bold">
                  {option.price}
                  <span className="text-sm font-normal">{option.period}</span>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 mr-2 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#book-now"
                  className={`block text-center py-3 ${
                    option.popular
                      ? "bg-black text-white"
                      : "border border-black text-black hover:bg-black hover:text-white"
                  } font-semibold rounded transition duration-300`}
                >
                  SELECT
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

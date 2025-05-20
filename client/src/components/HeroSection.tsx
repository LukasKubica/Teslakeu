import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wide">
            Experience Electric Performance
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto font-light">
            Premium Tesla rentals for those who demand excellence
          </p>
          <div className="space-x-4">
            <a
              href="#book-now"
              className="inline-block px-8 py-3 bg-white text-black font-semibold rounded hover:bg-opacity-90 transition duration-300"
            >
              BOOK NOW
            </a>
            <a
              href="#models"
              className="inline-block px-8 py-3 bg-transparent border border-white text-white font-semibold rounded hover:bg-white hover:bg-opacity-10 transition duration-300"
            >
              EXPLORE
            </a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.a
          href="#models"
          className="text-white inline-block"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.a>
      </div>
    </section>
  );
}

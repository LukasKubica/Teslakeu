import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1631191651949-e5537df885da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200&q=90')",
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
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-white via-gray-300 to-white text-transparent bg-clip-text">
            Zažite Elektrickú Výkonnosť
            <span className="block text-2xl md:text-3xl mt-2 from-gray-300 to-white bg-gradient-to-r bg-clip-text">
              Experience Electric Performance
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto font-light">
            <span className="block mb-1">Objavte Teslu Model 3 Performance v Berlíne</span>
            <span className="block text-gray-300 text-lg md:text-xl">Unleash the Tesla Model 3 Performance in Berlin</span>
          </p>
          <div className="space-x-4">
            <a
              href="#book-now"
              className="inline-block px-8 py-3 bg-white text-black font-medium rounded-sm hover:bg-opacity-90 transition duration-300"
            >
              REZERVOVAŤ
            </a>
            <a
              href="#experience"
              className="inline-block px-8 py-3 bg-transparent border border-white text-white font-medium rounded-sm hover:bg-white hover:bg-opacity-10 transition duration-300"
            >
              PRESKÚMAŤ
            </a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <motion.a
          href="#experience"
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

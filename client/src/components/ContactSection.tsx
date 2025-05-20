import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import BookingForm from "./BookingForm";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="book-now" className="py-24 bg-black text-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t("Pripravení zažiť Model 3 Performance?", "Ready to Experience the Model 3 Performance?")}
            </h2>
            <p className="text-gray-400 mb-8">
              {t(
                "Rezervujte si čiernu Teslu Model 3 Performance ešte dnes. Náš tím vás bude kontaktovať do 24 hodín, aby potvrdil vašu rezerváciu a poskytol ďalšie podrobnosti.",
                "Reserve your black Tesla Model 3 Performance today. Our team will contact you within 24 hours to confirm your reservation and provide further details."
              )}
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-medium mb-4">
                  {t("Kontaktné Informácie", "Contact Information")}
                </h3>
                <p className="flex items-center text-gray-400 mb-3">
                  <MapPin className="h-5 w-5 mr-3" />
                  Hauptstraße 17, 10117 Berlin, Germany
                </p>
                <p className="flex items-center text-gray-400 mb-3">
                  <Phone className="h-5 w-5 mr-3" />
                  +49 30 1234 5678
                </p>
                <p className="flex items-center text-gray-400">
                  <Mail className="h-5 w-5 mr-3" />
                  info@teslak.eu
                </p>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-4">
                  {t("Otváracie Hodiny", "Hours of Operation")}
                </h3>
                <p className="text-gray-400 mb-2">
                  {t("Pondelok - Piatok: 9:00 - 19:00", "Monday - Friday: 9:00 AM - 7:00 PM")}
                </p>
                <p className="text-gray-400">
                  {t("Sobota - Nedeľa: 10:00 - 17:00", "Saturday - Sunday: 10:00 AM - 5:00 PM")}
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-xl font-medium mb-4">
                  {t("Sledujte Nás", "Follow Us")}
                </h3>
                <div className="flex space-x-5">
                  <a
                    href="#"
                    className="text-white hover:text-gray-400 transition duration-300"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-gray-400 transition duration-300"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-gray-400 transition duration-300"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <BookingForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

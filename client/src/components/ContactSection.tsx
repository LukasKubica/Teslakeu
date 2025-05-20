import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import BookingForm from "./BookingForm";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="book-now" className="py-20 bg-black text-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience Tesla?
            </h2>
            <p className="text-gray-400 mb-8">
              Fill out the form and our team will get back to you within 24
              hours to confirm your reservation.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Contact Information
                </h3>
                <p className="flex items-center text-gray-400 mb-2">
                  <MapPin className="h-5 w-5 mr-3" />
                  Hauptstraße 17, 10117 Berlin, Germany
                </p>
                <p className="flex items-center text-gray-400 mb-2">
                  <Phone className="h-5 w-5 mr-3" />
                  +49 30 1234 5678
                </p>
                <p className="flex items-center text-gray-400">
                  <Mail className="h-5 w-5 mr-3" />
                  info@teslak.eu
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Hours of Operation
                </h3>
                <p className="text-gray-400 mb-2">
                  Monday - Friday: 9:00 AM - 7:00 PM
                </p>
                <p className="text-gray-400">
                  Saturday - Sunday: 10:00 AM - 5:00 PM
                </p>
              </div>

              <div className="flex space-x-4">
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

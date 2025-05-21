import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import teslakLogo from "../assets/teslak-logo-no-bg.png";
import ContactFormDialog from "./ContactFormDialog";
import BookingFormDialog from "./BookingFormDialog";

export default function Navbar() {
  const { t, language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll event to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 top-0 transition-all duration-300 ${
        scrolled ? "bg-white bg-opacity-90 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4 md:flex md:justify-between md:items-center">
        <div className="flex justify-between items-center">
          <a
            href="#"
            className={`flex items-center ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            <div className="h-8 text-3xl font-bold tracking-tighter flex items-baseline">
              {scrolled ? (
                <span className="text-black">TESLAK</span>
              ) : (
                <span className="text-white">TESLAK</span>
              )}
            </div>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden focus:outline-none"
          >
            {mobileMenuOpen ? (
              <X className={`h-6 w-6 ${scrolled ? "text-black" : "text-white"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${scrolled ? "text-black" : "text-white"}`} />
            )}
          </button>
        </div>

        <div
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } md:flex md:items-center pt-4 md:pt-0 ${
            mobileMenuOpen && !scrolled ? "bg-black bg-opacity-70 backdrop-blur-sm p-4 rounded-lg mt-2" : ""
          }`}
        >
          <ul className="md:flex space-y-4 md:space-y-0 md:space-x-8 mt-4 md:mt-0 text-center">
            <li>
              <a
                href="#models"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("MODEL 3", "MODEL 3")}
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("ZÁŽITOK", "EXPERIENCE")}
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("CENNÍK", "PRICING")}
              </a>
            </li>
            <li>
              <a
                href="#gift-cards"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("DARČEKOVÉ KARTY", "GIFT CARDS")}
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("FAQ", "FAQ")}
              </a>
            </li>

            <li>
              <ContactFormDialog>
                <button
                  className={`text-sm hover:text-gray-500 transition duration-300 ${
                    scrolled ? "text-black" : "text-white"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("KONTAKT", "CONTACT")}
                </button>
              </ContactFormDialog>
            </li>
          </ul>
          <div className="flex justify-center md:justify-start">
            <BookingFormDialog>
              <button
                className={`inline-block mt-4 md:mt-0 md:ml-8 px-6 py-2 ${
                  scrolled 
                    ? "bg-black text-white" 
                    : "bg-white text-black"
                } text-sm font-medium rounded-sm hover:bg-opacity-90 transition duration-300`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("REZERVOVAŤ", "BOOK NOW")}
              </button>
            </BookingFormDialog>
          </div>
        </div>
      </nav>
    </header>
  );
}

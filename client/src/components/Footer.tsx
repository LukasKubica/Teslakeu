import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin 
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-black text-white pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-medium mb-4">TeslaK<span className="text-sm">.eu</span></h4>
            <p className="text-gray-400 text-sm">
              {t(
                "Prémiový prenájom Tesla Model 3 Performance v Bratislave. Zažite elektrický výkon v jeho najlepšej forme.",
                "Premium Tesla Model 3 Performance rental in Bratislava. Experience electric performance at its finest."
              )}
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">{t("Navigácia", "Navigation")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  {t("Domov", "Home")}
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors duration-300">
                  {t("Zážitok", "Experience")}
                </a>
              </li>
              <li>
                <a href="#model" className="hover:text-white transition-colors duration-300">
                  {t("Model", "Model")}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors duration-300">
                  {t("Cenník", "Pricing")}
                </a>
              </li>
              <li>
                <a href="#book-now" className="hover:text-white transition-colors duration-300">
                  {t("Rezervácia", "Book Now")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">{t("Kontakt", "Contact")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mt-1 mr-2" />
                <span>Vajnorská 135, 83104 Bratislava</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span>+421 908 806 486</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span>info@teslak.eu</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">{t("Otváracie Hodiny", "Opening Hours")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                {t("Pondelok - Piatok:", "Monday - Friday:")} <span className="font-medium">9:00 - 19:00</span>
              </li>
              <li>
                {t("Sobota:", "Saturday:")} <span className="font-medium">10:00 - 17:00</span>
              </li>
              <li>
                {t("Nedeľa:", "Sunday:")} <span className="font-medium">10:00 - 15:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4 md:mb-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} TeslaK.eu. {t("Všetky práva vyhradené.", "All rights reserved.")}
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#faq" className="text-gray-500 hover:text-white transition duration-300">
                FAQ
              </a>
              <span className="text-gray-700">|</span>
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  window.open('/terms.pdf', '_blank');
                }}
                className="text-gray-500 hover:text-white transition duration-300"
              >
                {t("Podmienky prenájmu", "Terms & Conditions")}
              </a>
              <span className="text-gray-700">|</span>
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  window.open('/privacy.pdf', '_blank');
                }}
                className="text-gray-500 hover:text-white transition duration-300"
              >
                {t("Ochrana osobných údajov", "Privacy Policy")}
              </a>
            </div>
          </div>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-gray-500 hover:text-white transition duration-300"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition duration-300"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition duration-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
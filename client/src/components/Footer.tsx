import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin 
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-medium mb-4">TeslaK<span className="text-sm">.eu</span></h4>
            <p className="text-gray-400 text-sm">
              Premium Tesla Model 3 Performance rental in Berlin. Experience electric performance at its finest.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#models" className="hover:text-white transition duration-300">
                  Model 3 Performance
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition duration-300">
                  The Experience
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition duration-300">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#book-now" className="hover:text-white transition duration-300">
                  Reserve Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Information</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition duration-300">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-300">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mt-1 mr-2" />
                <span>Hauptstraße 17, 10117 Berlin, Germany</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span>+49 30 1234 5678</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span>info@teslak.eu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} TeslaK.eu. All rights reserved.
          </p>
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
              <Twitter className="h-4 w-4" />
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

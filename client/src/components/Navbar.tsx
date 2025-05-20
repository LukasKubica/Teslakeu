import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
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
            className={`text-2xl font-medium tracking-tight ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            TESLAK<span className="text-sm">.eu</span>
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
          } md:flex md:items-center pt-4 md:pt-0`}
        >
          <ul className="md:flex space-y-4 md:space-y-0 md:space-x-8 mt-4 md:mt-0">
            <li>
              <a
                href="#models"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="block md:inline">MODEL 3</span>
                <span className="text-xs text-gray-400 md:hidden">Model 3</span>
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
                <span className="block md:inline">ZÁŽITOK</span>
                <span className="text-xs text-gray-400 md:hidden">Experience</span>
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
                <span className="block md:inline">CENNÍK</span>
                <span className="text-xs text-gray-400 md:hidden">Pricing</span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`text-sm hover:text-gray-500 transition duration-300 ${
                  scrolled ? "text-black" : "text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="block md:inline">KONTAKT</span>
                <span className="text-xs text-gray-400 md:hidden">Contact</span>
              </a>
            </li>
          </ul>
          <a
            href="#book-now"
            className={`inline-block mt-4 md:mt-0 md:ml-8 px-6 py-2 ${
              scrolled 
                ? "bg-black text-white" 
                : "bg-white text-black"
            } text-sm font-medium rounded-sm hover:bg-opacity-90 transition duration-300`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="block md:inline">REZERVOVAŤ</span>
            <span className="text-xs md:hidden block">Book Now</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

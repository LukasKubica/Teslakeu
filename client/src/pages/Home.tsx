import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ModelsSection from "@/components/ModelsSection";
import ExperienceSection from "@/components/ExperienceSection";
import PricingSection from "@/components/PricingSection";
import GiftCardSection from "@/components/GiftCardSection";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import BackToTopButton from "../components/BackToTopButton";
import { useEffect } from "react";

export default function Home() {
  // Add scroll behavior for smooth scrolling
  useEffect(() => {
    // Smooth scroll for navigation links
    const handleSmoothScroll = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "A") {
        const href = target.getAttribute("href");
        if (href?.startsWith("#")) {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            window.scrollTo({
              top: element.getBoundingClientRect().top + window.scrollY - 80,
              behavior: "smooth",
            });
          }
        }
      }
    };

    document.addEventListener("click", handleSmoothScroll);

    // Clean up event listener on unmount
    return () => {
      document.removeEventListener("click", handleSmoothScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ModelsSection />
      <ExperienceSection />
      <PricingSection />
      <GiftCardSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <BackToTopButton />
    </div>
  );
}

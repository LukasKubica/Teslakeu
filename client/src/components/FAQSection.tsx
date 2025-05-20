import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // FAQ data with both languages
  const faqs = [
    {
      question: {
        sk: "Aký je minimálny vek pre prenájom?",
        en: "What is the minimum age for rental?"
      },
      answer: {
        sk: "Pre prenájom Tesla Model 3 Performance musíte mať minimálne 21 rokov a platný vodičský preukaz aspoň 2 roky.",
        en: "To rent the Tesla Model 3 Performance, you must be at least 21 years old and have a valid driver's license for at least 2 years."
      }
    },
    {
      question: {
        sk: "Aká je výška depozitu?",
        en: "What is the deposit amount?"
      },
      answer: {
        sk: "Vyžadujeme vratný depozit vo výške €400, ktorý bude vrátený po vrátení vozidla v pôvodnom stave.",
        en: "We require a refundable deposit of €400, which will be returned after the vehicle is returned in its original condition."
      }
    },
    {
      question: {
        sk: "Koľko kilometrov je zahrnutých v cene prenájmu?",
        en: "How many kilometers are included in the rental price?"
      },
      answer: {
        sk: "Dennú ponuka zahŕňa 300 km denne, 2-3 dňový balík zahŕňa 800 km celkovo a 3-7 dňový balík zahŕňa 1500 km celkovo. Ďalšie kilometre sú spoplatnené sumou €0,30 za kilometer.",
        en: "The daily package includes 300 km per day, the 2-3 day package includes 800 km total, and the 3-7 day package includes 1500 km total. Additional kilometers are charged at €0.30 per kilometer."
      }
    },
    {
      question: {
        sk: "Je nabíjanie zahrnuté v cene prenájmu?",
        en: "Is charging included in the rental price?"
      },
      answer: {
        sk: "Áno, neobmedzené nabíjanie na Superchargeroch Tesla je zahrnuté v cene prenájmu. Na iných nabíjacích staniciach môžu platiť iné poplatky.",
        en: "Yes, unlimited charging at Tesla Superchargers is included in the rental price. Other charging stations may have different fees."
      }
    },
    {
      question: {
        sk: "Čo ak nemám skúsenosti s elektrickými vozidlami?",
        en: "What if I have no experience with electric vehicles?"
      },
      answer: {
        sk: "Nebojte sa! Pred odovzdaním vozidla vám poskytneme kompletnú inštruktáž o používaní Tesly, nabíjaní a všetkých jej funkciách.",
        en: "Don't worry! Before handing over the vehicle, we'll provide you with complete instructions on using the Tesla, charging, and all its features."
      }
    },
    {
      question: {
        sk: "Môžem prenajatú Teslu vziať do zahraničia?",
        en: "Can I take the rented Tesla abroad?"
      },
      answer: {
        sk: "Áno, môžete cestovať do väčšiny európskych krajín. Je potrebné nás vopred informovať. Pre cesty do určitých krajín môžu platiť dodatočné poplatky alebo obmedzenia.",
        en: "Yes, you can travel to most European countries. Prior notification is required. Additional fees or restrictions may apply for travel to certain countries."
      }
    },
    {
      question: {
        sk: "Čo zahŕňa poistenie?",
        en: "What does the insurance cover?"
      },
      answer: {
        sk: "Naše poistenie zahŕňa komplexné krytie s maximálnou spoluúčasťou €500 v prípade nehody. Zahŕňa poistenie zodpovednosti za škodu, krytie škôd pri nehodách a krytie krádeže.",
        en: "Our insurance includes comprehensive coverage with a maximum deductible of €500 in case of an accident. It includes liability insurance, accident damage coverage, and theft protection."
      }
    },
    {
      question: {
        sk: "Ako funguje proces vyzdvihnutia a vrátenia?",
        en: "How does the pickup and return process work?"
      },
      answer: {
        sk: "Vyzdvihnutie a vrátenie sa uskutočňuje na našej adrese v Bratislave. Pre dlhodobé prenájmy (3+ dni) ponúkame bezplatné doručenie v rámci Bratislavy. Doručenie mimo Bratislavy je k dispozícii za príplatok.",
        en: "Pickup and return take place at our location in Bratislava. For longer rentals (3+ days), we offer free delivery within Bratislava. Delivery outside Bratislava is available for an additional fee."
      }
    },
    {
      question: {
        sk: "Čo sa stane, ak sa Tesla počas prenájmu pokazí?",
        en: "What happens if the Tesla breaks down during the rental?"
      },
      answer: {
        sk: "Poskytujeme 24/7 cestnú asistenciu. V prípade poruchy nás okamžite kontaktujte a zabezpečíme pomoc alebo náhradné vozidlo, ak je to potrebné.",
        en: "We provide 24/7 roadside assistance. In case of a breakdown, contact us immediately, and we will arrange assistance or a replacement vehicle if necessary."
      }
    },
    {
      question: {
        sk: "Aké platobné metódy akceptujete?",
        en: "What payment methods do you accept?"
      },
      answer: {
        sk: "Akceptujeme kreditné/debetné karty (Visa, Mastercard), PayPal a bankové prevody. Hotovostné platby akceptujeme len po predchádzajúcej dohode.",
        en: "We accept credit/debit cards (Visa, Mastercard), PayPal, and bank transfers. Cash payments are only accepted by prior arrangement."
      }
    }
  ];

  // Component for the custom FAQ accordion
  const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <div className="border rounded-sm overflow-hidden bg-white shadow-sm transition-all duration-200">
        <button
          className={`w-full p-4 text-left font-medium flex justify-between items-center ${isOpen ? 'bg-gray-50' : 'bg-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{question}</span>
          <ChevronDown className={`transform transition-transform duration-200 h-4 w-4 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div
          className={`overflow-hidden transition-all duration-200 ${
            isOpen ? 'max-h-96 p-4 border-t' : 'max-h-0'
          }`}
        >
          <p className="text-gray-600">{answer}</p>
        </div>
      </div>
    );
  };

  return (
    <section id="faq" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-gray-800 via-black to-gray-800 text-transparent bg-clip-text">
            {t("Často Kladené Otázky", "Frequently Asked Questions")}
          </h2>
          
          <p className="text-gray-600 text-center mb-12">
            {t(
              "Nájdite odpovede na najčastejšie otázky o prenájme Model 3 Performance",
              "Find answers to the most common questions about renting the Model 3 Performance"
            )}
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <FaqItem
                  question={faq.question[language]}
                  answer={faq.answer[language]}
                />
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p className="text-gray-600 mb-4">
              {t(
                "Máte ďalšie otázky? Neváhajte nás kontaktovať.",
                "Have more questions? Don't hesitate to contact us."
              )}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
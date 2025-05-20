import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // FAQ items with both Slovak and English translations
  const faqItems = [
    {
      question: {
        sk: "Aké sú požiadavky na prenájom Tesla Model 3 Performance?",
        en: "What are the requirements to rent a Tesla Model 3 Performance?"
      },
      answer: {
        sk: "Pre prenájom Tesla Model 3 Performance musíte mať minimálne 21 rokov, vlastniť platný vodičský preukaz minimálne 2 roky a platnú kreditnú alebo debetnú kartu pre blokovanie zálohy. Pri prevzatí vozidla je potrebné predložiť občiansky preukaz alebo pas a vodičský preukaz.",
        en: "To rent a Tesla Model 3 Performance, you must be at least 21 years old, have held a valid driver's license for at least 2 years, and have a valid credit or debit card for the security deposit. You'll need to present your ID or passport and driver's license when picking up the vehicle."
      }
    },
    {
      question: {
        sk: "Je v cene prenájmu zahrnuté nabíjanie?",
        en: "Is charging included in the rental price?"
      },
      answer: {
        sk: "Áno, v cene prenájmu je zahrnuté neobmedzené nabíjanie v sieti Tesla Supercharger. Vozidlo vám odovzdáme s minimálne 90% batériou a očakávame, že ho vrátite s minimálne 50% nabitím.",
        en: "Yes, unlimited charging at Tesla Supercharger network is included in the rental price. We provide the vehicle with at least 90% battery, and we expect it to be returned with a minimum of 50% charge."
      }
    },
    {
      question: {
        sk: "Aká je výška vratnej zálohy a kedy mi bude vrátená?",
        en: "What is the refundable deposit amount and when will it be returned?"
      },
      answer: {
        sk: "Vratná záloha je 400€, ktorá bude blokovaná na vašej platobnej karte pri prevzatí vozidla. Záloha vám bude vrátená v plnej výške do 7 pracovných dní po vrátení vozidla bez poškodenia a v dohodnutom stave.",
        en: "The refundable deposit is €400, which will be held on your payment card when you pick up the vehicle. The deposit will be fully refunded within 7 business days after returning the vehicle without damage and in the agreed condition."
      }
    },
    {
      question: {
        sk: "Kde a ako prebieha vyzdvihnutie a vrátenie vozidla?",
        en: "Where and how does vehicle pickup and return work?"
      },
      answer: {
        sk: "Štandardné miesto vyzdvihnutia a vrátenia je v Bratislave. Presné miesto bude dohodnuté po potvrdení rezervácie. Na požiadanie vieme zabezpečiť doručenie vozidla na vašu adresu v Bratislave bez príplatku, alebo mimo Bratislavy za dodatočný poplatok podľa vzdialenosti.",
        en: "The standard pickup and return location is in Bratislava. The exact location will be agreed upon after confirming the reservation. Upon request, we can deliver the vehicle to your address in Bratislava at no extra charge, or outside Bratislava for an additional fee based on distance."
      }
    },
    {
      question: {
        sk: "Môžem s vozidlom cestovať do zahraničia?",
        en: "Can I travel abroad with the vehicle?"
      },
      answer: {
        sk: "Áno, s vozidlom môžete cestovať do krajín EÚ. Cestovanie mimo EÚ vyžaduje predchádzajúci písomný súhlas. Pred cestou do zahraničia nás, prosím, informujte o vašich plánoch.",
        en: "Yes, you can travel to EU countries with the vehicle. Travel outside the EU requires prior written consent. Please inform us of your plans before traveling abroad."
      }
    },
    {
      question: {
        sk: "Je vozidlo plne poistené?",
        en: "Is the vehicle fully insured?"
      },
      answer: {
        sk: "Áno, vozidlo je plne poistené vrátane havarijného poistenia a povinného zmluvného poistenia. V prípade poškodenia vozidla je nájomca zodpovedný za spoluúčasť vo výške 400€ (pokrytá zálohou). Poistenie pokrýva škody spôsobené nehodou, krádežou alebo vandalizmom.",
        en: "Yes, the vehicle is fully insured, including comprehensive and liability insurance. In case of vehicle damage, the renter is responsible for a deductible of €400 (covered by the deposit). The insurance covers damages caused by accidents, theft, or vandalism."
      }
    },
    {
      question: {
        sk: "Aký je denný limit kilometrov a aký je poplatok za nadmerné kilometre?",
        en: "What is the daily mileage limit and what is the fee for excess kilometers?"
      },
      answer: {
        sk: "Pre 1-dňový prenájom platí limit 300 km, pre 2-3 dňový prenájom 800 km a pre 3-7 dňový prenájom 1500 km. Za každý kilometer nad limit sa účtuje poplatok 0,30€. Pre dlhodobé prenájmy ponúkame individuálne podmienky a zvýhodnené sadzby.",
        en: "For 1-day rentals, the limit is 300 km, for 2-3 day rentals 800 km, and for 3-7 day rentals 1500 km. Each kilometer over the limit is charged at €0.30. For long-term rentals, we offer individual terms and preferential rates."
      }
    },
    {
      question: {
        sk: "Môžem rezerváciu zrušiť a za akých podmienok?",
        en: "Can I cancel my reservation and under what conditions?"
      },
      answer: {
        sk: "Rezerváciu môžete zrušiť bezplatne do 72 hodín pred plánovaným vyzdvihnutím. Pri zrušení 24-72 hodín pred vyzdvihnutím účtujeme storno poplatok 50% z ceny prenájmu. Pri zrušení menej ako 24 hodín pred vyzdvihnutím alebo nedostavení sa účtujeme 100% z ceny prenájmu.",
        en: "You can cancel free of charge up to 72 hours before the scheduled pickup. For cancellations 24-72 hours before pickup, we charge a cancellation fee of 50% of the rental price. For cancellations less than 24 hours before pickup or no-shows, we charge 100% of the rental price."
      }
    },
    {
      question: {
        sk: "Ako funguje nabíjanie Tesly a kde môžem nabíjať?",
        en: "How does Tesla charging work and where can I charge?"
      },
      answer: {
        sk: "Tesla Model 3 Performance má dojazd približne 500 km na jedno nabitie. Nabíjať môžete na sieti Tesla Supercharger, ktorá je v cene prenájmu, alebo na iných verejných nabíjacích staniciach. V aute je nabíjacia karta, ktorú môžete použiť. Pri odovzdaní vozidla vám vysvetlíme, ako nabíjanie funguje a ukážeme vám najbližšie nabíjacie stanice.",
        en: "The Tesla Model 3 Performance has a range of approximately 500 km on a single charge. You can charge at the Tesla Supercharger network, which is included in the rental price, or at other public charging stations. There's a charging card in the car that you can use. When we hand over the vehicle, we'll explain how charging works and show you the nearest charging stations."
      }
    },
    {
      question: {
        sk: "Čo sa stane v prípade poruchy alebo nehody?",
        en: "What happens in case of a breakdown or accident?"
      },
      answer: {
        sk: "V prípade poruchy alebo nehody nás okamžite kontaktujte na pohotovostnom čísle, ktoré vám poskytneme. Máme k dispozícii 24/7 cestnú asistenciu. V prípade nehody je potrebné kontaktovať aj políciu a vypísať záznam o dopravnej nehode. Všetky potrebné dokumenty a pokyny nájdete v priehradke spolujazdca.",
        en: "In case of a breakdown or accident, contact us immediately at the emergency number we provide. We have 24/7 roadside assistance available. In case of an accident, you should also contact the police and fill out an accident report. All necessary documents and instructions can be found in the glove compartment."
      }
    }
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-black via-gray-700 to-black text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {t("Časté Otázky", "Frequently Asked Questions")}
        </motion.h2>

        <motion.p
          className="text-gray-600 text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t(
            "Nájdite odpovede na najčastejšie otázky o prenájme Tesla Model 3 Performance",
            "Find answers to the most common questions about renting the Tesla Model 3 Performance"
          )}
        </motion.p>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="bg-white rounded-sm shadow-md">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="px-6 py-4 hover:no-underline text-left">
                  <span className="font-medium">{item.question[language]}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-600">
                  {item.answer[language]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
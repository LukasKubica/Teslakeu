import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function TermsConditionsSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="terms" className="py-24 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-black via-gray-700 to-black text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {t("Podmienky Prenájmu", "Rental Terms & Conditions")}
        </motion.h2>

        <motion.div
          className="max-w-4xl mx-auto prose prose-lg dark:prose-invert"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {language === 'sk' ? (
            <>
              <h3>1. Všeobecné podmienky</h3>
              <p>
                Tieto podmienky upravujú vzťah medzi spoločnosťou TESLAK (ďalej len „prenajímateľ") a zákazníkom (ďalej len „nájomca") pri prenájme vozidla Tesla Model 3 Performance (ďalej len „vozidlo"). Podpísaním zmluvy o prenájme alebo prevzatím vozidla nájomca vyjadruje súhlas s týmito podmienkami.
              </p>

              <h3>2. Rezervácia a platba</h3>
              <p>
                2.1. Rezerváciu vozidla je možné vykonať online prostredníctvom našej webovej stránky, telefonicky alebo e-mailom.<br />
                2.2. Pre potvrdenie rezervácie je vyžadovaná platba zálohy vo výške 50% z celkovej ceny prenájmu.<br />
                2.3. Zostávajúca suma musí byť uhradená najneskôr pri prevzatí vozidla.<br />
                2.4. Akceptujeme platby kreditnými/debetnými kartami (Visa, Mastercard), PayPal a bankové prevody.
              </p>

              <h3>3. Depozit</h3>
              <p>
                3.1. Pri prevzatí vozidla je nájomca povinný zložiť vratnú zálohu (depozit) vo výške 400 EUR.<br />
                3.2. Depozit bude vrátený v plnej výške po vrátení vozidla v pôvodnom stave s prihliadnutím na bežné opotrebenie.<br />
                3.3. V prípade poškodenia vozidla, straty kľúčov/dokladov, dopravných pokút alebo iných poplatkov bude príslušná suma odpočítaná z depozitu.
              </p>

              <h3>4. Požiadavky na nájomcu</h3>
              <p>
                4.1. Minimálny vek nájomcu je 21 rokov.<br />
                4.2. Nájomca musí byť držiteľom platného vodičského preukazu minimálne 2 roky.<br />
                4.3. Nájomca musí pri prevzatí vozidla predložiť dva platné doklady totožnosti, platný vodičský preukaz a kreditnú kartu vedenú na svoje meno.
              </p>

              <h3>5. Odovzdanie a vrátenie vozidla</h3>
              <p>
                5.1. Vozidlo bude odovzdané s plne nabitou batériou a musí byť vrátené s minimálne 20% kapacitou batérie.<br />
                5.2. Pri odovzdaní a vrátení vozidla bude vykonaná kontrola stavu vozidla, ktorú obidve strany potvrdia podpisom.<br />
                5.3. Vozidlo musí byť vrátené v rovnakom stave, v akom bolo prevzaté, s prihliadnutím na bežné opotrebenie.<br />
                5.4. Včasné vrátenie vozidla je povinnosťou nájomcu. V prípade oneskoreného vrátenia bez predchádzajúceho súhlasu prenajímateľa bude účtovaný poplatok vo výške 50 EUR za každú začatú hodinu.
              </p>

              <h3>6. Používanie vozidla</h3>
              <p>
                6.1. Vozidlo môže byť použité iba na verejných komunikáciách v súlade s dopravnými predpismi.<br />
                6.2. Je zakázané:<br />
                - Používať vozidlo na pretekárske účely, testovania alebo súťaže<br />
                - Riadiť vozidlo pod vplyvom alkoholu, drog alebo iných omamných látok<br />
                - Prevážať nebezpečné, horľavé alebo toxické materiály<br />
                - Vykonávať akékoľvek technické úpravy alebo zásahy do vozidla<br />
                - Prenechať vozidlo na používanie inej osobe než nájomcovi, s výnimkou ďalších schválených vodičov uvedených v zmluve<br />
                6.3. Nájomca je povinný používať a starať sa o vozidlo so zodpovednosťou a v súlade s pokynmi výrobcu a prenajímateľa.
              </p>

              <h3>7. Poistenie a zodpovednosť</h3>
              <p>
                7.1. Vozidlo je kryté komplexným poistením s maximálnou spoluúčasťou 500 EUR v prípade nehody.<br />
                7.2. Poistenie nepokrýva poškodenie pneumatík, diskov, kľúčov, interiérových častí, podvozku a škody spôsobené neoprávneným používaním.<br />
                7.3. Nájomca je plne zodpovedný za dopravné priestupky, pokuty alebo poplatky vzniknuté počas doby prenájmu.
              </p>

              <h3>8. Nabíjanie</h3>
              <p>
                8.1. Nabíjanie na nabíjacích staniciach Tesla Supercharger je zahrnuté v cene prenájmu.<br />
                8.2. Nájomca obdrží nabíjaciu kartu, ktorá musí byť vrátená spolu s vozidlom. V prípade straty nabíjacej karty bude účtovaný poplatok 25 EUR.<br />
                8.3. Nabíjanie na iných nabíjacích staniciach je možné na náklady nájomcu.
              </p>

              <h3>9. Kilometre</h3>
              <p>
                9.1. Denný balík zahŕňa 300 km denne, 2-3 dňový balík zahŕňa 800 km celkovo a 3-7 dňový balík zahŕňa 1500 km celkovo.<br />
                9.2. Dodatočné kilometre nad rámec balíka budú účtované sadzbou 0,30 EUR za kilometer.
              </p>

              <h3>10. Cestovanie do zahraničia</h3>
              <p>
                10.1. Cestovanie s vozidlom do krajín EÚ je povolené po predchádzajúcom súhlase prenajímateľa. Cestovanie do krajín mimo EÚ je zakázané.<br />
                10.2. Nájomca je povinný informovať prenajímateľa o plánovanej ceste do zahraničia najmenej 48 hodín vopred.<br />
                10.3. Pre určité krajiny môže byť vyžadovaný dodatočný poplatok z dôvodu rozdielnych poistných požiadaviek.
              </p>

              <h3>11. Nehody a poruchy</h3>
              <p>
                11.1. V prípade nehody alebo poruchy je nájomca povinný okamžite kontaktovať prenajímateľa na pohotovostnom telefónnom čísle a riadiť sa jeho pokynmi.<br />
                11.2. Nájomca je povinný nahlásiť akúkoľvek nehodu polícii a získať policajnú správu, ako aj kontaktné údaje zúčastnených strán a svedkov.<br />
                11.3. V prípade poruchy nezavinenej nájomcom zabezpečí prenajímateľ náhradné vozidlo alebo vrátenie pomernej časti nájomného.
              </p>

              <h3>12. Storno podmienky</h3>
              <p>
                12.1. Zrušenie rezervácie viac ako 7 dní pred začiatkom prenájmu – 100% vrátenie zálohy.<br />
                12.2. Zrušenie 3-7 dní pred začiatkom prenájmu – 50% vrátenie zálohy.<br />
                12.3. Zrušenie menej ako 3 dni pred začiatkom prenájmu – bez nároku na vrátenie zálohy.
              </p>

              <h3>13. Ochrana osobných údajov</h3>
              <p>
                13.1. Prenajímateľ spracúva osobné údaje nájomcu v súlade s nariadením GDPR a príslušnými zákonmi o ochrane osobných údajov.<br />
                13.2. Osobné údaje nájomcu sú spracúvané výhradne na účely realizácie zmluvy o prenájme a nebudú poskytnuté tretím stranám, s výnimkou prípadov vyžadovaných zákonom.
              </p>

              <p className="text-sm">
                Tieto podmienky nadobúdajú účinnosť dňom 1.5.2023. Prenajímateľ si vyhradzuje právo na zmenu týchto podmienok. Aktuálna verzia podmienok je vždy dostupná na webovej stránke prenajímateľa.
              </p>
            </>
          ) : (
            <>
              <h3>1. General Terms</h3>
              <p>
                These terms govern the relationship between TESLAK (hereinafter the "Lessor") and the customer (hereinafter the "Renter") in the rental of the Tesla Model 3 Performance vehicle (hereinafter the "Vehicle"). By signing the rental agreement or accepting the vehicle, the Renter agrees to these terms.
              </p>

              <h3>2. Reservation and Payment</h3>
              <p>
                2.1. Vehicle reservation can be made online through our website, by phone, or by email.<br />
                2.2. A deposit of 50% of the total rental price is required to confirm the reservation.<br />
                2.3. The remaining balance must be paid no later than at the time of vehicle pickup.<br />
                2.4. We accept payments by credit/debit cards (Visa, Mastercard), PayPal, and bank transfers.
              </p>

              <h3>3. Security Deposit</h3>
              <p>
                3.1. Upon vehicle pickup, the Renter is required to pay a refundable security deposit of 400 EUR.<br />
                3.2. The deposit will be refunded in full after the vehicle is returned in its original condition, accounting for normal wear and tear.<br />
                3.3. In case of vehicle damage, loss of keys/documents, traffic fines, or other charges, the relevant amount will be deducted from the deposit.
              </p>

              <h3>4. Renter Requirements</h3>
              <p>
                4.1. The minimum age of the Renter is 21 years.<br />
                4.2. The Renter must have held a valid driver's license for at least 2 years.<br />
                4.3. The Renter must present two valid identification documents, a valid driver's license, and a credit card in their name upon vehicle pickup.
              </p>

              <h3>5. Vehicle Pickup and Return</h3>
              <p>
                5.1. The vehicle will be delivered with a fully charged battery and must be returned with at least 20% battery capacity.<br />
                5.2. A vehicle condition check will be performed at pickup and return, which both parties will confirm by signature.<br />
                5.3. The vehicle must be returned in the same condition as it was received, accounting for normal wear and tear.<br />
                5.4. Timely return of the vehicle is the Renter's responsibility. In case of late return without prior approval from the Lessor, a fee of 50 EUR will be charged for each hour commenced.
              </p>

              <h3>6. Use of the Vehicle</h3>
              <p>
                6.1. The vehicle may only be used on public roads in accordance with traffic regulations.<br />
                6.2. It is prohibited to:<br />
                - Use the vehicle for racing purposes, testing, or competitions<br />
                - Drive the vehicle under the influence of alcohol, drugs, or other intoxicating substances<br />
                - Transport dangerous, flammable, or toxic materials<br />
                - Make any technical modifications or interfere with the vehicle<br />
                - Allow the vehicle to be used by any person other than the Renter, except for additional approved drivers listed in the contract<br />
                6.3. The Renter is obliged to use and care for the vehicle responsibly and in accordance with the manufacturer's and Lessor's instructions.
              </p>

              <h3>7. Insurance and Liability</h3>
              <p>
                7.1. The vehicle is covered by comprehensive insurance with a maximum deductible of 500 EUR in case of an accident.<br />
                7.2. The insurance does not cover damage to tires, rims, keys, interior parts, chassis, and damage caused by unauthorized use.<br />
                7.3. The Renter is fully responsible for traffic violations, fines, or charges incurred during the rental period.
              </p>

              <h3>8. Charging</h3>
              <p>
                8.1. Charging at Tesla Supercharger stations is included in the rental price.<br />
                8.2. The Renter will receive a charging card that must be returned with the vehicle. In case of loss of the charging card, a fee of 25 EUR will be charged.<br />
                8.3. Charging at other charging stations is possible at the Renter's expense.
              </p>

              <h3>9. Kilometers</h3>
              <p>
                9.1. The daily package includes 300 km per day, the 2-3 day package includes 800 km total, and the 3-7 day package includes 1500 km total.<br />
                9.2. Additional kilometers beyond the package will be charged at a rate of 0.30 EUR per kilometer.
              </p>

              <h3>10. International Travel</h3>
              <p>
                10.1. Travel with the vehicle to EU countries is permitted with prior approval from the Lessor. Travel to non-EU countries is prohibited.<br />
                10.2. The Renter is required to inform the Lessor about the planned international travel at least 48 hours in advance.<br />
                10.3. For certain countries, an additional fee may be required due to different insurance requirements.
              </p>

              <h3>11. Accidents and Breakdowns</h3>
              <p>
                11.1. In case of an accident or breakdown, the Renter is obliged to immediately contact the Lessor at the emergency phone number and follow their instructions.<br />
                11.2. The Renter is obliged to report any accident to the police and obtain a police report, as well as contact details of the parties involved and witnesses.<br />
                11.3. In case of a breakdown not caused by the Renter, the Lessor will provide a replacement vehicle or refund a proportional part of the rental fee.
              </p>

              <h3>12. Cancellation Policy</h3>
              <p>
                12.1. Cancellation more than 7 days before the start of the rental – 100% deposit refund.<br />
                12.2. Cancellation 3-7 days before the start of the rental – 50% deposit refund.<br />
                12.3. Cancellation less than 3 days before the start of the rental – no refund of the deposit.
              </p>

              <h3>13. Personal Data Protection</h3>
              <p>
                13.1. The Lessor processes the Renter's personal data in accordance with the GDPR regulation and relevant personal data protection laws.<br />
                13.2. The Renter's personal data are processed exclusively for the purposes of executing the rental agreement and will not be provided to third parties, except in cases required by law.
              </p>

              <p className="text-sm">
                These terms are effective from May 1, 2023. The Lessor reserves the right to change these terms. The current version of the terms is always available on the Lessor's website.
              </p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
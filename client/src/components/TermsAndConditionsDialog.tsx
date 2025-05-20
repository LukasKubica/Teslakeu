import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

interface TermsAndConditionsDialogProps {
  children: React.ReactNode;
}

export default function TermsAndConditionsDialog({ children }: TermsAndConditionsDialogProps) {
  const { t, language } = useLanguage();

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {t("Podmienky prenájmu a ochrana osobných údajov", "Rental Terms and Conditions & Privacy Policy")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4 text-sm">
          <div>
            <h3 className="font-bold mb-2">{t("1. Všeobecné podmienky", "1. General Terms")}</h3>
            <p>
              {t(
                "Tieto podmienky sa vzťahujú na prenájom vozidla Tesla Model 3 Performance medzi spoločnosťou Teslak (ďalej len 'prenajímateľ') a osobou, ktorá si vozidlo prenajíma (ďalej len 'nájomca').",
                "These terms apply to the rental of a Tesla Model 3 Performance vehicle between Teslak (hereinafter 'the Lessor') and the person renting the vehicle (hereinafter 'the Renter')."
              )}
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("2. Rezervácia a platby", "2. Reservation and Payments")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Rezerváciu je možné vykonať online prostredníctvom webovej stránky teslak.eu alebo telefonicky.",
                  "Reservations can be made online through the teslak.eu website or by phone."
                )}
              </li>
              <li>
                {t(
                  "Pri rezervácii je potrebné zaplatiť plnú sumu za prenájom a vratnú zálohu €400.",
                  "Full payment for the rental period and a refundable €400 deposit is required at the time of reservation."
                )}
              </li>
              <li>
                {t(
                  "Akceptujeme platby kartou (Visa, MasterCard), PayPal a Revolut.",
                  "We accept payments by card (Visa, MasterCard), PayPal, and Revolut."
                )}
              </li>
              <li>
                {t(
                  "Všetky ceny sú uvedené vrátane DPH.",
                  "All prices are inclusive of VAT."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("3. Podmienky pre nájomcu", "3. Renter Requirements")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Nájomca musí mať minimálne 21 rokov a byť držiteľom platného vodičského preukazu minimálne 2 roky.",
                  "The Renter must be at least 21 years old and have held a valid driver's license for a minimum of 2 years."
                )}
              </li>
              <li>
                {t(
                  "Nájomca musí predložiť platný občiansky preukaz alebo pas a vodičský preukaz pri vyzdvihnutí vozidla.",
                  "The Renter must present a valid ID or passport and driver's license at the time of vehicle pickup."
                )}
              </li>
              <li>
                {t(
                  "Prenajímateľ si vyhradzuje právo odmietnuť prenájom bez udania dôvodu.",
                  "The Lessor reserves the right to refuse rental without specifying a reason."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("4. Vyzdvihnutie a vrátenie vozidla", "4. Vehicle Pickup and Return")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Vozidlo bude pripravené na vyzdvihnutie v dohodnutom čase a mieste, zvyčajne v Bratislave.",
                  "The vehicle will be prepared for pickup at the agreed time and location, typically in Bratislava."
                )}
              </li>
              <li>
                {t(
                  "Nájomca musí vrátiť vozidlo v rovnakom stave, ako ho prevzal, s rovnakou úrovňou nabitia (minimálne 50%).",
                  "The Renter must return the vehicle in the same condition as received, with the same charge level (minimum 50%)."
                )}
              </li>
              <li>
                {t(
                  "Neskoré vrátenie vozidla bude spoplatnené dodatočným poplatkom €50 za každú začatú hodinu.",
                  "Late returns will incur an additional fee of €50 for each hour or part thereof."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("5. Poistenie a zodpovednosť", "5. Insurance and Liability")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Vozidlo je plne poistené (havarijné poistenie a povinné zmluvné poistenie).",
                  "The vehicle is fully insured (comprehensive and liability insurance)."
                )}
              </li>
              <li>
                {t(
                  "V prípade nehody alebo poškodenia vozidla je nájomca povinný okamžite informovať prenajímateľa a políciu.",
                  "In case of an accident or damage to the vehicle, the Renter is obligated to immediately inform the Lessor and the police."
                )}
              </li>
              <li>
                {t(
                  "Nájomca zodpovedá za spoluúčasť vo výške €400 v prípade poškodenia vozidla.",
                  "The Renter is responsible for a deductible of €400 in case of vehicle damage."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("6. Storno podmienky", "6. Cancellation Policy")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Bezplatné storno je možné do 72 hodín pred plánovaným vyzdvihnutím vozidla.",
                  "Free cancellation is available up to 72 hours before the scheduled vehicle pickup."
                )}
              </li>
              <li>
                {t(
                  "Pri storne 24-72 hodín pred vyzdvihnutím je účtovaný storno poplatok 50% z ceny prenájmu.",
                  "Cancellations 24-72 hours before pickup incur a cancellation fee of 50% of the rental price."
                )}
              </li>
              <li>
                {t(
                  "Pri storne menej ako 24 hodín pred vyzdvihnutím alebo nedostavení sa je účtovaný storno poplatok 100% z ceny prenájmu.",
                  "Cancellations less than 24 hours before pickup or no-shows incur a cancellation fee of 100% of the rental price."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("7. Ochrana osobných údajov", "7. Privacy Policy")}</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {t(
                  "Prenajímateľ spracúva osobné údaje nájomcu na účely rezervácie, prenájmu vozidla a plnenia zákonných povinností.",
                  "The Lessor processes the Renter's personal data for reservation purposes, vehicle rental, and compliance with legal obligations."
                )}
              </li>
              <li>
                {t(
                  "Osobné údaje nájomcu nebudú poskytnuté tretím stranám, s výnimkou prípadov vyžadovaných zákonom.",
                  "The Renter's personal data will not be provided to third parties, except as required by law."
                )}
              </li>
              <li>
                {t(
                  "Nájomca má právo na prístup k svojim osobným údajom, ich opravu, vymazanie a ďalšie práva podľa GDPR.",
                  "The Renter has the right to access their personal data, correct it, delete it, and other rights under the GDPR."
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">{t("8. Záverečné ustanovenia", "8. Final Provisions")}</h3>
            <p>
              {t(
                "Tieto podmienky sa riadia právnym poriadkom Slovenskej republiky. Akékoľvek spory budú riešené prednostne dohodou a v prípade neúspechu príslušnými súdmi Slovenskej republiky.",
                "These terms are governed by the laws of the Slovak Republic. Any disputes will be resolved preferentially by agreement and, in case of failure, by the competent courts of the Slovak Republic."
              )}
            </p>
          </div>

          <div className="pt-4 border-t">
            <DialogClose asChild>
              <Button className="w-full bg-black hover:bg-black/90 text-white">
                {t("Zatvoriť", "Close")}
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogTrigger, 
  DialogContent, 
  DialogTitle, 
  DialogHeader 
} from "@/components/ui/dialog";
import { fadeIn } from "@/lib/animations";
import { CheckCircle, Gift, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function GiftCardSection() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isGiftCardOpen, setIsGiftCardOpen] = useState(false);
  const [amount, setAmount] = useState<string>("100");
  const [recipientEmail, setRecipientEmail] = useState<string>("");
  const [recipientName, setRecipientName] = useState<string>("");
  const [senderName, setSenderName] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);
  
  // Available gift card amounts matching rental packages
  const giftCardAmounts = [
    { value: "200", label: "€200", description: t("1 deň", "1 day") },
    { value: "300", label: "€300", description: t("Víkend (2 dni)", "Weekend (2 days)") },
    { value: "600", label: "€600", description: t("5 dní", "5 days") }
  ];
  
  // Handle gift card purchase
  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate purchase process
    setTimeout(() => {
      setIsSubmitting(false);
      setPurchaseComplete(true);
      
      toast({
        title: t("Darčeková karta zakúpená", "Gift Card Purchased"),
        description: t(
          "Darčeková karta bola úspešne zakúpená a odoslaná na zadaný email.",
          "Gift card has been successfully purchased and sent to the provided email."
        ),
      });
      
      // Reset form after delay
      setTimeout(() => {
        setPurchaseComplete(false);
        setIsGiftCardOpen(false);
        setRecipientEmail("");
        setRecipientName("");
        setSenderName("");
        setMessage("");
      }, 3000);
    }, 1500);
  };
  
  return (
    <section id="gift-cards" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-10"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            {t("Darčekové karty", "Gift Cards")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t(
              "Darujte jedinečný zážitok s našou Teslou. Darčekové karty sú ideálnym darčekom pre milovníkov áut a technológií.",
              "Give the gift of a unique Tesla experience. Our gift cards are the perfect present for car and technology enthusiasts."
            )}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Gift Card Options */}
          {giftCardAmounts.map((card, index) => (
            <motion.div
              key={card.value}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="h-16 w-16 bg-black rounded-full flex items-center justify-center mb-4">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-1">{card.label}</h3>
              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium mb-3">
                {card.description}
              </div>
              <p className="text-gray-600 text-center mb-6">
                {t(
                  "Darčeková karta na prenájom Tesly na", 
                  "Gift card for Tesla rental for"
                )} {card.description.toLowerCase()}
              </p>
              <Dialog open={isGiftCardOpen} onOpenChange={setIsGiftCardOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setAmount(card.value)}
                  >
                    {t("Kúpiť teraz", "Buy Now")}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                      {purchaseComplete 
                        ? t("Darčeková karta zakúpená!", "Gift Card Purchased!") 
                        : t("Kúpiť darčekovú kartu", "Purchase Gift Card")}
                    </DialogTitle>
                  </DialogHeader>
                  
                  {purchaseComplete ? (
                    <div className="flex flex-col items-center py-6">
                      <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle className="h-12 w-12 text-green-600" />
                      </div>
                      <h3 className="text-lg font-medium mb-2">
                        {t("Ďakujeme za váš nákup!", "Thank you for your purchase!")}
                      </h3>
                      <p className="text-gray-600 text-center mb-4">
                        {t(
                          "Darčeková karta v hodnote €" + amount + " bola odoslaná na email ",
                          "Gift card worth €" + amount + " has been sent to "
                        )}
                        <span className="font-medium">{recipientEmail}</span>
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handlePurchase} className="space-y-4">
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {giftCardAmounts.map(card => (
                          <Button
                            key={card.value}
                            type="button"
                            variant={amount === card.value ? "default" : "outline"}
                            className={amount === card.value ? "bg-black text-white" : ""}
                            onClick={() => setAmount(card.value)}
                          >
                            <span className="flex flex-col text-center">
                              <span>{card.label}</span>
                              <span className="text-xs font-normal mt-1">{card.description}</span>
                            </span>
                          </Button>
                        ))}
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <label htmlFor="recipient-name" className="block text-sm font-medium mb-1">
                            {t("Meno príjemcu", "Recipient's Name")}
                          </label>
                          <Input
                            id="recipient-name"
                            type="text"
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            placeholder={t("Zadajte meno príjemcu", "Enter recipient's name")}
                            required
                            className="rounded-sm"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="recipient-email" className="block text-sm font-medium mb-1">
                            {t("Email príjemcu", "Recipient's Email")}
                          </label>
                          <Input
                            id="recipient-email"
                            type="email"
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                            placeholder={t("Zadajte email príjemcu", "Enter recipient's email")}
                            required
                            className="rounded-sm"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="sender-name" className="block text-sm font-medium mb-1">
                            {t("Vaše meno", "Your Name")}
                          </label>
                          <Input
                            id="sender-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder={t("Zadajte vaše meno", "Enter your name")}
                            required
                            className="rounded-sm"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium mb-1">
                            {t("Osobná správa (voliteľné)", "Personal Message (optional)")}
                          </label>
                          <textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={t("Pridajte osobnú správu...", "Add a personal message...")}
                            className="w-full rounded-sm p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none"
                            rows={3}
                          />
                        </div>
                      </div>
                      
                      <div className="pt-4 flex justify-end">
                        <Button
                          type="submit"
                          className="bg-black text-white hover:bg-gray-800"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <span className="flex items-center">
                              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              {t("Spracovanie...", "Processing...")}
                            </span>
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              {t("Dokončiť nákup", "Complete Purchase")}
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  )}
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-gray-600">
            {t(
              "Darčekové karty sú platné po dobu 1 roka od zakúpenia a môžu byť použité na akýkoľvek prenájom.",
              "Gift cards are valid for 1 year from purchase and can be used for any rental."
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
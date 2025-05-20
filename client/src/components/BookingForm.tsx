import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

// Form validation schema for both languages
const createFormSchema = (language: 'sk' | 'en') => {
  const messages = {
    sk: {
      firstNameMin: "Meno musí mať aspoň 2 znaky.",
      lastNameMin: "Priezvisko musí mať aspoň 2 znaky.",
      emailInvalid: "Zadajte platnú e-mailovú adresu.",
      phoneInvalid: "Zadajte platné telefónne číslo.",
      pickupDateRequired: "Vyberte dátum vyzdvihnutia.",
      returnDateRequired: "Vyberte dátum vrátenia.",
      packageRequired: "Vyberte balík prenájmu."
    },
    en: {
      firstNameMin: "First name must be at least 2 characters.",
      lastNameMin: "Last name must be at least 2 characters.",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid: "Please enter a valid phone number.",
      pickupDateRequired: "Please select a pickup date.",
      returnDateRequired: "Please select a return date.",
      packageRequired: "Please select a rental package."
    }
  };

  const msg = messages[language];

  return z.object({
    firstName: z.string().min(2, { message: msg.firstNameMin }),
    lastName: z.string().min(2, { message: msg.lastNameMin }),
    email: z.string().email({ message: msg.emailInvalid }),
    phone: z.string().min(6, { message: msg.phoneInvalid }),
    pickupDate: z.string().min(1, { message: msg.pickupDateRequired }),
    returnDate: z.string().min(1, { message: msg.returnDateRequired }),
    rentalPackage: z.string().min(1, { message: msg.packageRequired }),
    notes: z.string().optional(),
  });
};

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function BookingForm() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Create form schema based on current language
  const formSchema = createFormSchema(language);

  // Initialize form with default values
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      pickupDate: "",
      returnDate: "",
      rentalPackage: "",
      notes: "",
    },
  });

  // Form submission handler
  function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: t("Rezervácia odoslaná", "Reservation submitted"),
        description: t(
          "Skontaktujeme sa s vami do 24 hodín pre potvrdenie rezervácie Model 3 Performance.",
          "We'll contact you within 24 hours to confirm your Model 3 Performance booking."
        ),
      });
      form.reset();
    }, 1000);
  }

  return (
    <div className="bg-white text-black p-8 rounded-sm shadow-lg">
      <h3 className="text-2xl font-bold mb-6 text-center">
        {t("Rezervujte si Model 3 Performance", "Reserve Your Model 3 Performance")}
      </h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Meno", "First Name")}</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={t("Meno", "First name")} 
                      {...field} 
                      className="rounded-sm" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Priezvisko", "Last Name")}</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={t("Priezvisko", "Last name")} 
                      {...field} 
                      className="rounded-sm" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    placeholder={t("Emailová adresa", "Email address")} 
                    {...field} 
                    className="rounded-sm" 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Telefón", "Phone")}</FormLabel>
                <FormControl>
                  <Input 
                    type="tel" 
                    placeholder={t("Telefónne číslo", "Phone number")} 
                    {...field} 
                    className="rounded-sm" 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="pickupDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Dátum vyzdvihnutia", "Pickup Date")}</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} className="rounded-sm" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="returnDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Dátum vrátenia", "Return Date")}</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} className="rounded-sm" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <FormField
            control={form.control}
            name="rentalPackage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Balík prenájmu", "Rental Package")}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="rounded-sm">
                      <SelectValue placeholder={t("Vyberte balík", "Select a package")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="day_experience">
                      {t("Jednodňový Zážitok", "Day Experience")} (€180/{t("deň", "day")})
                    </SelectItem>
                    <SelectItem value="weekend_performance">
                      {t("Víkendový Výkon", "Weekend Performance")} (€450/{t("víkend", "weekend")})
                    </SelectItem>
                    <SelectItem value="week_of_power">
                      {t("Týždeň Výkonu", "Week of Power")} (€980/{t("týždeň", "week")})
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Ďalšie požiadavky", "Additional Requests")}</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder={t("Špeciálne požiadavky alebo otázky?", "Any special requests or questions?")} 
                    {...field} 
                    className="rounded-sm resize-none"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full py-3 bg-black text-white font-medium rounded-sm hover:bg-opacity-90 transition duration-300"
            disabled={isSubmitting}
          >
            {isSubmitting 
              ? t("SPRACOVANIE...", "SUBMITTING...") 
              : t("REZERVOVAŤ TERAZ", "RESERVE NOW")
            }
          </Button>
        </form>
      </Form>
    </div>
  );
}

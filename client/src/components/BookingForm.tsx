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
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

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
      pickupTimeRequired: "Vyberte čas vyzdvihnutia.",
      returnTimeRequired: "Vyberte čas vrátenia.",
      packageRequired: "Vyberte balík prenájmu.",
      datesInvalid: "Dátum vrátenia musí byť po dátume vyzdvihnutia."
    },
    en: {
      firstNameMin: "First name must be at least 2 characters.",
      lastNameMin: "Last name must be at least 2 characters.",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid: "Please enter a valid phone number.",
      pickupDateRequired: "Please select a pickup date.",
      returnDateRequired: "Please select a return date.",
      pickupTimeRequired: "Please select a pickup time.",
      returnTimeRequired: "Please select a return time.",
      packageRequired: "Please select a rental package.",
      datesInvalid: "Return date must be after pickup date."
    }
  };

  const msg = messages[language];

  return z.object({
    firstName: z.string().min(2, { message: msg.firstNameMin }),
    lastName: z.string().min(2, { message: msg.lastNameMin }),
    email: z.string().email({ message: msg.emailInvalid }),
    phone: z.string().min(6, { message: msg.phoneInvalid }),
    pickupDate: z.date({
      required_error: msg.pickupDateRequired,
    }),
    pickupTime: z.string({
      required_error: msg.pickupTimeRequired,
    }),
    returnDate: z.date({
      required_error: msg.returnDateRequired,
    }),
    returnTime: z.string({
      required_error: msg.returnTimeRequired,
    }),
    rentalPackage: z.string().min(1, { message: msg.packageRequired }),
    notes: z.string().optional(),
  }).refine((data) => data.returnDate > data.pickupDate, {
    message: msg.datesInvalid,
    path: ["returnDate"],
  });
};

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function BookingForm() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Sample unavailable dates
  const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);
  
  useEffect(() => {
    // Generate some sample unavailable dates
    const generateUnavailableDates = () => {
      const today = new Date();
      const nextMonth = new Date();
      nextMonth.setMonth(today.getMonth() + 1);
      
      const dates: Date[] = [];
      
      // Random dates in the current month
      for (let i = 0; i < 5; i++) {
        const randomDay = Math.floor(Math.random() * 28) + 1;
        const date = new Date(today.getFullYear(), today.getMonth(), randomDay);
        dates.push(date);
      }
      
      // Some dates in the next month
      for (let i = 0; i < 5; i++) {
        const randomDay = Math.floor(Math.random() * 28) + 1;
        const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), randomDay);
        dates.push(date);
      }
      
      setUnavailableDates(dates);
    };
    
    generateUnavailableDates();
  }, []);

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
      pickupDate: undefined,
      pickupTime: "",
      returnDate: undefined,
      returnTime: "",
      rentalPackage: "",
      notes: "",
    },
  });

  // Watch pickup date to validate return date
  const pickupDate = form.watch("pickupDate");

  // Generate time options for pickup and handover
  const timeOptions: string[] = [];
  for (let hour = 8; hour <= 20; hour++) {
    timeOptions.push(`${hour}:00`);
    if (hour < 20) {
      timeOptions.push(`${hour}:30`);
    }
  }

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

  // Custom date filter function to disable unavailable dates
  const isDateUnavailable = (date: Date | undefined) => {
    if (!date) return false;
    
    return unavailableDates.some(unavailableDate => {
      if (!unavailableDate) return false;
      
      return date.getDate() === unavailableDate.getDate() && 
             date.getMonth() === unavailableDate.getMonth() && 
             date.getFullYear() === unavailableDate.getFullYear();
    });
  };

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
                <FormItem className="flex flex-col">
                  <FormLabel>{t("Dátum vyzdvihnutia", "Pickup Date")}</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "pl-3 text-left font-normal rounded-sm",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>{t("Vyberte dátum", "Pick a date")}</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => 
                          date < new Date(new Date().setHours(0, 0, 0, 0)) || 
                          isDateUnavailable(date)
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                  {field.value && isDateUnavailable(field.value) && (
                    <p className="text-xs text-red-500">
                      {t("Tento dátum je už obsadený", "This date is already booked")}
                    </p>
                  )}
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="pickupTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Čas vyzdvihnutia", "Pickup Time")}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="rounded-sm">
                        <SelectValue placeholder={t("Vyberte čas", "Select a time")} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timeOptions.map((time) => (
                        <SelectItem key={time} value={time}>
                          <div className="flex items-center">
                            <Clock className="mr-2 h-4 w-4 opacity-70" />
                            <span>{time}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="returnDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>{t("Dátum vrátenia", "Return Date")}</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "pl-3 text-left font-normal rounded-sm",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>{t("Vyberte dátum", "Pick a date")}</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => 
                          (pickupDate && date < pickupDate) || 
                          date < new Date(new Date().setHours(0, 0, 0, 0)) || 
                          isDateUnavailable(date)
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="returnTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Čas vrátenia", "Return Time")}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="rounded-sm">
                        <SelectValue placeholder={t("Vyberte čas", "Select a time")} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timeOptions.map((time) => (
                        <SelectItem key={time} value={time}>
                          <div className="flex items-center">
                            <Clock className="mr-2 h-4 w-4 opacity-70" />
                            <span>{time}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                    <SelectItem value="day_1">
                      {t("1 Deň", "1 Day")} (€200/{t("deň", "day")})
                    </SelectItem>
                    <SelectItem value="days_2_3">
                      {t("2-3 Dni", "2-3 Days")} (€150/{t("deň", "day")})
                    </SelectItem>
                    <SelectItem value="days_3_7">
                      {t("3-7 Dní", "3-7 Days")} (€120/{t("deň", "day")})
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
          
          <div className="mt-2 p-3 bg-gray-50 rounded-sm text-xs text-gray-600">
            <p className="mb-1">
              {t(
                "Niektoré dátumy sú už nedostupné (označené šedou farbou)", 
                "Some dates are already unavailable (marked in gray)"
              )}
            </p>
            <p>
              {t(
                "Uistite sa, že termín vrátenia je po termíne vyzdvihnutia",
                "Make sure your return date is after your pickup date"
              )}
            </p>
          </div>
          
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

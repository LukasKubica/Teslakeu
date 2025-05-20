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
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Calendar } from "@/components/ui/calendar";
import { format, differenceInDays } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock, InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcPaypal,
} from "react-icons/fa";
import { SiRevolut } from "react-icons/si";

// Price constants
const PRICE_1_DAY = 200;  // €200/day for 1 day
const PRICE_2_3_DAYS = 150;  // €150/day for 2-3 days
const PRICE_3_7_DAYS = 120;  // €120/day for 3-7 days
const DEPOSIT_FEE = 400;  // €400 deposit fee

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
      termsRequired: "Musíte súhlasiť s podmienkami prenájmu.",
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
      termsRequired: "You must agree to the rental terms and conditions.",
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
    terms: z.literal(true, {
      errorMap: () => ({ message: msg.termsRequired })
    }),
    notes: z.string().optional(),
  }).refine((data) => data.returnDate >= data.pickupDate, {
    message: msg.datesInvalid,
    path: ["returnDate"],
  });
};

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function BookingForm() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalPrice, setTotalPrice] = useState<number | null>(null);
  const [rentalPackage, setRentalPackage] = useState<string>("");
  const [daysCount, setDaysCount] = useState<number>(0);
  
  // Sample unavailable dates - in real app these would come from an API
  const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);
  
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
      terms: false as any, // Type cast to avoid type error with literal true
      notes: "",
    },
  });

  // Generate some sample unavailable dates when the component mounts
  useEffect(() => {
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

  // Watch the date fields to calculate number of days and price
  const pickupDate = form.watch("pickupDate");
  const returnDate = form.watch("returnDate");

  // Calculate days and determine package
  useEffect(() => {
    if (pickupDate && returnDate) {
      const days = differenceInDays(returnDate, pickupDate) + 1;
      setDaysCount(days);
      
      let packageId = "";
      let pricePerDay = 0;
      
      if (days === 1) {
        packageId = "day_1";
        pricePerDay = PRICE_1_DAY;
      } else if (days >= 2 && days <= 3) {
        packageId = "days_2_3";
        pricePerDay = PRICE_2_3_DAYS;
      } else if (days >= 4 && days <= 7) {
        packageId = "days_3_7";
        pricePerDay = PRICE_3_7_DAYS;
      } else {
        // Handle longer rental periods
        packageId = "days_3_7";
        pricePerDay = PRICE_3_7_DAYS;
      }
      
      setRentalPackage(packageId);
      setTotalPrice(days * pricePerDay);
    } else {
      setDaysCount(0);
      setTotalPrice(null);
    }
  }, [pickupDate, returnDate]);

  // Generate time options for pickup and handover
  const timeOptions: string[] = [];
  for (let hour = 8; hour <= 20; hour++) {
    timeOptions.push(`${hour}:00`);
    if (hour < 20) {
      timeOptions.push(`${hour}:30`);
    }
  }

  // Redirect to payment gateway
  const redirectToPayment = useCallback(() => {
    // In a real app, this would redirect to Stripe, PayPal, etc.
    // For demo purposes, we'll simulate a redirect to a payment page
    toast({
      title: t("Presmerovanie na platbu", "Redirecting to payment"),
      description: t(
        "Presmerujeme vás na platobnú bránu...",
        "Redirecting you to the payment gateway..."
      ),
    });
    
    // Simulate redirect with a delay
    setTimeout(() => {
      // This would normally be a real payment URL
      window.location.href = "#payment-gateway";
      
      // Create a modal dialog to simulate payment gateway
      const paymentModal = document.createElement('div');
      paymentModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      paymentModal.innerHTML = `
        <div class="bg-white p-8 rounded-md max-w-md w-full">
          <h2 class="text-2xl font-bold mb-4">${t("Platobná brána", "Payment Gateway")}</h2>
          <div class="mb-6">
            <div class="flex justify-between mb-2">
              <span>${t("Celková suma", "Total Amount")}:</span>
              <span class="font-bold">€${totalPrice ? totalPrice + DEPOSIT_FEE : 0}</span>
            </div>
            <div class="text-sm text-gray-500 mb-4">
              ${t("Zahŕňa prenájom a vratnú zálohu €400", "Includes rental fee and €400 refundable deposit")}
            </div>
            
            <div class="space-y-4">
              <div class="border rounded-md p-3">
                <div class="flex items-center mb-2">
                  <input type="radio" id="card" name="payment" class="mr-2" checked>
                  <label for="card" class="font-medium">${t("Platobná karta", "Credit Card")}</label>
                </div>
                <div class="grid grid-cols-1 gap-2 pl-6">
                  <input type="text" placeholder="${t("Číslo karty", "Card number")}" class="border p-2 rounded-sm">
                  <div class="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="MM/YY" class="border p-2 rounded-sm">
                    <input type="text" placeholder="CVC" class="border p-2 rounded-sm">
                  </div>
                </div>
              </div>
              
              <div class="border rounded-md p-3">
                <div class="flex items-center">
                  <input type="radio" id="paypal" name="payment" class="mr-2">
                  <label for="paypal" class="font-medium">PayPal</label>
                </div>
              </div>
            </div>
          </div>
          
          <div class="flex justify-end space-x-2">
            <button id="cancel-payment" class="px-4 py-2 border rounded-sm">${t("Zrušiť", "Cancel")}</button>
            <button id="confirm-payment" class="px-4 py-2 bg-black text-white rounded-sm">${t("Potvrdiť platbu", "Confirm Payment")}</button>
          </div>
        </div>
      `;
      
      document.body.appendChild(paymentModal);
      
      // Add event listeners
      const cancelButton = document.getElementById('cancel-payment');
      const confirmButton = document.getElementById('confirm-payment');
      
      if (cancelButton) {
        cancelButton.addEventListener('click', () => {
          document.body.removeChild(paymentModal);
          setIsSubmitting(false);
        });
      }
      
      if (confirmButton) {
        confirmButton.addEventListener('click', () => {
          document.body.removeChild(paymentModal);
          
          toast({
            title: t("Platba úspešná", "Payment Successful"),
            description: t(
              "Vaša rezervácia bola potvrdená. Skontaktujeme sa s vami ohľadom detailov vyzdvihnutia.",
              "Your reservation has been confirmed. We'll contact you regarding pickup details."
            ),
          });
          
          form.reset();
          setTotalPrice(null);
          setRentalPackage("");
          setDaysCount(0);
          setIsSubmitting(false);
        });
      }
    }, 1000);
  }, [t, toast, totalPrice, form]);
  
  // Form submission handler
  function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    // Add the package information to the data
    const formData = {
      ...data,
      rentalPackage,
      totalPrice,
      daysCount,
      deposit: DEPOSIT_FEE,
      totalWithDeposit: totalPrice ? totalPrice + DEPOSIT_FEE : 0
    };
    
    // In a real application, you would send this data to your backend
    // Then redirect to payment gateway (Stripe, PayPal, etc.)
    redirectToPayment();
  }

  // Custom date filter function to check if a date is unavailable
  const isDateUnavailable = useCallback((date: Date | undefined) => {
    if (!date) return false;
    
    return unavailableDates.some(unavailableDate => {
      if (!unavailableDate) return false;
      
      return date.getDate() === unavailableDate.getDate() && 
             date.getMonth() === unavailableDate.getMonth() && 
             date.getFullYear() === unavailableDate.getFullYear();
    });
  }, [unavailableDates]);

  // Get the package display text
  const getPackageText = (packageId: string) => {
    switch (packageId) {
      case "day_1":
        return t("1 Deň", "1 Day");
      case "days_2_3":
        return t("2-3 Dni", "2-3 Days");
      case "days_3_7":
        return t("3-7 Dní", "3-7 Days");
      default:
        return "";
    }
  };

  // Handle date range selection with stricter validation
  const handleDateRangeSelect = useCallback((range: any) => {
    if (!range) return;
    
    // Get any existing values
    const currentPickupDate = form.getValues("pickupDate");
    const currentReturnDate = form.getValues("returnDate");
    
    // Validate from date is not unavailable
    const fromDate = range.from;
    if (fromDate && isDateUnavailable(fromDate)) {
      // If trying to select an unavailable date, revert to previous selection
      toast({
        title: t("Dátum je nedostupný", "Date is unavailable"),
        description: t(
          "Tento dátum je už obsadený. Vyberte prosím iný dátum.",
          "This date is already booked. Please select a different date."
        ),
        variant: "destructive"
      });
      return; // Don't set unavailable dates
    }
    
    // Validate to date is not unavailable 
    const toDate = range.to;
    if (toDate && isDateUnavailable(toDate)) {
      toast({
        title: t("Dátum je nedostupný", "Date is unavailable"),
        description: t(
          "Dátum vrátenia je už obsadený. Vyberte prosím iný dátum.",
          "Return date is already booked. Please select a different date."
        ),
        variant: "destructive"
      });
      
      // If the selected end date is unavailable, use only the start date
      if (fromDate && !isDateUnavailable(fromDate)) {
        form.setValue("pickupDate", fromDate, { shouldValidate: true });
      }
      return;
    }
    
    // Check dates in between (for range selection)
    if (fromDate && toDate) {
      let currentDate = new Date(fromDate);
      while (currentDate <= toDate) {
        if (isDateUnavailable(currentDate)) {
          toast({
            title: t("Nedostupný rozsah", "Unavailable range"),
            description: t(
              "Niektoré dátumy v tomto rozsahu sú už obsadené. Vyberte prosím iný rozsah.",
              "Some dates in this range are already booked. Please select a different range."
            ),
            variant: "destructive"
          });
          return;
        }
        currentDate.setDate(currentDate.getDate() + 1);
      }
    }
    
    // Set form values directly
    if (fromDate) {
      form.setValue("pickupDate", fromDate, { shouldValidate: true });
    }
    
    if (toDate) {
      form.setValue("returnDate", toDate, { shouldValidate: true });
    }
  }, [form, isDateUnavailable, t, toast]);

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
          
          {/* Combined date and time picker for both pickup and return */}
          <div className="mb-4">
            <FormLabel>{t("Dátum a čas vyzdvihnutia a vrátenia", "Pickup & Return Dates and Times")}</FormLabel>
            <div className="flex flex-wrap gap-2 items-center">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="date"
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal rounded-sm",
                      !pickupDate && "text-muted-foreground"
                    )}
                  >
                    <div className="flex items-center">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      <Clock className="mr-2 h-4 w-4" />
                      {pickupDate ? (
                        returnDate ? (
                          <span className="flex-1">
                            {format(pickupDate, "PPP")} {form.watch("pickupTime") || ""} - {format(returnDate, "PPP")} {form.watch("returnTime") || ""}
                          </span>
                        ) : (
                          <span className="flex-1">{format(pickupDate, "PPP")} {form.watch("pickupTime") || ""}</span>
                        )
                      ) : (
                        <span className="flex-1">{t("Vyberte dátumy a časy", "Pick dates and times")}</span>
                      )}
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-4" align="start">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">{t("Vyberte dátumy", "Select dates")}</h4>
                      <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={pickupDate || new Date()}
                        selected={{
                          from: pickupDate,
                          to: returnDate
                        }}
                        onSelect={handleDateRangeSelect}
                        numberOfMonths={2}
                        disabled={(date) => 
                          date < new Date(new Date().setHours(0, 0, 0, 0)) || 
                          isDateUnavailable(date)
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div>
                        <h4 className="font-medium mb-2">{t("Čas vyzdvihnutia", "Pickup Time")}</h4>
                        <FormField
                          control={form.control}
                          name="pickupTime"
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger className="rounded-sm">
                                <SelectValue placeholder={t("Vyberte čas", "Select a time")} />
                              </SelectTrigger>
                              <SelectContent>
                                {timeOptions.map((time) => (
                                  <SelectItem key={`pickup-${time}`} value={time}>
                                    <div className="flex items-center">
                                      <Clock className="mr-2 h-4 w-4 opacity-70" />
                                      <span>{time}</span>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {form.formState.errors.pickupTime && (
                          <p className="text-xs text-red-500 mt-1">{form.formState.errors.pickupTime.message}</p>
                        )}
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">{t("Čas vrátenia", "Return Time")}</h4>
                        <FormField
                          control={form.control}
                          name="returnTime"
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger className="rounded-sm">
                                <SelectValue placeholder={t("Vyberte čas", "Select a time")} />
                              </SelectTrigger>
                              <SelectContent>
                                {timeOptions.map((time) => (
                                  <SelectItem key={`return-${time}`} value={time}>
                                    <div className="flex items-center">
                                      <Clock className="mr-2 h-4 w-4 opacity-70" />
                                      <span>{time}</span>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {form.formState.errors.returnTime && (
                          <p className="text-xs text-red-500 mt-1">{form.formState.errors.returnTime.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            {/* Form errors for dates */}
            <div className="mt-1 space-y-1">
              {form.formState.errors.pickupDate && (
                <p className="text-xs text-red-500">{form.formState.errors.pickupDate.message}</p>
              )}
              {form.formState.errors.returnDate && (
                <p className="text-xs text-red-500">{form.formState.errors.returnDate.message}</p>
              )}
            </div>
          </div>
          
          {/* Display the automatically selected package and price calculation */}
          {totalPrice !== null && daysCount > 0 && (
            <div className="p-4 bg-gray-50 rounded-sm border border-gray-200">
              <h4 className="font-medium mb-3">
                {t("Cenový sumár", "Price Summary")}
              </h4>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t("Vybraný balík", "Selected Package")}:</span>
                  <span className="font-medium">{getPackageText(rentalPackage)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>{t("Počet dní", "Number of Days")}:</span>
                  <span className="font-medium">{daysCount}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span>{t("Cena za deň", "Price per Day")}:</span>
                  <span className="font-medium">
                    €{rentalPackage === "day_1" 
                      ? PRICE_1_DAY 
                      : rentalPackage === "days_2_3" 
                        ? PRICE_2_3_DAYS 
                        : PRICE_3_7_DAYS}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pt-1">
                  <span>{t("Vratná záloha", "Refundable Deposit")}:</span>
                  <span className="font-medium">€{DEPOSIT_FEE}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between items-center font-bold">
                  <span>{t("Cena prenájmu (s DPH)", "Rental Fee (VAT included)")}:</span>
                  <span className="text-lg">€{totalPrice}</span>
                </div>
                
                <div className="flex justify-between items-center font-bold">
                  <span>{t("Celková suma na úhradu", "Total Amount Due")}:</span>
                  <span className="text-lg text-red-600">€{totalPrice ? totalPrice + DEPOSIT_FEE : 0}</span>
                </div>
                
                <div className="text-xs text-gray-500 mt-1">
                  {t(
                    "Záloha €400 bude vrátená pri odovzdaní vozidla v pôvodnom stave",
                    "€400 deposit will be refunded upon returning the vehicle in its original condition"
                  )}
                </div>
              </div>
            </div>
          )}
          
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
          
          <FormField
            control={form.control}
            name="terms"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    {t(
                      "Súhlasím s podmienkami prenájmu a spracovaním osobných údajov",
                      "I agree to the rental terms and conditions and personal data processing"
                    )}
                  </FormLabel>
                  <FormDescription>
                    {t(
                      "Prečítajte si naše podmienky prenájmu a zásady ochrany osobných údajov",
                      "Please read our rental terms and data privacy policy"
                    )}
                    {" "}
                    <a href="#" className="text-blue-600 hover:underline">
                      {t("tu", "here")}.
                    </a>
                  </FormDescription>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          
          <div className="mt-2 p-3 bg-gray-50 rounded-sm text-xs text-gray-600 space-y-2">
            <div className="flex items-start">
              <InfoIcon className="h-3.5 w-3.5 mr-2 mt-0.5" />
              <p>
                {t(
                  "Niektoré dátumy sú už nedostupné (označené šedou farbou)", 
                  "Some dates are already unavailable (marked in gray)"
                )}
              </p>
            </div>
            <div className="flex items-start">
              <InfoIcon className="h-3.5 w-3.5 mr-2 mt-0.5" />
              <p>
                {t(
                  "Všetky ceny sú uvedené vrátane DPH",
                  "All prices include VAT"
                )}
              </p>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full py-3 bg-black text-white font-medium rounded-sm hover:bg-opacity-90 transition duration-300"
            disabled={isSubmitting || !totalPrice}
          >
            {isSubmitting 
              ? t("SPRACOVANIE...", "SUBMITTING...") 
              : t("REZERVOVAŤ TERAZ", "RESERVE NOW")
            }
          </Button>
          
          {/* Payment method icons */}
          <div className="mt-4 flex justify-center items-center gap-3 py-3 border-t border-gray-200">
            <div className="text-gray-400 text-xs mr-2">
              {t("Akceptované platobné metódy:", "Accepted payment methods:")}
            </div>
            <div className="flex space-x-3">
              <FaCcVisa className="text-blue-700 text-2xl" title="Visa" />
              <FaCcMastercard className="text-red-500 text-2xl" title="Mastercard" />
              <FaCcPaypal className="text-blue-800 text-2xl" title="PayPal" />
              <SiRevolut className="text-blue-600 text-2xl" title="Revolut" />
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
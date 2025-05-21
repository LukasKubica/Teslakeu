import React, { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLanguage } from "@/context/LanguageContext";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon, Clock, InfoIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format, differenceInDays } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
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

function createFormSchema(t: (sk: string, en: string) => string) {
  return z.object({
    firstName: z.string().min(2, {
      message: t("Meno musí mať aspoň 2 znaky", "First name must have at least 2 characters"),
    }),
    lastName: z.string().min(2, {
      message: t("Priezvisko musí mať aspoň 2 znaky", "Last name must have at least 2 characters"),
    }),
    email: z.string().email({
      message: t("Neplatný email", "Invalid email address"),
    }),
    phone: z.string().min(9, {
      message: t("Telefónne číslo musí mať aspoň 9 číslic", "Phone number must have at least 9 digits"),
    }),
    pickupDate: z.date({
      required_error: t("Vyberte dátum vyzdvihnutia", "Pickup date is required"),
    }),
    pickupTime: z.string({
      required_error: t("Vyberte čas vyzdvihnutia", "Pickup time is required"),
    }),
    returnDate: z.date({
      required_error: t("Vyberte dátum vrátenia", "Return date is required"),
    }),
    returnTime: z.string({
      required_error: t("Vyberte čas vrátenia", "Return time is required"),
    }),
    terms: z.literal(true, {
      errorMap: () => ({ message: t("Musíte súhlasiť s podmienkami", "You must accept the terms and conditions") })
    }),
    notes: z.string().optional(),
  }).refine(data => {
    const pickupDateTime = new Date(data.pickupDate);
    const returnDateTime = new Date(data.returnDate);
    return returnDateTime >= pickupDateTime;
  }, {
    message: t("Dátum vrátenia musí byť po dátume vyzdvihnutia", "Return date must be after pickup date"),
    path: ["returnDate"],
  });
}

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

interface BookingFormDialogProps {
  children: React.ReactNode;
}

export default function BookingFormDialog({ children }: BookingFormDialogProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalPrice, setTotalPrice] = useState<number | null>(null);
  const [depositFee] = useState(DEPOSIT_FEE);
  const [rentalPackage, setRentalPackage] = useState<string>("");
  const [daysCount, setDaysCount] = useState<number>(0);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  
  // Sample unavailable dates - in real app these would come from an API
  const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(createFormSchema(t)),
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
  const pickupTime = form.watch("pickupTime");
  const returnTime = form.watch("returnTime");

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

  // Handle date range selection with stricter validation
  const handleDateRangeSelect = useCallback((range: any) => {
    if (!range) return;
    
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
          setIsOpen(false);
        });
      }
    }, 1000);
  }, [t, toast, totalPrice, form]);
  
  // Form submission handler
  async function onSubmit(data: FormValues) {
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
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {t("Rezervácia Tesla Model 3 Performance", "Book Tesla Model 3 Performance")}
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="firstName">{t("Meno", "First Name")}</FormLabel>
                    <FormControl>
                      <Input 
                        id="firstName"
                        placeholder={t("Vaše meno", "Your first name")} 
                        {...field} 
                        className="rounded-sm" 
                        aria-required="true"
                        aria-describedby="firstName-error"
                      />
                    </FormControl>
                    <FormMessage id="firstName-error" aria-live="polite" />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="lastName">{t("Priezvisko", "Last Name")}</FormLabel>
                    <FormControl>
                      <Input 
                        id="lastName"
                        placeholder={t("Vaše priezvisko", "Your last name")} 
                        {...field} 
                        className="rounded-sm" 
                        aria-required="true"
                        aria-describedby="lastName-error"
                      />
                    </FormControl>
                    <FormMessage id="lastName-error" aria-live="polite" />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Email", "Email")}</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="email@example.com" {...field} className="rounded-sm" />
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
                      <Input placeholder="+421xxxxxxxxx" {...field} className="rounded-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* Combined date and time picker */}
            <div>
              <FormLabel className="mb-2 block">{t("Dátumy a časy prenájmu", "Rental Dates and Times")}</FormLabel>
              <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start rounded-sm text-left font-normal border h-auto py-3",
                      !pickupDate && !returnDate && "text-muted-foreground"
                    )}
                  >
                    <div className="flex items-center">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      <Clock className="mr-2 h-4 w-4" />
                      {pickupDate ? (
                        returnDate ? (
                          <span className="flex-1">
                            {format(pickupDate, "PPP")} {pickupTime || ""} - {format(returnDate, "PPP")} {returnTime || ""}
                          </span>
                        ) : (
                          <span className="flex-1">{format(pickupDate, "PPP")} {pickupTime || ""}</span>
                        )
                      ) : (
                        <span className="flex-1">{t("Vyberte dátumy a časy", "Pick dates and times")}</span>
                      )}
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="center" className="w-auto p-4 rounded-sm">
                  <div className="space-y-4">
                    <div>
                      <Calendar
                        mode="range"
                        selected={{
                          from: pickupDate,
                          to: returnDate,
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
                        <FormField
                          control={form.control}
                          name="pickupTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("Čas vyzdvihnutia", "Pickup Time")}</FormLabel>
                              <Select 
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }} 
                                defaultValue={field.value}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="rounded-sm">
                                    <SelectValue placeholder={t("Vyberte čas", "Select time")} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {timeOptions.map((time) => (
                                    <SelectItem key={time} value={time}>
                                      {time}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div>
                        <FormField
                          control={form.control}
                          name="returnTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("Čas vrátenia", "Return Time")}</FormLabel>
                              <Select 
                                onValueChange={(value) => {
                                  field.onChange(value);
                                }} 
                                defaultValue={field.value}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="rounded-sm">
                                    <SelectValue placeholder={t("Vyberte čas", "Select time")} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {timeOptions.map((time) => (
                                    <SelectItem key={time} value={time}>
                                      {time}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        onClick={() => setDatePickerOpen(false)}
                        className="bg-black text-white hover:bg-black/90 rounded-sm"
                      >
                        {t("Potvrdiť dátumy", "Confirm Dates")}
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <FormMessage>
                {form.formState.errors.pickupDate?.message || form.formState.errors.returnDate?.message}
              </FormMessage>
            </div>
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Poznámky", "Notes")}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("Akékoľvek ďalšie požiadavky alebo otázky", "Any additional requirements or questions")}
                      className="resize-none rounded-sm"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Price Summary */}
            {totalPrice && (
              <div className="border p-4 rounded-sm space-y-2">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">{t("Zhrnutie ceny", "Price Summary")}</h3>
                  {rentalPackage && (
                    <div className="text-sm text-gray-500">
                      {t("Balík:", "Package:")} <span className="font-medium">{getPackageText(rentalPackage)}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center">
                    <span>{t("Cena prenájmu", "Rental Price")}:</span>
                    {daysCount > 0 && <span className="text-xs text-gray-500 ml-1">({daysCount} {daysCount === 1 ? t("deň", "day") : t("dni", "days")})</span>}
                  </div>
                  <span>€{totalPrice}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>{t("Depozit (vrátiteľný)", "Deposit (refundable)")}:</span>
                  <span>€{depositFee}</span>
                </div>
                <div className="border-t pt-2 mt-2 flex justify-between items-center font-medium">
                  <span>{t("Celková suma", "Total Amount")}:</span>
                  <span>€{totalPrice + depositFee}</span>
                </div>
                <p className="text-xs text-gray-500">
                  {t("* Všetky ceny sú uvedené vrátane DPH", "* All prices include VAT")}
                </p>
              </div>
            )}
            
            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      {t(
                        "Súhlasím s podmienkami prenájmu a ochranou osobných údajov",
                        "I agree to the rental terms and conditions and privacy policy"
                      )}
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            
            <div className="space-y-2">
              <Button 
                type="submit" 
                className="w-full bg-black text-white hover:bg-black/90 rounded-sm"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    {t("Spracovanie...", "Processing...")}
                  </div>
                ) : (
                  t("Pokračovať na platbu", "Continue to Payment")
                )}
              </Button>
              
              <div className="text-sm text-gray-500">
                <div className="mb-1">
                  {t("Akceptované platobné metódy:", "Accepted payment methods:")}
                </div>
                <div className="flex space-x-2">
                  <FaCcVisa className="text-blue-700 text-2xl" title="Visa" />
                  <FaCcMastercard className="text-red-500 text-2xl" title="Mastercard" />
                  <FaCcPaypal className="text-blue-800 text-2xl" title="PayPal" />
                  <SiRevolut className="text-blue-600 text-2xl" title="Revolut" />
                </div>
              </div>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
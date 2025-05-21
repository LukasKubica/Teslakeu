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
import { CalendarIcon, Clock, InfoIcon, Loader2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format, differenceInDays } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import StripePaymentForm from "./StripePaymentForm";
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
  const [discountedPrice, setDiscountedPrice] = useState<number | null>(null);
  const [depositFee] = useState(DEPOSIT_FEE);
  const [rentalPackage, setRentalPackage] = useState<string>("");
  const [daysCount, setDaysCount] = useState<number>(0);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [bookingFormData, setBookingFormData] = useState<FormValues | null>(null);
  
  // Promotion states
  const [giftCardCode, setGiftCardCode] = useState<string>("");
  const [discountCode, setDiscountCode] = useState<string>("");
  const [giftCardAmount, setGiftCardAmount] = useState<number>(0);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string>("");
  const [isPromoValid, setIsPromoValid] = useState<boolean | null>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState<boolean>(false);
  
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
      
      const calculatedPrice = days * pricePerDay;
      setRentalPackage(packageId);
      setTotalPrice(calculatedPrice);
      
      // Reset discounted price when total price changes
      setDiscountedPrice(calculatedPrice);
      
      // Reset promotion messages and amounts
      setPromoMessage("");
      setIsPromoValid(null);
      setGiftCardAmount(0);
      setDiscountAmount(0);
    } else {
      setDaysCount(0);
      setTotalPrice(null);
      setDiscountedPrice(null);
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

  // Validate gift card
  const validateGiftCard = async () => {
    if (!giftCardCode.trim()) {
      toast({
        title: t("Chyba", "Error"),
        description: t("Zadajte kód darčekovej karty", "Please enter a gift card code"),
        variant: "destructive"
      });
      return;
    }
    
    if (!totalPrice) {
      toast({
        title: t("Chyba", "Error"),
        description: t("Najprv vyberte dátumy prenájmu", "Please select rental dates first"),
        variant: "destructive"
      });
      return;
    }
    
    setIsApplyingPromo(true);
    
    try {
      const response = await fetch('/api/validate-gift-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: giftCardCode,
          amount: discountedPrice || totalPrice
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsPromoValid(true);
        setPromoMessage(data.message);
        setGiftCardAmount(data.appliedValue);
        setDiscountedPrice(data.newAmount);
        
        toast({
          title: t("Darčeková karta", "Gift Card"),
          description: data.message,
        });
      } else {
        setIsPromoValid(false);
        setPromoMessage(data.message);
        
        toast({
          title: t("Neplatná darčeková karta", "Invalid Gift Card"),
          description: data.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error validating gift card:', error);
      setIsPromoValid(false);
      setPromoMessage(t(
        "Nastala chyba pri overovaní darčekovej karty", 
        "An error occurred while validating the gift card"
      ));
      
      toast({
        title: t("Chyba", "Error"),
        description: t(
          "Nastala chyba pri overovaní darčekovej karty", 
          "An error occurred while validating the gift card"
        ),
        variant: "destructive"
      });
    } finally {
      setIsApplyingPromo(false);
    }
  };
  
  // Validate discount code
  const validateDiscount = async () => {
    if (!discountCode.trim()) {
      toast({
        title: t("Chyba", "Error"),
        description: t("Zadajte zľavový kód", "Please enter a discount code"),
        variant: "destructive"
      });
      return;
    }
    
    if (!totalPrice) {
      toast({
        title: t("Chyba", "Error"),
        description: t("Najprv vyberte dátumy prenájmu", "Please select rental dates first"),
        variant: "destructive"
      });
      return;
    }
    
    setIsApplyingPromo(true);
    
    try {
      const response = await fetch('/api/validate-discount', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: discountCode,
          amount: discountedPrice || totalPrice
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsPromoValid(true);
        setPromoMessage(data.message);
        setDiscountAmount(data.discountAmount);
        setDiscountedPrice(data.newAmount);
        
        toast({
          title: t("Zľavový kód", "Discount Code"),
          description: data.message,
        });
      } else {
        setIsPromoValid(false);
        setPromoMessage(data.message);
        
        toast({
          title: t("Neplatný zľavový kód", "Invalid Discount Code"),
          description: data.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error validating discount code:', error);
      setIsPromoValid(false);
      setPromoMessage(t(
        "Nastala chyba pri overovaní zľavového kódu", 
        "An error occurred while validating the discount code"
      ));
      
      toast({
        title: t("Chyba", "Error"),
        description: t(
          "Nastala chyba pri overovaní zľavového kódu", 
          "An error occurred while validating the discount code"
        ),
        variant: "destructive"
      });
    } finally {
      setIsApplyingPromo(false);
    }
  };
  
  // Reset promotions
  const resetPromotions = () => {
    setGiftCardCode("");
    setDiscountCode("");
    setPromoMessage("");
    setIsPromoValid(null);
    setGiftCardAmount(0);
    setDiscountAmount(0);
    setDiscountedPrice(totalPrice);
    
    toast({
      title: t("Zrušené", "Reset"),
      description: t("Zľavy boli zrušené", "Promotions have been reset"),
    });
  };
  
  // Handle payment success
  const handlePaymentSuccess = useCallback(() => {
    toast({
      title: t("Platba úspešná", "Payment Successful"),
      description: t(
        "Vaša rezervácia bola potvrdená. Skontaktujeme sa s vami ohľadom detailov vyzdvihnutia.",
        "Your reservation has been confirmed. We'll contact you regarding pickup details."
      ),
    });
    
    // Reset form and state
    form.reset();
    setTotalPrice(null);
    setRentalPackage("");
    setDaysCount(0);
    setIsSubmitting(false);
    setShowPaymentForm(false);
    setBookingFormData(null);
    setIsOpen(false);
  }, [t, toast, form]);
  
  // Handle payment cancellation
  const handlePaymentCancel = useCallback(() => {
    setShowPaymentForm(false);
    setIsSubmitting(false);
  }, []);
  
  // Form submission handler
  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    // Store the form data for the payment process
    setBookingFormData(data);
    
    // Show the Stripe payment form
    setShowPaymentForm(true);
  }
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {showPaymentForm 
              ? t("Platba za rezerváciu", "Complete Your Reservation") 
              : t("Rezervácia Tesla Model 3 Performance", "Book Tesla Model 3 Performance")
            }
          </DialogTitle>
        </DialogHeader>
        
        {showPaymentForm && bookingFormData ? (
          <StripePaymentForm 
            bookingData={bookingFormData}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentCancel}
          />
        ) : (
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
                      <FormLabel htmlFor="email">{t("Email", "Email")}</FormLabel>
                      <FormControl>
                        <Input 
                          id="email"
                          type="email" 
                          placeholder="email@example.com" 
                          {...field} 
                          className="rounded-sm" 
                          aria-required="true"
                          aria-describedby="email-error"
                        />
                      </FormControl>
                      <FormMessage id="email-error" aria-live="polite" />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="phone">{t("Telefón", "Phone")}</FormLabel>
                      <FormControl>
                        <Input 
                          id="phone"
                          placeholder="+421xxxxxxxxx" 
                          {...field} 
                          className="rounded-sm" 
                          aria-required="true"
                          aria-describedby="phone-error"
                        />
                      </FormControl>
                      <FormMessage id="phone-error" aria-live="polite" />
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
                      aria-label={t("Vyberte dátumy a časy", "Select dates and times")}
                      aria-expanded={datePickerOpen}
                    >
                      <div className="flex items-center">
                        <CalendarIcon className="mr-2 h-4 w-4" aria-hidden="true" />
                        <Clock className="mr-2 h-4 w-4" aria-hidden="true" />
                        {pickupDate ? (
                          returnDate ? (
                            <span className="flex-1">
                              {format(pickupDate, "PPP")} {pickupTime || ""} - {format(returnDate, "PPP")} {returnTime || ""}
                            </span>
                          ) : (
                            <span className="flex-1">{format(pickupDate, "PPP")} {pickupTime || ""}</span>
                          )
                        ) : (
                          <span className="flex-1">{t("Vyberte dátumy a časy", "Select dates and times")}</span>
                        )}
                      </div>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 md:w-[500px]" align="start">
                    <div className="p-4 border-b">
                      <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={pickupDate}
                        selected={{
                          from: pickupDate,
                          to: returnDate,
                        }}
                        onSelect={handleDateRangeSelect}
                        numberOfMonths={2}
                        disabled={isDateUnavailable}
                        className="rounded-md border"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 p-4">
                      <div>
                        <FormField
                          control={form.control}
                          name="pickupTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("Čas vyzdvihnutia", "Pickup Time")}</FormLabel>
                              <Select 
                                onValueChange={field.onChange} 
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="w-full rounded-sm">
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
                                onValueChange={field.onChange} 
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="w-full rounded-sm">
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
                    
                    <div className="flex justify-end p-2 border-t">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setDatePickerOpen(false)}
                      >
                        {t("Hotovo", "Done")}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
              
              {/* Gift Card and Discount Code */}
              {totalPrice && pickupDate && returnDate && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Gift Card Input */}
                    <div className="space-y-2">
                      <label htmlFor="gift-card" className="block text-sm font-medium">
                        {t("Darčeková karta", "Gift Card")}
                      </label>
                      <div className="flex space-x-2">
                        <Input
                          id="gift-card"
                          placeholder={t("Kód darčekovej karty", "Gift card code")}
                          value={giftCardCode}
                          onChange={(e) => setGiftCardCode(e.target.value)}
                          className="rounded-sm"
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          size="sm"
                          onClick={validateGiftCard}
                          disabled={isApplyingPromo || !giftCardCode.trim()}
                          className="whitespace-nowrap"
                        >
                          {isApplyingPromo ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            t("Použiť", "Apply")
                          )}
                        </Button>
                      </div>
                    </div>
                    
                    {/* Discount Code Input */}
                    <div className="space-y-2">
                      <label htmlFor="discount-code" className="block text-sm font-medium">
                        {t("Zľavový kód", "Discount Code")}
                      </label>
                      <div className="flex space-x-2">
                        <Input
                          id="discount-code"
                          placeholder={t("Zľavový kód", "Discount code")}
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          className="rounded-sm"
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          size="sm"
                          onClick={validateDiscount}
                          disabled={isApplyingPromo || !discountCode.trim()}
                          className="whitespace-nowrap"
                        >
                          {isApplyingPromo ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            t("Použiť", "Apply")
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Promotion message */}
                  {promoMessage && (
                    <div 
                      className={`p-2 rounded text-sm ${
                        isPromoValid 
                          ? "bg-green-50 text-green-700 border border-green-200" 
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {promoMessage}
                      {isPromoValid && (
                        <Button
                          type="button"
                          variant="link"
                          size="sm"
                          onClick={resetPromotions}
                          className="ml-2 h-auto p-0 text-xs"
                        >
                          {t("Zrušiť", "Cancel")}
                        </Button>
                      )}
                    </div>
                  )}

                  {/* Summary */}
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h3 className="font-medium mb-2">{t("Zhrnutie rezervácie", "Booking Summary")}</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>{t("Balík", "Package")}:</span>
                        <span className="font-medium">{getPackageText(rentalPackage)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t("Počet dní", "Number of days")}:</span>
                        <span>{daysCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t("Cena za deň", "Price per day")}:</span>
                        {rentalPackage === 'day_1' && <span>€{PRICE_1_DAY}</span>}
                        {rentalPackage === 'days_2_3' && <span>€{PRICE_2_3_DAYS}</span>}
                        {rentalPackage === 'days_3_7' && <span>€{PRICE_3_7_DAYS}</span>}
                      </div>
                      <div className="flex justify-between">
                        <span>{t("Prenájom", "Rental fee")}:</span>
                        <span>€{totalPrice}</span>
                      </div>
                      
                      {/* Show discount and gift card amounts if applied */}
                      {giftCardAmount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>{t("Darčeková karta", "Gift card")}:</span>
                          <span>-€{giftCardAmount}</span>
                        </div>
                      )}
                      
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>{t("Zľava", "Discount")}:</span>
                          <span>-€{discountAmount}</span>
                        </div>
                      )}
                      
                      {/* Show discounted price if applied */}
                      {(giftCardAmount > 0 || discountAmount > 0) && (
                        <div className="flex justify-between">
                          <span>{t("Po zľave", "After discount")}:</span>
                          <span>€{discountedPrice}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between">
                        <span>{t("Vratná záloha", "Refundable deposit")}:</span>
                        <span>€{depositFee}</span>
                      </div>
                      <div className="flex justify-between font-medium pt-1 mt-1 border-t">
                        <span>{t("Celková suma", "Total amount")}:</span>
                        <span>€{(discountedPrice || totalPrice) + depositFee}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 pt-1">
                        <span>{t("Vrátane DPH", "Including VAT")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Gift Card & Promo Code */}
              <div className="space-y-4 p-4 border border-gray-200 rounded-md bg-gray-50">
                <h3 className="font-medium">{t("Darčeková karta & Zľavový kód", "Gift Card & Promo Code")}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="gift-card-code" className="block text-sm font-medium">
                      {t("Darčeková karta", "Gift Card")}
                    </label>
                    <div className="flex space-x-2">
                      <Input
                        id="gift-card-code"
                        placeholder={t("Zadajte kód darčekovej karty", "Enter gift card code")}
                        value={giftCardCode}
                        onChange={(e) => setGiftCardCode(e.target.value)}
                        className="rounded-sm"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={validateGiftCard}
                        disabled={isApplyingPromo || !giftCardCode.trim()}
                        className="whitespace-nowrap"
                      >
                        {isApplyingPromo ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          t("Použiť", "Apply")
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="discount-code" className="block text-sm font-medium">
                      {t("Zľavový kód", "Promo Code")}
                    </label>
                    <div className="flex space-x-2">
                      <Input
                        id="discount-code"
                        placeholder={t("Zadajte zľavový kód", "Enter promo code")}
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        className="rounded-sm"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={validateDiscount}
                        disabled={isApplyingPromo || !discountCode.trim()}
                        className="whitespace-nowrap"
                      >
                        {isApplyingPromo ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          t("Použiť", "Apply")
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Promotion message */}
                {promoMessage && (
                  <div 
                    className={`p-2 rounded text-sm ${
                      isPromoValid 
                        ? "bg-green-50 text-green-700 border border-green-200" 
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {promoMessage}
                    {isPromoValid && (
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        onClick={resetPromotions}
                        className="ml-2 h-auto p-0 text-xs"
                      >
                        {t("Zrušiť", "Cancel")}
                      </Button>
                    )}
                  </div>
                )}
                
                <p className="text-xs text-gray-500">
                  {t(
                    "Môžete použiť darčekovú kartu alebo zľavový kód, nie však oba naraz.",
                    "You can use either a gift card or a promo code, but not both at the same time."
                  )}
                </p>
              </div>

              {/* Additional notes */}
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="notes">
                      {t("Poznámky k rezervácii", "Booking Notes")} <span className="text-gray-500 text-sm">({t("Voliteľné", "Optional")})</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        id="notes" 
                        placeholder={t(
                          "Doplňujúce informácie k vašej rezervácii...",
                          "Additional information about your booking..."
                        )}
                        className="resize-none rounded-sm"
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Terms and conditions checkbox */}
              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="flex items-start space-x-2 space-y-0">
                    <FormControl>
                      <Checkbox
                        id="terms"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-black rounded-sm"
                        aria-required="true"
                        aria-describedby="terms-description"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel
                        htmlFor="terms"
                        className="text-sm font-medium leading-none cursor-pointer"
                      >
                        {t(
                          "Súhlasím s podmienkami prenájmu a ochranou osobných údajov",
                          "I agree to the terms and conditions and privacy policy"
                        )}
                      </FormLabel>
                      <p id="terms-description" className="text-xs text-muted-foreground">
                        {t(
                          "Prečítajte si naše podmienky prenájmu a spracovanie osobných údajov.",
                          "Please read our rental terms and conditions and how we process your personal data."
                        )}
                      </p>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              
              {/* Payment methods info */}
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">{t("Akceptované platobné metódy", "Accepted Payment Methods")}</p>
                <div className="flex space-x-3">
                  <FaCcVisa className="text-blue-800 text-2xl" title="Visa" />
                  <FaCcMastercard className="text-orange-600 text-2xl" title="Mastercard" />
                  <FaCcPaypal className="text-blue-700 text-2xl" title="PayPal" />
                  <SiRevolut className="text-blue-600 text-2xl" title="Revolut" />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black text-white hover:bg-gray-700"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("Spracovanie...", "Processing...")}
                    </span>
                  ) : (
                    t("Pokračovať na platbu", "Proceed to Payment")
                  )}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
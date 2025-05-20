import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLanguage } from "@/context/LanguageContext";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format, differenceInDays } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { FaCcVisa, FaCcMastercard, FaCcPaypal } from "react-icons/fa";
import { SiRevolut } from "react-icons/si";
import TermsAndConditionsDialog from "./TermsAndConditionsDialog";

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

interface SimpleBookingDialogProps {
  children: React.ReactNode;
}

export default function SimpleBookingDialog({ children }: SimpleBookingDialogProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalPrice, setTotalPrice] = useState<number | null>(null);
  const [depositFee] = useState(DEPOSIT_FEE);
  const [rentalPackage, setRentalPackage] = useState<string>("");
  const [daysCount, setDaysCount] = useState<number>(0);
  
  // Sample unavailable dates - in real app these would come from an API
  const [unavailableDates] = useState<Date[]>([]);
  
  // Define time options for pickup and return
  const timeOptions = [
    "08:00", "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
  ];
  
  const form = useForm<FormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: "",
    },
  });

  const pickupDate = form.watch("pickupDate");
  const returnDate = form.watch("returnDate");
  
  // Determine if a date is unavailable (already booked)
  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(unavailableDate => 
      unavailableDate.getDate() === date.getDate() &&
      unavailableDate.getMonth() === date.getMonth() &&
      unavailableDate.getFullYear() === date.getFullYear()
    );
  };
  
  // Calculate total price based on rental duration
  useEffect(() => {
    if (pickupDate && returnDate) {
      const days = differenceInDays(returnDate, pickupDate) + 1; // Include both pickup and return days
      setDaysCount(days);
      
      let pricePerDay = PRICE_1_DAY;
      if (days >= 3 && days <= 7) {
        pricePerDay = PRICE_3_7_DAYS;
        setRentalPackage("3-7");
      } else if (days >= 2 && days < 3) {
        pricePerDay = PRICE_2_3_DAYS;
        setRentalPackage("2-3");
      } else {
        setRentalPackage("1");
      }
      
      setTotalPrice(days * pricePerDay);
    } else {
      setTotalPrice(null);
      setDaysCount(0);
      setRentalPackage("");
    }
  }, [pickupDate, returnDate]);
  
  // Helper function to get package text
  const getPackageText = (packageType: string) => {
    switch (packageType) {
      case "1":
        return t("1 deň", "1 day");
      case "2-3":
        return t("2-3 dni", "2-3 days");
      case "3-7":
        return t("3-7 dní", "3-7 days");
      default:
        return "";
    }
  };
  
  // Handle form submission
  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    try {
      // In a real app, you would send the data to your API here
      console.log("Form submitted:", data);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: t("Rezervácia úspešná", "Booking Successful"),
        description: t(
          "Vaša rezervácia bola úspešne odoslaná. Čoskoro vás budeme kontaktovať.",
          "Your booking has been successfully submitted. We will contact you shortly."
        ),
      });
      
      form.reset();
      setIsOpen(false);
    } catch (error) {
      toast({
        title: t("Chyba", "Error"),
        description: t(
          "Pri odosielaní rezervácie sa vyskytla chyba. Skúste to prosím znova.",
          "There was an error submitting your booking. Please try again."
        ),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("Rezervujte si Tesla Model 3", "Book your Tesla Model 3")}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Date and Time Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("Detaily prenájmu", "Rental Details")}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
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
                                variant="outline"
                                className={cn(
                                  "w-full pl-3 text-left font-normal rounded-sm",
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
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="space-y-2">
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
                                variant="outline"
                                className={cn(
                                  "w-full pl-3 text-left font-normal rounded-sm",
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
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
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
                
                <div className="space-y-2">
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

              {/* Price Summary */}
              {totalPrice && (
                <div className="border p-4 rounded-sm space-y-2 mt-4">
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
                    <span>€{totalPrice || 0}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>{t("Depozit (vrátiteľný)", "Deposit (refundable)")}:</span>
                    <span>€{depositFee}</span>
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between items-center font-medium">
                    <span>{t("Celková suma", "Total Amount")}:</span>
                    <span>€{(totalPrice || 0) + depositFee}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {t("* Všetky ceny sú uvedené vrátane DPH", "* All prices include VAT")}
                  </p>
                </div>
              )}
            </div>
            
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("Osobné údaje", "Personal Information")}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("Meno", "First Name")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={t("Zadajte svoje meno", "Enter your first name")} 
                          className="rounded-sm" 
                          {...field} 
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
                          placeholder={t("Zadajte svoje priezvisko", "Enter your last name")} 
                          className="rounded-sm" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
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
                        <Input 
                          type="email" 
                          placeholder={t("Zadajte svoj email", "Enter your email")} 
                          className="rounded-sm" 
                          {...field} 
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
                          placeholder={t("Zadajte svoje telefónne číslo", "Enter your phone number")} 
                          className="rounded-sm" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Poznámky", "Notes")}</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder={t("Akékoľvek dodatočné informácie k vášmu prenájmu...", "Any additional information about your rental...")} 
                        className="resize-none rounded-sm" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* Payment Methods */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("Platba", "Payment")}</h3>
              <p className="text-sm text-gray-500">
                {t(
                  "Platbu môžete vykonať na mieste alebo prevodom. Akceptujeme všetky bežné platobné metódy.",
                  "Payment can be made on-site or by transfer. We accept all common payment methods."
                )}
              </p>
              
              <div className="flex items-center justify-center space-x-4 py-4">
                <FaCcVisa size={40} className="text-blue-600" />
                <FaCcMastercard size={40} className="text-red-500" />
                <FaCcPaypal size={40} className="text-blue-700" />
                <SiRevolut size={35} className="text-blue-500" />
              </div>
            </div>
            
            {/* Terms and Conditions */}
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
                    <FormLabel className="text-sm font-normal">
                      {t(
                        "Súhlasím s",
                        "I agree to the"
                      )}{" "}
                      <TermsAndConditionsDialog>
                        <span className="text-primary underline cursor-pointer">
                          {t("podmienkami prenájmu", "rental terms and conditions")}
                        </span>
                      </TermsAndConditionsDialog>
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            
            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isSubmitting} className="rounded-sm">
                {isSubmitting ? 
                  t("Odosielanie...", "Submitting...") : 
                  t("Odoslať rezerváciu", "Submit Booking")
                }
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
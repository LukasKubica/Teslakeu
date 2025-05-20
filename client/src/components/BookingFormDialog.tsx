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
import { CalendarIcon, Check } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const hours = Array.from({ length: 12 }, (_, i) => i + 8).map(h => ({ 
  value: h < 10 ? `0${h}:00` : `${h}:00`,
  label: h < 10 ? `0${h}:00` : `${h}:00`
}));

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
    acceptTerms: z.boolean().refine(val => val === true, {
      message: t("Musíte súhlasiť s podmienkami", "You must accept the terms and conditions"),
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
  const [depositFee] = useState(400);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: "",
      acceptTerms: false,
    },
  });

  const watchPickupDate = form.watch("pickupDate");
  const watchReturnDate = form.watch("returnDate");

  // Calculate price based on selected dates
  const calculatePrice = () => {
    if (!watchPickupDate || !watchReturnDate) {
      setTotalPrice(null);
      return;
    }

    const pickup = new Date(watchPickupDate);
    const returnDate = new Date(watchReturnDate);
    const diffTime = Math.abs(returnDate.getTime() - pickup.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // 1 day: €200, 2-3 days: €150/day, 3-7 days: €120/day
    let dailyRate = 200; // Default for 1 day
    if (diffDays >= 3 && diffDays <= 7) {
      dailyRate = 120;
    } else if (diffDays >= 2 && diffDays <= 3) {
      dailyRate = 150;
    }

    const rentalPrice = dailyRate * diffDays;
    setTotalPrice(rentalPrice);
  };

  // Recalculate price when dates change
  React.useEffect(() => {
    calculatePrice();
  }, [watchPickupDate, watchReturnDate]);

  // Handle form submission
  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    try {
      // Submit form data to backend (commented out for now, add later when backend is ready)
      // const response = await fetch("/api/booking", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(data),
      // });
      
      // For now, simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: t("Rezervácia odoslaná!", "Booking submitted!"),
        description: t(
          "Ďakujeme za vašu rezerváciu. Čoskoro sa vám ozveme.",
          "Thank you for your booking. We'll contact you shortly."
        ),
      });
      
      form.reset();
      setIsOpen(false);
    } catch (error) {
      toast({
        title: t("Chyba", "Error"),
        description: t(
          "Nastala chyba pri odosielaní rezervácie. Skúste to znova neskôr.",
          "There was an error submitting your booking. Please try again later."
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
                    <FormLabel>{t("Meno", "First Name")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("Vaše meno", "Your first name")} {...field} />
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
                      <Input placeholder={t("Vaše priezvisko", "Your last name")} {...field} />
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
                      <Input type="email" placeholder="email@example.com" {...field} />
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
                      <Input placeholder="+421xxxxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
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
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>{t("Vyberte dátum", "Select date")}</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={(date) => {
                              field.onChange(date);
                              calculatePrice();
                            }}
                            disabled={(date) => date < new Date()}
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
                  name="pickupTime"
                  render={({ field }) => (
                    <FormItem className="mt-2">
                      <FormLabel>{t("Čas vyzdvihnutia", "Pickup Time")}</FormLabel>
                      <Select onValueChange={(value) => field.onChange(value)} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t("Vyberte čas", "Select time")} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {hours.map((hour) => (
                            <SelectItem key={hour.value} value={hour.value}>
                              {hour.label}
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
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>{t("Vyberte dátum", "Select date")}</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={(date) => {
                              field.onChange(date);
                              calculatePrice();
                            }}
                            disabled={(date) => 
                              date < new Date() || (watchPickupDate && date < watchPickupDate)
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
                    <FormItem className="mt-2">
                      <FormLabel>{t("Čas vrátenia", "Return Time")}</FormLabel>
                      <Select onValueChange={(value) => field.onChange(value)} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t("Vyberte čas", "Select time")} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {hours.map((hour) => (
                            <SelectItem key={hour.value} value={hour.value}>
                              {hour.label}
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
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Poznámky", "Notes")}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("Akékoľvek ďalšie požiadavky alebo otázky", "Any additional requirements or questions")}
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Price Summary */}
            {totalPrice && (
              <div className="border p-4 rounded-md space-y-2">
                <h3 className="font-medium">{t("Zhrnutie ceny", "Price Summary")}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span>{t("Cena prenájmu", "Rental Price")}:</span>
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
              name="acceptTerms"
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
            
            <Button 
              type="submit" 
              className="w-full bg-black text-white hover:bg-black/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  {t("Odosielanie...", "Submitting...")}
                </div>
              ) : (
                t("Potvrdiť rezerváciu", "Confirm Booking")
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/LanguageContext';
import { Loader2 } from 'lucide-react';

// Load Stripe outside component to avoid recreating Stripe object on re-renders
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface PaymentFormProps {
  clientSecret: string;
  onSuccess: () => void;
  onCancel: () => void;
}

// Inner Payment Form that uses the Stripe hooks
function PaymentForm({ clientSecret, onSuccess, onCancel }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't loaded yet
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      // Confirm the payment
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin, // Redirect after successful payment
        },
        redirect: 'if_required',
      });

      if (error) {
        setErrorMessage(error.message || t("Nastala chyba pri spracovaní platby", "An error occurred while processing your payment"));
        toast({
          title: t("Chyba platby", "Payment Error"),
          description: error.message || t("Nastala chyba pri spracovaní platby", "An error occurred while processing your payment"),
          variant: "destructive",
        });
      } else {
        // Payment succeeded
        toast({
          title: t("Platba úspešná", "Payment Successful"),
          description: t(
            "Vaša rezervácia bola potvrdená. Obdržíte potvrdzujúci email.", 
            "Your reservation has been confirmed. You will receive a confirmation email."
          ),
        });
        onSuccess();
      }
    } catch (err: any) {
      setErrorMessage(err.message || t("Nastala neočakávaná chyba", "An unexpected error occurred"));
      toast({
        title: t("Chyba platby", "Payment Error"),
        description: err.message || t("Nastala neočakávaná chyba", "An unexpected error occurred"),
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMessage && (
        <div className="bg-red-50 p-4 rounded-md border border-red-200 text-red-600 mb-4">
          {errorMessage}
        </div>
      )}
      
      <PaymentElement />
      
      <div className="flex justify-between mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isProcessing}
        >
          {t("Zrušiť", "Cancel")}
        </Button>
        
        <Button 
          type="submit" 
          disabled={!stripe || isProcessing}
          className="bg-black text-white hover:bg-gray-800"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("Spracovanie...", "Processing...")}
            </>
          ) : (
            t("Zaplatiť", "Pay Now")
          )}
        </Button>
      </div>
    </form>
  );
}

interface StripePaymentFormProps {
  bookingData: any;
  onSuccess: () => void;
  onCancel: () => void;
}

// Wrapper component that handles the API call to get the payment intent
export default function StripePaymentForm({ 
  bookingData, 
  onSuccess, 
  onCancel 
}: StripePaymentFormProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();
  const { toast } = useToast();

  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingData),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || t(
            "Nastala chyba pri vytváraní platby", 
            "An error occurred while creating the payment"
          ));
        }
        
        if (!data.success || !data.clientSecret) {
          throw new Error(t(
            "Nepodarilo sa získať platobné údaje", 
            "Failed to get payment details"
          ));
        }
        
        setClientSecret(data.clientSecret);
        setPaymentDetails({
          totalAmount: data.totalAmount,
          rentalPrice: data.rentalPrice,
          depositFee: data.depositFee,
          days: data.days,
        });
      } catch (err: any) {
        setError(err.message);
        toast({
          title: t("Chyba pri inicializácii platby", "Payment Initialization Error"),
          description: err.message,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    createPaymentIntent();
  }, [bookingData, t, toast]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">
          {t("Pripravujeme platbu...", "Preparing payment...")}
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-md border border-red-200 text-red-600">
        <h3 className="font-semibold mb-2">
          {t("Nepodarilo sa inicializovať platbu", "Failed to initialize payment")}
        </h3>
        <p>{error}</p>
        <Button 
          onClick={onCancel} 
          className="mt-4"
        >
          {t("Späť", "Go Back")}
        </Button>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200 text-yellow-800">
        {t(
          "Nepodarilo sa získať platobné údaje. Skúste znova neskôr.", 
          "Could not retrieve payment details. Please try again later."
        )}
        <Button 
          onClick={onCancel} 
          className="mt-4"
        >
          {t("Späť", "Go Back")}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {paymentDetails && (
        <div className="mb-6 border-b pb-4">
          <h3 className="font-semibold text-lg mb-2">
            {t("Zhrnutie platby", "Payment Summary")}
          </h3>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>{t("Počet dní", "Number of days")}</span>
              <span>{paymentDetails.days}</span>
            </div>
            <div className="flex justify-between">
              <span>{t("Cena prenájmu", "Rental price")}</span>
              <span>€{paymentDetails.rentalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>{t("Vratná záloha", "Refundable deposit")}</span>
              <span>€{paymentDetails.depositFee}</span>
            </div>
            <div className="flex justify-between font-bold mt-2 pt-2 border-t">
              <span>{t("Celková suma", "Total amount")}</span>
              <span>€{paymentDetails.totalAmount}</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {t(
                "* Vratná záloha Vám bude vrátená pri vrátení vozidla v poriadku", 
                "* Refundable deposit will be returned when the vehicle is returned in good condition"
              )}
            </div>
          </div>
        </div>
      )}
      
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <PaymentForm 
          clientSecret={clientSecret} 
          onSuccess={onSuccess} 
          onCancel={onCancel} 
        />
      </Elements>
    </div>
  );
}
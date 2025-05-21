import Stripe from "stripe";

// Initialize Stripe with the secret key
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing required Stripe secret: STRIPE_SECRET_KEY");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-04-30.basil",
});

// Price constants
const PRICE_1_DAY = 200;  // €200/day for 1 day
const PRICE_2_3_DAYS = 150;  // €150/day for 2-3 days
const PRICE_3_7_DAYS = 120;  // €120/day for 3-7 days
const DEPOSIT_FEE = 400;  // €400 deposit fee

// Calculate the price based on the rental duration
export function calculatePrice(days: number): number {
  let dailyRate: number;
  
  if (days === 1) {
    dailyRate = PRICE_1_DAY;
  } else if (days >= 2 && days <= 3) {
    dailyRate = PRICE_2_3_DAYS;
  } else {
    dailyRate = PRICE_3_7_DAYS;
  }
  
  return days * dailyRate;
}

// Calculate total price including deposit
export function calculateTotalPrice(days: number): number {
  return calculatePrice(days) + DEPOSIT_FEE;
}

// Create a payment intent for booking
export async function createPaymentIntent(bookingData: any) {
  try {
    // Calculate number of days
    const pickupDate = new Date(bookingData.pickupDate);
    const returnDate = new Date(bookingData.returnDate);
    const days = Math.ceil((returnDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    // Calculate the amount
    const rentalPrice = calculatePrice(days);
    const totalAmount = rentalPrice + DEPOSIT_FEE;
    
    // Create a payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to cents
      currency: "eur",
      metadata: {
        firstName: bookingData.firstName,
        lastName: bookingData.lastName,
        email: bookingData.email,
        phone: bookingData.phone,
        days: days.toString(),
        pickupDate: bookingData.pickupDate.toString(),
        returnDate: bookingData.returnDate.toString(),
        rentalPrice: rentalPrice.toString(),
        depositFee: DEPOSIT_FEE.toString(),
        totalAmount: totalAmount.toString(),
      },
    });
    
    return {
      clientSecret: paymentIntent.client_secret,
      totalAmount,
      rentalPrice,
      depositFee: DEPOSIT_FEE,
      days
    };
  } catch (error: any) {
    console.error("Error creating payment intent:", error);
    throw new Error(`Failed to create payment intent: ${error.message}`);
  }
}
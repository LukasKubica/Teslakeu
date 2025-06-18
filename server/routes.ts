import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createPaymentIntent } from "./payments";
import { validateGiftCard, applyGiftCard, validateDiscountCode, applyDiscountCode } from "./promotions";
import { sendContactEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // API endpoint for validating gift cards
  app.post("/api/validate-gift-card", (req: Request, res: Response) => {
    try {
      const { code, amount } = req.body;
      
      if (!code) {
        return res.status(400).json({ 
          success: false, 
          message: "Gift card code is required" 
        });
      }
      
      if (!amount) {
        return res.status(400).json({
          success: false,
          message: "Amount is required to apply gift card"
        });
      }
      
      const result = applyGiftCard(code, amount);
      
      return res.json({
        success: result.success,
        message: result.message,
        newAmount: result.newAmount,
        appliedValue: result.appliedValue
      });
    } catch (error: any) {
      console.error("Error validating gift card:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to validate gift card"
      });
    }
  });
  
  // API endpoint for validating discount codes
  app.post("/api/validate-discount", (req: Request, res: Response) => {
    try {
      const { code, amount } = req.body;
      
      if (!code) {
        return res.status(400).json({ 
          success: false, 
          message: "Discount code is required" 
        });
      }
      
      if (!amount) {
        return res.status(400).json({
          success: false,
          message: "Amount is required to apply discount"
        });
      }
      
      const result = applyDiscountCode(code, amount);
      
      return res.json({
        success: result.success,
        message: result.message,
        newAmount: result.newAmount,
        discountAmount: result.discountAmount
      });
    } catch (error: any) {
      console.error("Error validating discount code:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to validate discount code"
      });
    }
  });
  // API endpoint for creating a Stripe payment intent
  app.post("/api/create-payment-intent", async (req: Request, res: Response) => {
    try {
      const bookingData = req.body;
      
      if (!bookingData) {
        return res.status(400).json({ 
          success: false, 
          message: "No booking data provided" 
        });
      }
      
      const paymentData = await createPaymentIntent(bookingData);
      
      res.status(200).json({
        success: true,
        clientSecret: paymentData.clientSecret,
        totalAmount: paymentData.totalAmount,
        rentalPrice: paymentData.rentalPrice,
        depositFee: paymentData.depositFee,
        days: paymentData.days
      });
    } catch (error: any) {
      console.error("Payment intent creation error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create payment intent"
      });
    }
  });
  
  // API endpoint to handle booking submissions
  app.post("/api/bookings", async (req, res) => {
    try {
      // Validate the form data here
      const { firstName, lastName, email, phone, pickupDate, returnDate, model, notes } = req.body;
      
      // In a real implementation, we would save this to a database
      // Here we just return a successful response
      
      res.status(200).json({ 
        success: true, 
        message: "Booking request received. We will contact you shortly to confirm your reservation."
      });
    } catch (error) {
      console.error("Error processing booking:", error);
      res.status(500).json({ 
        success: false, 
        message: "There was an error processing your booking. Please try again." 
      });
    }
  });
  
  // API endpoint to handle contact form submissions
  app.post("/api/send-contact-email", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      
      // Validate the form data
      if (!name || !email || !subject || !message) {
        return res.status(400).json({
          success: false,
          message: "All fields are required"
        });
      }
      
      console.log("Contact form submission:", { name, email, subject, message });
      
      // Get recipient email from environment variable or use default
      const recipientEmail = process.env.CONTACT_EMAIL || "info@teslak.eu";
      
      // Try to send email using configured email provider
      const emailSent = await sendContactEmail({ name, email, subject, message }, recipientEmail);
      
      if (emailSent) {
        res.status(200).json({
          success: true,
          message: "Message sent successfully. We'll respond as soon as possible."
        });
      } else {
        // Email sending failed, but we still log the submission
        console.log(`Email configuration not ready. Contact form submission logged for manual follow-up:`, { name, email, subject, message, recipientEmail });
        
        res.status(200).json({
          success: true,
          message: "Message received. We'll respond as soon as possible."
        });
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to send message. Please try again later."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

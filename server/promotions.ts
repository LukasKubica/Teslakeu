/**
 * This file handles gift cards and discount codes for the Tesla rental service
 */

// Sample gift cards (in a real app, these would be stored in a database)
interface GiftCard {
  code: string;
  value: number;
  isUsed: boolean;
  expiryDate: Date | null;
}

// Sample discount codes
interface DiscountCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minAmount?: number;
  maxDiscount?: number;
  expiryDate: Date | null;
  usesLeft: number | null; // null means unlimited uses
}

// In-memory storage for demo purposes
// In a real app, this would be stored in a database
const giftCards: GiftCard[] = [
  { code: 'TESLA100', value: 100, isUsed: false, expiryDate: new Date('2025-12-31') },
  { code: 'GIFT50', value: 50, isUsed: false, expiryDate: new Date('2025-12-31') },
  { code: 'GIFT25', value: 25, isUsed: false, expiryDate: new Date('2025-12-31') },
];

const discountCodes: DiscountCode[] = [
  { 
    code: 'WELCOME10', 
    type: 'percentage', 
    value: 10, 
    expiryDate: new Date('2025-12-31'),
    usesLeft: null 
  },
  { 
    code: 'SUMMER2023', 
    type: 'percentage', 
    value: 15, 
    minAmount: 200,
    maxDiscount: 50,
    expiryDate: new Date('2025-12-31'),
    usesLeft: 100 
  },
  { 
    code: 'FIRST20', 
    type: 'fixed', 
    value: 20, 
    minAmount: 150,
    expiryDate: new Date('2025-12-31'),
    usesLeft: 50 
  }
];

/**
 * Validate a gift card
 * @param code The gift card code to validate
 * @returns Information about the gift card if valid, null otherwise
 */
export function validateGiftCard(code: string): { valid: boolean; message: string; value?: number } {
  const giftCard = giftCards.find(gc => gc.code === code);
  
  if (!giftCard) {
    return { valid: false, message: 'Invalid gift card code' };
  }
  
  if (giftCard.isUsed) {
    return { valid: false, message: 'Gift card has already been used' };
  }
  
  if (giftCard.expiryDate && giftCard.expiryDate < new Date()) {
    return { valid: false, message: 'Gift card has expired' };
  }
  
  return { valid: true, message: 'Gift card is valid', value: giftCard.value };
}

/**
 * Apply a gift card to a total amount
 * @param code The gift card code to apply
 * @param amount The amount to apply the gift card to
 * @returns The new amount after applying the gift card and information about the application
 */
export function applyGiftCard(code: string, amount: number): { 
  success: boolean; 
  message: string; 
  newAmount: number;
  appliedValue?: number;
} {
  const validation = validateGiftCard(code);
  
  if (!validation.valid) {
    return {
      success: false,
      message: validation.message,
      newAmount: amount
    };
  }
  
  const giftCard = giftCards.find(gc => gc.code === code)!;
  const appliedValue = Math.min(giftCard.value, amount);
  const newAmount = Math.max(0, amount - appliedValue);
  
  // In a real app, we would mark the gift card as used here
  // giftCard.isUsed = true;
  
  return {
    success: true,
    message: `Gift card applied successfully: -€${appliedValue}`,
    newAmount,
    appliedValue
  };
}

/**
 * Validate a discount code
 * @param code The discount code to validate
 * @param amount The amount to apply the discount to (for minimum amount validation)
 * @returns Information about the discount code if valid, error details if invalid
 */
export function validateDiscountCode(code: string, amount: number): { 
  valid: boolean; 
  message: string; 
  type?: 'percentage' | 'fixed';
  value?: number;
  maxDiscount?: number;
} {
  const discountCode = discountCodes.find(dc => dc.code === code);
  
  if (!discountCode) {
    return { valid: false, message: 'Invalid discount code' };
  }
  
  if (discountCode.expiryDate && discountCode.expiryDate < new Date()) {
    return { valid: false, message: 'Discount code has expired' };
  }
  
  if (discountCode.usesLeft !== null && discountCode.usesLeft <= 0) {
    return { valid: false, message: 'Discount code has reached its usage limit' };
  }
  
  if (discountCode.minAmount && amount < discountCode.minAmount) {
    return { 
      valid: false, 
      message: `Discount code requires a minimum order of €${discountCode.minAmount}` 
    };
  }
  
  return { 
    valid: true, 
    message: 'Discount code is valid', 
    type: discountCode.type,
    value: discountCode.value,
    maxDiscount: discountCode.maxDiscount
  };
}

/**
 * Apply a discount code to a total amount
 * @param code The discount code to apply
 * @param amount The amount to apply the discount to
 * @returns The new amount after applying the discount and information about the application
 */
export function applyDiscountCode(code: string, amount: number): { 
  success: boolean; 
  message: string; 
  newAmount: number;
  discountAmount?: number;
} {
  const validation = validateDiscountCode(code, amount);
  
  if (!validation.valid) {
    return {
      success: false,
      message: validation.message,
      newAmount: amount
    };
  }
  
  const discountCode = discountCodes.find(dc => dc.code === code)!;
  let discountAmount = 0;
  
  if (discountCode.type === 'percentage') {
    discountAmount = Math.round((amount * discountCode.value) / 100);
    
    // Apply maximum discount if applicable
    if (discountCode.maxDiscount && discountAmount > discountCode.maxDiscount) {
      discountAmount = discountCode.maxDiscount;
    }
  } else {
    // Fixed discount
    discountAmount = Math.min(discountCode.value, amount);
  }
  
  const newAmount = Math.max(0, amount - discountAmount);
  
  // In a real app, we would decrement the usesLeft counter here
  // if (discountCode.usesLeft !== null) {
  //   discountCode.usesLeft -= 1;
  // }
  
  return {
    success: true,
    message: `Discount applied successfully: -€${discountAmount} ${discountCode.type === 'percentage' ? `(${discountCode.value}%)` : ''}`,
    newAmount,
    discountAmount
  };
}
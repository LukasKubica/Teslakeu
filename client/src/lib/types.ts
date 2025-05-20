export interface ModelFeature {
  icon: string;
  text: string;
}

export interface TeslaModel {
  id: string;
  name: string;
  performance: string;
  price: string;
  included: string;
  image: string;
  features: ModelFeature[];
}

export interface PricingOption {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  period: string;
  features: string[];
  popular: boolean;
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pickupDate: string;
  returnDate: string;
  model: string;
  notes?: string;
}

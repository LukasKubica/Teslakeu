import { TeslaModel, PricingOption } from './types';

export const models: TeslaModel[] = [
  {
    id: "model_3_performance",
    name: "Model 3 Performance",
    performance: "3.1s 0-100 km/h | 261 km/h",
    price: "€150 / day",
    included: "500 km included",
    image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
    features: [
      {
        icon: "bolt",
        text: "Dual Motor AWD"
      },
      {
        icon: "road",
        text: "Performance Upgrade"
      },
      {
        icon: "car",
        text: "Full Self-Driving Capability"
      }
    ]
  },
  {
    id: "model_y",
    name: "Model Y Long Range",
    performance: "4.8s 0-100 km/h | 217 km/h",
    price: "€180 / day",
    included: "500 km included",
    image: "https://images.unsplash.com/photo-1617704548623-340376564e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
    features: [
      {
        icon: "bolt",
        text: "Dual Motor AWD"
      },
      {
        icon: "car",
        text: "7 Seat Configuration"
      },
      {
        icon: "car",
        text: "Full Self-Driving Capability"
      }
    ]
  },
  {
    id: "model_s_plaid",
    name: "Model S Plaid",
    performance: "2.1s 0-100 km/h | 322 km/h",
    price: "€250 / day",
    included: "500 km included",
    image: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
    features: [
      {
        icon: "bolt",
        text: "Tri Motor AWD"
      },
      {
        icon: "road",
        text: "1,020 hp"
      },
      {
        icon: "car",
        text: "Full Self-Driving Capability"
      }
    ]
  }
];

export const pricingOptions: PricingOption[] = [
  {
    id: "day_trip",
    title: "Day Trip",
    subtitle: "Perfect for a quick experience",
    price: "€150",
    period: "/day",
    features: [
      "24-hour rental",
      "300 km included",
      "Comprehensive insurance",
      "Free charging",
      "24/7 support"
    ],
    popular: false
  },
  {
    id: "weekend",
    title: "Weekend Getaway",
    subtitle: "Enjoy a full weekend with Tesla",
    price: "€399",
    period: "/weekend",
    features: [
      "3-day rental (Fri-Sun)",
      "800 km included",
      "Comprehensive insurance",
      "Free charging",
      "24/7 support",
      "Free delivery within city"
    ],
    popular: true
  },
  {
    id: "weekly",
    title: "Weekly Explorer",
    subtitle: "Extended adventure package",
    price: "€899",
    period: "/week",
    features: [
      "7-day rental",
      "2000 km included",
      "Comprehensive insurance",
      "Free charging",
      "24/7 support",
      "Free delivery & pickup"
    ],
    popular: false
  }
];

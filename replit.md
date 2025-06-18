# TeslaK.eu - Tesla Rental Platform

## Overview

TeslaK.eu is a premium Tesla Model 3 Performance rental platform based in Bratislava. The application provides a sleek, modern web interface for customers to book Tesla rentals with comprehensive features including payment processing, gift cards, multilingual support, and an admin dashboard for reservation management.

## System Architecture

The application follows a full-stack architecture with a clear separation between client and server:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Animation**: Framer Motion for smooth animations and transitions
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: Built-in session handling
- **Payment Processing**: Stripe integration for secure payments
- **Email Service**: SendGrid for transactional emails

## Key Components

### Core Features
1. **Tesla Model Showcase**: Interactive 3D model viewer and detailed specifications
2. **Booking System**: Multi-step booking form with date selection and pricing calculation
3. **Payment Integration**: Stripe-powered payment processing with multiple payment methods
4. **Gift Card System**: Purchase and redemption of gift cards
5. **Multilingual Support**: Slovak and English language switching
6. **Admin Dashboard**: Reservation management and analytics
7. **Contact System**: Integrated contact forms with email notifications

### UI/UX Components
- Responsive design optimized for desktop and mobile
- Accessibility improvements with WCAG compliance features
- SEO optimization with meta tags and structured data
- Google Analytics integration for tracking
- Back-to-top functionality and smooth scrolling

### Business Logic
- Dynamic pricing based on rental duration (1 day: €200, 2-3 days: €150/day, 3-7 days: €120/day)
- €400 refundable deposit system
- Kilometer allowances per package
- Promotional code and gift card validation

## Data Flow

1. **User Journey**: Landing page → Model selection → Booking form → Payment → Confirmation
2. **Admin Flow**: Login → Dashboard → Reservation management → Status updates
3. **Payment Flow**: Form submission → Stripe processing → Database update → Email confirmation
4. **Gift Card Flow**: Purchase → Email delivery → Redemption during booking

## External Dependencies

### Payment & Communication
- **Stripe**: Payment processing and subscription management
- **SendGrid**: Email delivery service for notifications and confirmations

### UI & Development
- **Radix UI**: Accessible component primitives
- **Google Model Viewer**: 3D model rendering
- **Google Analytics**: User behavior tracking and conversion metrics

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database queries and migrations

## Deployment Strategy

The application is configured for deployment on Replit with autoscaling capabilities:

- **Development**: `npm run dev` - Runs Vite dev server with hot reload
- **Build**: `npm run build` - Creates optimized production bundle
- **Production**: `npm run start` - Serves built application via Express
- **Database**: Automatic PostgreSQL provisioning via Replit modules
- **Environment**: Configured for Node.js 20 with web and PostgreSQL modules

The build process uses Vite for client-side bundling and esbuild for server-side bundling, ensuring optimal performance and compatibility.

## Changelog

```
Changelog:
- June 18, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```
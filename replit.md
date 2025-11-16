# CropAI Advisor - Next.js

## Overview

CropAI Advisor is a Next.js application that provides AI-powered crop recommendations based on soil and environmental parameters. Built with Next.js 15, it uses the App Router architecture and is optimized for deployment on Vercel and Replit.

## Technology Stack

### Frontend & Backend
- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **Framer Motion** for animations
- **TanStack Query** for data fetching
- **React Hook Form** + **Zod** for form validation

### Database
- **PostgreSQL** (Neon serverless)
- **Drizzle ORM** for type-safe database access

### AI Integration
- **OpenRouter API** using Meta Llama 3.3 70B Instruct model

### Authentication
- **Firebase** (client and server SDK) for user authentication

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── actions/          # Server Actions
│   │   │   └── predict.ts    # AI prediction logic
│   │   ├── predict/          # Prediction form page
│   │   ├── history/          # Prediction history page
│   │   ├── layout.tsx        # Root layout with providers
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   ├── auth/             # Authentication components
│   │   └── providers.tsx     # React Query & Theme providers
│   ├── hooks/                # Custom React hooks
│   │   └── use-toast.ts      # Toast notification hook
│   └── lib/
│       ├── db/               # Database configuration
│       │   ├── schema.ts     # Drizzle schema
│       │   └── index.ts      # Database client
│       ├── firebase/         # Firebase configuration
│       │   ├── config.ts     # Client config
│       │   └── admin.ts      # Server config
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── drizzle.config.ts        # Drizzle ORM configuration
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── package.json             # Dependencies
```

## Features

1. **Home Page** - Hero section with features and supported crops
2. **Prediction Form** - Input soil parameters (N, P, K, pH) and environmental data (temperature, humidity, rainfall)
3. **AI Recommendations** - Get crop suggestions with confidence scores and alternatives
4. **Prediction History** - View and manage past predictions
5. **Dark/Light Theme** - Theme toggle with next-themes
6. **Responsive Design** - Mobile-first design with Tailwind CSS

## Environment Variables

Required environment variables:

```env
# Database
DATABASE_URL=postgresql://...

# OpenRouter AI
OPENROUTER_API_KEY=your_api_key_here

# Firebase (Optional)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin (Optional)
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=
```

## Development

```bash
# Install dependencies
npm install

# Push database schema
npm run db:push

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The development server runs on **http://localhost:5000**

## Database Schema

### Predictions Table
- `id` (UUID) - Primary key
- `userId` (text) - User identifier
- `nitrogen` (real) - N ratio
- `phosphorus` (real) - P ratio
- `potassium` (real) - K ratio
- `temperature` (real) - Temperature in °C
- `humidity` (real) - Humidity percentage
- `ph` (real) - pH level
- `rainfall` (real) - Rainfall in mm
- `recommendedCrop` (text) - AI-recommended crop
- `confidence` (real) - Confidence score
- `alternatives` (text) - Alternative crops (JSON)
- `createdAt` (timestamp) - Creation timestamp

## Supported Crops

rice, wheat, maize, chickpea, kidneybeans, pigeonpeas, mothbeans, mungbean, blackgram, lentil, pomegranate, banana, mango, grapes, watermelon, muskmelon, apple, orange, papaya, coconut, cotton, jute, coffee

## Deployment

### Vercel
This app is optimized for Vercel deployment:
1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Replit
Already configured to run on Replit:
- Development server on port 5000
- Workflow configured for Next.js
- PostgreSQL database integrated

## Recent Changes

- ✅ Initialized Next.js 15 project with TypeScript
- ✅ Configured Tailwind CSS with custom theme
- ✅ Set up Drizzle ORM with PostgreSQL
- ✅ Created UI component library with Radix UI
- ✅ Implemented prediction form with validation
- ✅ Integrated OpenRouter AI for crop recommendations
- ✅ Built prediction history page
- ✅ Added toast notifications
- ✅ Configured workflow for development

## Next Steps

- [ ] Add Firebase authentication
- [ ] Implement user profiles
- [ ] Add crop images to results
- [ ] Create data visualization charts
- [ ] Add export functionality (PDF/CSV)
- [ ] Implement real-time updates

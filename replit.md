# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies. The primary artifact is **Uniliv** — an Airbnb-inspired mobile app for student PG/hostel discovery in India.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo React Native (expo-router, React Query, Reanimated)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (port 8080, proxied at /api)
│   └── uniliv/             # Expo React Native mobile app
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Uniliv Mobile App (`artifacts/uniliv`)

An Airbnb-inspired student accommodation app for Indian cities. Design: minimalistic, coral red (#FF385C) primary, teal (#00A699) accent.

### Screens
- **Explore** (`app/(tabs)/index.tsx`) — search, city filters, property grid with featured horizontal scroll
- **Bookings** (`app/(tabs)/bookings.tsx`) — active/past bookings with KYC status
- **Payments** (`app/(tabs)/payments.tsx`) — payment history, pending dues, pay now modal with UPI/card/netbanking/wallet
- **Profile** (`app/(tabs)/profile.tsx`) — user info, referral code, settings, wallet balance
- **Property Detail** (`app/property/[id].tsx`) — gallery, room types, amenities, booking modal
- **Booking Detail** (`app/booking/[id].tsx`) — onboarding progress tracker, KYC actions
- **Search** (`app/search.tsx`) — AI-powered natural language search with intent parsing, quick chips, and example queries

### Components
- `PropertyCard` — card with image, amenities, price, rating
- `FilterBar` — horizontal filter pills (city/type/gender/price)
- `SearchBar` — tappable search bar leading to search screen

### Constants
- `constants/colors.ts` — full color palette
- `constants/api.ts` — API client utility, DEMO_USER_ID = "user_demo", seed functions

### Demo Data
- 6 seed properties across Delhi, Bangalore, Mumbai, Pune
- Demo user: `user_demo`
- Seed endpoints: `POST /api/seed/properties`, `POST /api/seed/demo-bookings`
- Auto-seeded on app startup via `seedData()` in `constants/api.ts`

## API Server (`artifacts/api-server`)

Express 5 API server. Routes:
- `GET/POST /api/properties` — list and create properties
- `GET /api/properties/:id` — property detail
- `GET/POST /api/bookings` — bookings (filter by userId)
- `GET /api/bookings/:id` — booking detail
- `GET/POST /api/payments` — payments (filter by userId)
- `GET /api/users/:id` — user profile (auto-creates demo user)
- `POST /api/seed/properties` — seeds 6 sample properties
- `POST /api/seed/demo-bookings` — seeds demo bookings and payments
- `POST /api/ai-search` — AI natural language search using GPT; parses query into structured filters, returns matching properties with intent summary

## AI Integration

Uses Replit OpenAI AI Integration (no API key needed, billed to Replit credits):
- Model: `gpt-5-mini` for search query parsing
- Parses: city, locality, type, gender, maxPrice, amenities, college
- Returns: intent object + summary + sorted property results

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. Always typecheck from the root: `pnpm run typecheck`.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively builds all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Database

PostgreSQL via Drizzle ORM. Tables: `users`, `properties`, `bookings`, `payments`.

Schema: `lib/db/src/schema/`

Migrations: `pnpm --filter @workspace/db run push`

# Investing View

Investing View is a web-based market intelligence and investor utility platform. It brings together stock market tools, IPO information, TradingView-powered charts, cryptocurrency tracking, financial calculators, market screeners, and curated learning resources in one responsive React application.

The project is designed for investors who want quick access to practical market data and decision-support tools without moving between multiple websites.

## Features

### Home Dashboard

The landing page provides a simple service grid that routes users to the main modules of the platform:

- IPO
- Stock Screener
- Chart
- Crypto Dashboard
- Market News
- Financial Calculators
- Varsity learning resources

### IPO View

The IPO page embeds a Trendlyne IPO widget to show current and upcoming IPO information. It is useful for tracking public issue activity from inside the application.

### Stock Market Terminal

The stock screener page provides a market terminal experience focused on Indian markets. It includes:

- NSE and BSE market context
- TradingView-powered market widgets
- Market heatmap
- Screener interface for scanning listed stocks

### InvestingView Chart

The chart module supports two market views:

- Global Markets: embedded TradingView chart for global stocks, crypto, and forex symbols.
- NSE / BSE India: custom candlestick chart built with `lightweight-charts`.

The Indian chart supports symbol search, multiple intervals, retry handling, caching, and Yahoo Finance data access through fallback proxy sources.

### Crypto Market Dashboard

The crypto dashboard fetches live cryptocurrency market data from CoinGecko and refreshes automatically. It includes:

- Top cryptocurrency market list
- Search by name or symbol
- Sorting by market fields
- 24-hour price movement data
- Sparkline chart support
- Local watchlist stored in browser storage
- Watchlist-only filtering

### Financial Calculators

The calculators page includes commonly used investment calculators:

- CAGR Calculator: calculates compound annual growth rate.
- SIP Calculator: estimates invested amount, future value, and gains.
- ROI Calculator: calculates return percentage and profit or loss.

### Learning Sources

The Varsity page links users to high-quality investor education resources. The current learning source is Zerodha Varsity.

### Authentication Foundation

The application includes a Supabase authentication provider with sign up, sign in, sign out, session persistence, and automatic token refresh. This creates a foundation for future user-specific features such as saved portfolios, personalized watchlists, or profile-based preferences.

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- shadcn/ui-style component structure
- Radix UI primitives
- Lucide React icons
- TanStack React Query
- Supabase
- TradingView widgets
- Lightweight Charts
- CoinGecko API
- Trendlyne IPO widget

## Project Structure

```text
.
├── backend/
│   ├── README.md
│   └── supabase/
│       └── config.toml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── crypto/
│   │   │   ├── market/
│   │   │   ├── screener/
│   │   │   └── ui/
│   │   ├── hooks/
│   │   ├── integrations/
│   │   │   └── supabase/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json
└── README.md
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home dashboard |
| `/ipo` | IPO widget page |
| `/screener` | Stock market terminal |
| `/chart` | Global and Indian market charts |
| `/crypto` | Crypto market dashboard |
| `/calculators` | CAGR, SIP, and ROI calculators |
| `/varsity` | Learning resources |

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm

### Install Dependencies

From the repository root:

```sh
npm run install:frontend
```

Or install directly inside the frontend folder:

```sh
cd frontend
npm install
```

### Environment Variables

The frontend Supabase client expects these Vite environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Create a `.env` file inside `frontend/` and add the values above if you want Supabase authentication to work locally.

### Run Development Server

From the repository root:

```sh
npm run dev
```

Or from the frontend folder:

```sh
cd frontend
npm run dev
```

By default, the Vite app runs using the configuration in `frontend/vite.config.ts`.

## Available Scripts

Root-level scripts forward commands to the frontend app:

```sh
npm run dev
npm run build
npm run build:dev
npm run lint
npm run preview
npm run install:frontend
```

Frontend scripts:

```sh
npm run dev
npm run build
npm run build:dev
npm run lint
npm run preview
```

## Build

Create a production build:

```sh
npm run build
```

The generated production files are written to:

```text
frontend/dist/
```

Preview the production build locally:

```sh
npm run preview
```

## Backend

The backend folder currently contains Supabase project configuration. It is prepared for future backend work such as:

- Supabase migrations
- Edge functions
- Server-side APIs
- Database policies
- User-specific investment data

Current backend file:

```text
backend/supabase/config.toml
```

## External Data And Widgets

This project uses external providers for market-related data and embedded views:

- TradingView for global charts, market widgets, heatmaps, and screeners.
- Trendlyne for IPO widget data.
- CoinGecko for cryptocurrency market data.
- Yahoo Finance chart endpoints for Indian equity candles in the custom chart component.

Because some features depend on third-party services, network access, provider availability, rate limits, or CORS proxy availability can affect the live data experience.

## Notes For Contributors

- Keep reusable UI components inside `frontend/src/components/`.
- Keep page-level route components inside `frontend/src/pages/`.
- Keep Supabase-related frontend code inside `frontend/src/integrations/supabase/`.
- Use the existing Tailwind and component patterns for new UI.
- Avoid committing secrets or real environment files.
- Run `npm run build` before sharing production changes.

## Project Purpose

Investing View aims to give investors a practical workspace for market exploration, investment calculations, live price tracking, and learning. Its contribution is to combine decision-support tools into one accessible interface so users can research opportunities, compare market movement, and make better-informed investing decisions.

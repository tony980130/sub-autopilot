# Subscription Autopilot — "SubZero" (Working Title)

## What It Does
Connects to your Gmail, automatically detects every subscription you're paying for, shows the real monthly/yearly cost, identifies overlapping services, and helps you cancel with one click. The "save me money" app.

## Our Stack (Using What We Have)
- **Email Scanning:** Gmail API via gog CLI / Google OAuth (already authenticated)
- **AI Analysis:** Gemini 3.0 Pro (parse emails, categorize subscriptions, detect amounts)
- **Database:** Supabase (PostgreSQL)
- **Frontend:** Next.js 14 + Tailwind CSS
- **Port:** 8755

## How It Works
1. User connects Gmail (OAuth — we already have this via GCP project)
2. App scans emails for subscription-related messages (receipts, billing, renewal notices)
3. Gemini parses each email → extracts: service name, amount, frequency, next billing date
4. Dashboard shows all subscriptions with total monthly burn
5. User can mark subscriptions to cancel, get direct cancel links
6. AI suggests which overlapping services to drop

## Pages
1. **Landing** (`/`) — Hero + "Connect Gmail" button
2. **Dashboard** (`/dashboard`) — All subscriptions, total cost, savings potential
3. **Subscription Detail** (`/sub/[id]`) — Full details, billing history, cancel link
4. **Savings** (`/savings`) — How much you've saved, recommendations

## MVP Features

### Gmail Scanning
- Search Gmail for keywords: "subscription", "receipt", "billing", "renewal", "payment", "invoice"
- Also search from known senders: netflix, spotify, adobe, apple, google, amazon, etc.
- Parse email body + subject for amount, service name, date
- Use Gemini to extract structured data from messy email formats

### Subscription Detection
- Service name + logo (auto-detect from email sender)
- Monthly/yearly amount (normalized to monthly for comparison)
- Billing frequency (monthly, yearly, weekly)
- Next billing date (estimated from pattern)
- Category (entertainment, productivity, cloud, fitness, etc.)
- Status: active, about to renew, recently charged

### Dashboard
- Total monthly burn (big number at top)
- Subscription cards sorted by cost
- Category breakdown (pie chart)
- "Potential savings" estimate
- Timeline of upcoming charges

### Smart Recommendations (Gemini)
- Detect overlapping services (e.g., Netflix + Disney+ + Hulu → "You have 3 streaming services")
- Cost comparison: "You pay $15.99/mo for X, but Y does the same for $9.99/mo"
- Unused detection: "No emails from Z in 3 months — still need it?"
- Annual vs monthly savings: "Switch Spotify to yearly and save $24/year"

### Cancel Assistance
- Direct links to cancellation pages for major services
- Step-by-step cancel instructions (AI-generated)
- "Cancel reminder" — set a date to cancel before renewal

## UI Design
- Dark background (#0a0a0a)
- Accent: Green for savings (#22c55e), Red for high spend (#ef4444)
- Money-focused: big numbers, clear totals
- Subscription logos auto-fetched via Clearbit Logo API (free)
- Clean cards with service branding
- Satisfying "cancelled" animation

## Supabase Tables

### subscriptions
- id (uuid, primary key)
- user_id (text) — for multi-user later
- service_name (text)
- amount (decimal)
- currency (text, default 'USD')
- frequency (text: monthly/yearly/weekly)
- monthly_amount (decimal) — normalized
- category (text)
- next_billing_date (date)
- cancel_url (text)
- status (text: active/cancelled/paused)
- email_sender (text)
- logo_url (text)
- detected_at (timestamptz)
- created_at (timestamptz default now())

### scan_history  
- id (uuid, primary key)
- scanned_at (timestamptz default now())
- emails_scanned (int)
- subscriptions_found (int)

## Gmail Search Strategy
```
Query 1: "subject:(subscription OR receipt OR billing OR renewal OR payment confirmation)"
Query 2: "from:(noreply OR billing OR payments OR no-reply OR support)"
Query 3: Specific senders list (netflix.com, spotify.com, adobe.com, etc.)
```

## Gemini Prompt
```
Analyze this email and extract subscription information. Return JSON:
{
  "is_subscription": true/false,
  "service_name": "Netflix",
  "amount": 15.99,
  "currency": "USD", 
  "frequency": "monthly",
  "next_billing_date": "2026-03-01",
  "category": "entertainment",
  "cancel_url": "https://...",
  "confidence": 0.95
}
If this is NOT a subscription email, return {"is_subscription": false}
```

## File Structure
```
sub-autopilot/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              (landing)
│   ├── dashboard/page.tsx    (main dashboard)
│   ├── sub/[id]/page.tsx     (subscription detail)
│   ├── savings/page.tsx      (savings tracker)
│   ├── api/
│   │   ├── scan/route.ts     (trigger Gmail scan)
│   │   ├── subscriptions/route.ts (CRUD)
│   │   ├── subscriptions/[id]/route.ts
│   │   ├── analyze/route.ts  (Gemini email analysis)
│   │   └── recommendations/route.ts (AI suggestions)
│   └── globals.css
├── components/
│   ├── SubCard.tsx           (subscription card with logo)
│   ├── CostSummary.tsx       (total burn display)
│   ├── CategoryChart.tsx     (pie chart breakdown)
│   ├── UpcomingCharges.tsx   (timeline of next charges)
│   ├── SavingsCard.tsx       (potential savings)
│   ├── RecommendationCard.tsx
│   ├── ScanButton.tsx        (trigger scan with progress)
│   └── Header.tsx
├── lib/
│   ├── supabase.ts
│   ├── gemini.ts
│   ├── gmail.ts              (Gmail API integration)
│   └── logos.ts              (Clearbit logo fetcher)
├── supabase-setup.sql
├── package.json
└── tailwind.config.ts
```

## Gmail API Integration
Use the Google APIs directly since we already have OAuth set up via the GCP project (tony-cli-486022).
- Client: googleapis npm package
- Auth: OAuth2 tokens from gog CLI setup
- Scopes needed: gmail.readonly

## Quality Bar
This needs to feel like it saves you money just by looking at it. Big, clear numbers. Green = good (savings). Red = attention (high spend). Every subscription card should make you think "do I really need this?"

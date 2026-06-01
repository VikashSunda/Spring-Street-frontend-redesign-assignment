# Spring Street | Precision Global Investing

A premium, institutional-grade web application built for **Spring Street Financial Advisors**, a SEBI Registered Investment Advisor offering globally diversified equity portfolios to Indian professionals.

## Architecture & Tech Stack

This project is built using modern, performance-first web technologies:

* **Framework:** Next.js 16+ (App Router)
* **Language:** TypeScript (Strict Mode)
* **Styling:** Tailwind CSS (Custom Design System)
* **Animations:** Framer Motion
* **Data Visualization:** Recharts
* **Deployment:** Vercel (Ready)

## Design System: "Editorial Dark"

The UI strictly adheres to the "Editorial Dark" design language, drawing heavy inspiration from top-tier asset managers (BlackRock, Vanguard) and wealth management platforms (Wealthfront).

**Key Principles:**
* **Typography:** `Inter` (Body), `Playfair Display` (Editorial Headlines), `JetBrains Mono` (Financial Data).
* **Color Palette:** Deep Canvas (`#080E1C`), Off-White Primary (`#F8F9FA`), and sophisticated Gold Accents (`#E5B962`).
* **Visual Hierarchy:** Data-first presentation, high contrast, minimal marketing fluff, and extensive use of micro-animations to enhance premium feel.

## Repository Structure

```text
├── app/
│   ├── contact/           # Advisory Consultation flow
│   ├── faq/               # Knowledge Base with real-time search
│   ├── products/          # Global Portfolio comparisons
│   ├── globals.css        # Tailwind config & design tokens
│   ├── layout.tsx         # Root Layout (Nav, Footer, SEO)
│   └── page.tsx           # Institutional Homepage
├── components/
│   ├── common/            # Header, Footer, PageTransitions
│   ├── sections/          # Feature blocks (Hero, Performance, Trust)
│   └── ui/                # Base primitives (Button, Badge, Cards)
├── lib/
│   ├── animations.ts      # Reusable Framer Motion variants
│   └── utils/             # Helper functions (cn for Tailwind merge)
└── public/                # Static assets (fonts, SVGs)
```

## Production Audit & Optimizations

This application has undergone a strict production sweep:
1. **Accessibility:** 100% compliant. All functional SVGs and interactive elements possess `aria-labels`. High contrast ratios maintained throughout.
2. **Mobile Responsiveness:** Fluid scaling from `390px` to `1440px`. Complex data tables (`HoldingsTable`, `ProductComparison`) utilize `overflow-x-auto` for seamless touch scrolling.
3. **Performance:** Heavy charts and animations are lazily triggered using Framer Motion's `whileInView` with `viewport={{ once: true }}` to prevent unnecessary re-renders.
4. **SEO:** Distinct metadata, OpenGraph tags, and Title descriptors exported at every route.

## Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build for Production

```bash
npm run build
npm start
```

# Spring Street | Precision Global Investing

A premium, institutional-grade web application built for Spring Street Financial Advisors, a SEBI Registered Investment Advisor offering globally diversified equity portfolios to Indian professionals.

---

# Architecture & Tech Stack

This project is built using modern, performance-first web technologies:

* **Framework:** Next.js (App Router)
* **Language:** TypeScript (Strict Mode)
* **Styling:** Tailwind CSS (Custom Design System)
* **Animations:** Framer Motion
* **Data Visualization:** Recharts
* **Deployment:** Vercel

---

# Design System: "Editorial Dark"

The UI strictly adheres to the **Editorial Dark** design language, drawing inspiration from global asset managers and premium wealth management platforms such as BlackRock, Vanguard, and Wealthfront.

### Key Principles

* **Typography**

  * Inter → Interface & body text
  * Playfair Display → Editorial headlines
  * JetBrains Mono → Financial metrics and numerical data

* **Color Palette**

  * Deep Canvas: `#080E1C`
  * Elevated Surface: `#0F1829`
  * Off-White Primary: `#F8F9FA`
  * Gold Accent: `#E5B962`

* **Visual Hierarchy**

  * Data-first presentation
  * Institutional credibility
  * Minimal marketing language
  * High contrast readability
  * Purposeful motion and micro-interactions

---

# Project Overview

The redesign focuses on improving Spring Street's public-facing experience through:

* Stronger brand positioning
* Better information hierarchy
* Institutional-grade financial data presentation
* Enhanced trust-building
* Improved storytelling
* Responsive layouts
* Meaningful animations and interactions

---

# Key Features

## Homepage

* Editorial-style Hero section
* Global diversification narrative
* Interactive financial visualizations
* Opportunity and concentration-risk storytelling
* Trust and custody architecture

## Products Page

* Prisma strategy comparison
* Risk profile comparison
* Allocation comparison
* Institutional factsheet layout

## Prisma Details Experience

* Historical performance charts
* Drawdown visualization
* Portfolio composition
* Geographic allocation
* Sector allocation
* Holdings breakdown
* Investment methodology

## FAQ

* Searchable knowledge base
* Real-time filtering
* Smooth accordion interactions

## Contact

* Advisory consultation form
* Institutional trust messaging
* Response expectation workflow

---

# Repository Structure

```text
├── app/
│   ├── contact/           # Advisory Consultation flow
│   ├── faq/               # Knowledge Base with real-time search
│   ├── products/          # Global Portfolio comparisons
│   ├── globals.css        # Global styles & design tokens
│   ├── layout.tsx         # Root Layout (Navigation, Footer, SEO)
│   └── page.tsx           # Institutional Homepage
│
├── components/
│   ├── common/            # Header, Footer, PageTransitions
│   ├── sections/          # Hero, Performance, Trust, Portfolio sections
│   └── ui/                # Button, Badge, Card, Inputs, etc.
│
├── hooks/                 # Reusable custom hooks
│
├── lib/
│   ├── animations.ts      # Shared Framer Motion variants
│   └── utils/             # Utility functions
│
└── public/                # Static assets
```

---

# Architecture Approach

The redesign was built around three core principles.

## 1. Institutional Credibility

The experience is inspired by how global asset managers present information.

Instead of relying on marketing-heavy messaging, the platform emphasizes:

* Transparency
* Financial data
* Portfolio construction
* Risk communication
* Trust infrastructure

## 2. Data-First Storytelling

The user journey follows a clear narrative:

```text
Why Global Investing?
        ↓
Global Opportunity
        ↓
Prisma Strategies
        ↓
Historical Performance
        ↓
Portfolio Composition
        ↓
Trust & Custody
        ↓
Take Action
```

This structure helps users understand both the opportunity and the operational mechanics behind global investing.

## 3. Component-Driven Development

The application is organized around reusable UI primitives and section-based composition.

Benefits:

* Scalability
* Maintainability
* Consistency
* Faster iteration

All animations, typography rules, colors, and layout patterns are centralized through the design system.

---

# Production Audit & Optimizations

The application has undergone a production readiness audit.

### Accessibility

* Semantic HTML
* Accessible forms
* Keyboard-friendly navigation
* Proper aria-label support
* High contrast ratios

### Mobile Responsiveness

Tested across:

* 390px
* 768px
* 1024px
* 1440px

Complex financial tables utilize responsive horizontal scrolling without affecting overall page navigation.

### Performance

* Framer Motion animations trigger only once when entering the viewport
* Optimized chart rendering
* Lightweight component architecture
* Static generation wherever appropriate

### SEO

* Route-specific metadata
* OpenGraph support
* Proper page titles
* Search-engine-friendly structure

---

# Local Setup

## Prerequisites

Ensure the following are installed:

* Node.js 18+
* npm 9+

---

## Installation

Clone the repository:

```bash
git clone https://github.com/VikashSunda/Spring-Street-frontend-redesign-assignment.git
```

Navigate into the project:

```bash
cd Spring-Street-frontend-redesign-assignment
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

in your browser.

---

# Production Build

Build the application:

```bash
npm run build
```

Run the production build:

```bash
npm start
```

---

# Environment Variables

No environment variables are required.

The application currently uses static demonstration data for charts, portfolio metrics, allocations, and product comparisons.

Future integrations (market data APIs, analytics, authentication, etc.) can be configured through a standard `.env.local` file.

---

# Live Demo

https://spring-street-frontend-redesign-ass.vercel.app/

---

# Author

**Vikash Sunda**

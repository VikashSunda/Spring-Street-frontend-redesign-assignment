// ─────────────────────────────────────────────────────────────────────────────
// SPRING STREET — TYPE DEFINITIONS
// Central type file for the design system and all data shapes
// ─────────────────────────────────────────────────────────────────────────────

// ── Strategy Types ────────────────────────────────────────────────────────────

export type StrategyId = "global-growth" | "global-core" | "global-advantage";

export type RiskLevel = "growth" | "moderate" | "aggressive";

export type AssetClass =
  | "EQ-US"    // US Equity
  | "EQ-INTL"  // International Developed Equity
  | "EQ-EM"    // Emerging Markets Equity
  | "FI"       // Fixed Income
  | "COMM"     // Commodities
  | "REIT";    // Real Estate

export interface Strategy {
  id: StrategyId;
  name: string;
  tagline: string;           // One-line description
  thesis: string;            // Full investment thesis (1-2 sentences)
  riskLevel: RiskLevel;
  inceptionDate: string;     // ISO date string "YYYY-MM-DD"
  minimumInvestment: number; // In INR
  managementFee: number;     // As decimal: 0.005 = 0.5%
  aum: number;               // In INR crores
  benchmark: string;
  accentColor: string;       // Tailwind class for the strategy's accent
  borderColor: string;       // Tailwind class for top border
}

// ── Holding / ETF Types ───────────────────────────────────────────────────────

export interface Holding {
  ticker: string;
  name: string;
  weight: number;           // As decimal: 0.35 = 35%
  expenseRatio: number;     // As decimal: 0.0003 = 0.03%
  assetClass: AssetClass;
  description: string;      // One-sentence role in portfolio
  why: string;              // "Why this ETF?" rationale
  topHoldings?: string[];   // Top 3-5 underlying company names
  numHoldings?: number;     // Total number of underlying securities
  geography?: string;       // Primary geographic exposure
  strategyId: StrategyId;
}

// ── Performance / Return Types ────────────────────────────────────────────────

export type TimePeriod = "1M" | "3M" | "6M" | "YTD" | "1Y" | "3Y" | "inception";

export interface ReturnDataPoint {
  date: string;             // ISO date string "YYYY-MM-DD"
  value: number;            // Normalized to 100 at inception
}

export interface PeriodReturn {
  period: TimePeriod;
  prisma: number;           // As decimal: 0.148 = 14.8%
  benchmark: number;
  niftyUSD?: number;
  alpha: number;            // prisma - benchmark
}

export interface CalendarYearReturn {
  year: number;
  prisma: number;           // As decimal
  benchmark: number;
  isEstimate?: boolean;     // For current partial year
}

export interface DrawdownEvent {
  id: string;
  name: string;             // "COVID-19 Crash"
  peakDate: string;         // ISO date
  troughDate: string;       // ISO date
  recoveryDate: string | null; // null if not yet recovered
  maxDrawdown: number;      // As decimal: -0.183 = -18.3%
  recoveryMonths: number | null;
}

// ── Risk Metric Types ─────────────────────────────────────────────────────────

export interface RiskMetrics {
  annualizedVolatility: number;    // As decimal
  maxDrawdown: number;             // As decimal (negative)
  sharpeRatio: number;
  sortinoRatio: number;
  betaVsBenchmark: number;
  correlationToBenchmark: number;
  calmarRatio?: number;
}

// ── Chart Types ───────────────────────────────────────────────────────────────

export interface ChartDataPoint {
  date: string;
  [key: string]: number | string;  // Flexible for multi-series
}

export type ChartSeriesStyle = "solid" | "dashed" | "dotted";

export interface ChartSeries {
  id: string;
  name: string;
  dataKey: string;           // The key in ChartDataPoint
  color: string;             // Hex color from design system
  style: ChartSeriesStyle;
  strokeWidth: number;
  visible: boolean;
}

export interface ChartAnnotation {
  date: string;              // The date to annotate
  label: string;
  sublabel?: string;
  type: "crash" | "recovery" | "event" | "rebalance";
}

// ── Calculator Types ──────────────────────────────────────────────────────────

export interface CalculatorInputs {
  initialInvestment: number;   // In INR
  timeHorizonYears: number;    // 5, 10, 15, or 20
  strategyId: StrategyId;
}

export interface CalculatorOutputs {
  prismaProjected: number;    // Final value in INR
  niftyProjected: number;
  fdProjected: number;
  prismaReturn: number;       // Total return as decimal
  niftyReturn: number;
  fdReturn: number;
  additionalVsNifty: number;  // Additional INR vs Nifty
  additionalVsFD: number;     // Additional INR vs FD
}

export interface ReturnAssumptions {
  prismaGrowth: number;       // 0.148 = 14.8% p.a.
  prismaCore: number;
  prismaAdvantage: number;
  nifty50: number;
  fixedDeposit: number;
  source: string;
  asOf: string;               // ISO date
}

// ── Navigation Types ──────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
  badge?: string;             // Optional "New" badge
}

// ── FAQ Types ─────────────────────────────────────────────────────────────────

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  group: FAQGroup;
}

export type FAQGroup =
  | "structure-safety"
  | "performance-risk"
  | "operations"
  | "taxation"
  | "getting-started";

// ── Metric Card Types ─────────────────────────────────────────────────────────

export interface MetricCardData {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  delta?: number;              // As decimal — triggers gain/loss color
  deltaLabel?: string;         // "vs benchmark", "vs last year"
  sublabel?: string;
  isMonospace?: boolean;       // Use JetBrains Mono (default true for numbers)
}

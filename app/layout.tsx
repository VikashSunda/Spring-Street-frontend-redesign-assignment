import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils/cn";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

// ─── FONTS ─────────────────────────────────────────────────────────────

// Primary Body Font — Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Editorial Display Font — Playfair Display
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
});

// Financial Data Font — JetBrains Mono
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

// ─── METADATA ──────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Spring Street | Precision Global Investing",
  description: "A globally diversified equity portfolio, built on systematic methodology, for the long-term investor. Institutional-grade access for Indian professionals.",
  openGraph: {
    title: "Spring Street | Precision Global Investing",
    description: "A globally diversified equity portfolio, built on systematic methodology, for the long-term investor.",
    url: "https://springstreet.in",
    siteName: "Spring Street",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spring Street | Precision Global Investing",
    description: "Institutional-grade global investing for Indian professionals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080E1C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// ─── ROOT LAYOUT ───────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          inter.variable,
          playfair.variable,
          jetbrainsMono.variable,
          "min-h-screen bg-canvas font-body text-primary antialiased selection:bg-gold-600/25 selection:text-primary"
        )}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

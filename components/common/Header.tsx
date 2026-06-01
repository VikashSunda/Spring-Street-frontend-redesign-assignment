"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { name: "Strategy", href: "#strategy" },
  { name: "Portfolios", href: "#portfolios" },
  { name: "Performance", href: "#performance" },
  { name: "Trust", href: "#trust" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-gold rounded-sm flex items-center justify-center shadow-gold-glow-sm">
              <span className="font-playfair font-bold text-canvas text-xl leading-none">S</span>
            </div>
            <span className="font-display font-medium text-lg tracking-tight text-primary transition-colors group-hover:text-gold-400">
              Spring Street
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-secondary hover:text-primary transition-colors tracking-wide"
              >
                {link.name}
              </Link>
            ))}
            <div className="w-px h-4 bg-white/10 mx-2" />
            <Button size="sm" className="hidden lg:flex">
              Client Login
            </Button>
            <Button size="sm" variant="outline">
              Start Investing
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-[60] bg-canvas flex flex-col pt-6 px-page-margin-sm"
          >
            <div className="flex items-center justify-between mb-12">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-8 h-8 bg-gradient-gold rounded-sm flex items-center justify-center">
                  <span className="font-playfair font-bold text-canvas text-xl leading-none">S</span>
                </div>
                <span className="font-display font-medium text-lg tracking-tight text-primary">
                  Spring Street
                </span>
              </Link>
              <button 
                className="p-2 text-secondary hover:text-primary rounded-sm"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-medium text-primary tracking-tight"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="mt-auto pb-12 flex flex-col gap-4">
              <Button size="lg" className="w-full">
                Start Investing
              </Button>
              <Button size="lg" variant="outline" className="w-full text-secondary border-white/10 bg-transparent">
                Client Login
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

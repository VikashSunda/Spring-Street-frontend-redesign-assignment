"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const FOOTER_LINKS = {
  platform: [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "Strategy", href: "/#strategy" },
    { name: "Performance", href: "/#performance" },
    { name: "Global Portfolios", href: "/products" },
  ],
  legal: [
    { name: "Risk Disclosure", href: "#" },
    { name: "Regulatory Information", href: "#" },
  ]
};

export function Footer() {
  return (
    <footer className="w-full bg-[#050914] border-t border-white/10 pt-20 pb-12">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16"
        >
          {/* Brand & Info */}
          <div className="lg:col-span-4 flex flex-col gap-6 pr-0 lg:pr-12">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 bg-gradient-gold rounded-sm flex items-center justify-center shadow-gold-glow-sm">
                <span className="font-playfair font-bold text-canvas text-xl leading-none">S</span>
              </div>
              <span className="font-display font-medium text-lg tracking-tight text-primary transition-colors group-hover:text-gold-400">
                Spring Street
              </span>
            </Link>
            <p className="text-sm text-secondary leading-relaxed">
              Systematic, globally diversified equity portfolios engineered exclusively for the Indian professional. Built on evidence, managed with discipline.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-secondary hover:text-primary hover:border-white/30 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-secondary hover:text-primary hover:border-white/30 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Links: Platform */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-primary uppercase tracking-[0.08em]">Platform</h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.platform.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-secondary hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Resources */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-primary uppercase tracking-[0.08em]">Resources</h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-secondary hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Legal */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-primary uppercase tracking-[0.08em]">Legal</h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-secondary hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-semibold text-primary uppercase tracking-[0.08em]">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-secondary">
              <a href="mailto:advisors@springstreet.com" className="hover:text-primary transition-colors">advisors@springstreet.com</a>
              <span>+91 22 4000 0000</span>
              <div className="mt-1">
                <span className="block font-medium text-primary mb-1">Mumbai Office</span>
                Level 4, Maker Maxity, BKC<br />
                Mumbai, MH 400051
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Disclaimers */}
        <div className="pt-8 border-t border-white/10 flex flex-col gap-6">
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 text-xs font-medium text-primary uppercase tracking-[0.05em] mb-4">
            <span>Investing involves risk.</span>
            <span>Past performance does not guarantee future results.</span>
            <span>Illustrative returns are not investment advice.</span>
            <span>Global investing is subject to applicable regulations.</span>
          </div>

          <p className="text-[10px] md:text-[11px] text-tertiary leading-relaxed text-justify max-w-none">
            Spring Street Financial Advisors operates as a registered investment advisory platform. The information provided on this website is for illustrative and educational purposes only and does not constitute financial, tax, or legal advice. All investments carry the risk of loss, including the potential loss of principal. Client assets are held in segregated brokerage accounts at a third-party, SEC-registered, and FINRA-member US broker-dealer. Cash and securities in these accounts are protected by the Securities Investor Protection Corporation (SIPC) up to $500,000 (including a $250,000 limit for cash).
          </p>
          
          <div className="flex flex-col sm:flex-row justify-between items-center mt-2 gap-4 text-xs text-tertiary">
            <p>&copy; {new Date().getFullYear()} Spring Street Financial Advisors. All rights reserved.</p>
            <p>Designed for the ambitious.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

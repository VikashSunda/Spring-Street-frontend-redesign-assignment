"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const FAQS = [
  {
    category: "General",
    question: "What is Prisma?",
    answer: "Prisma is our proprietary suite of globally diversified, systematically managed equity portfolios. They are built on decades of academic evidence, designed to capture global growth while aggressively managing downside risk for Indian professionals."
  },
  {
    category: "Mechanics",
    question: "How does global investing work?",
    answer: "You convert INR to USD under the RBI's Liberalised Remittance Scheme (LRS). Those funds are deposited directly into your personal US brokerage account. Spring Street then programmatically allocates your capital across global ETFs according to your chosen Prisma strategy."
  },
  {
    category: "Regulatory",
    question: "Is investing abroad legal for Indian residents?",
    answer: "Yes. Under the RBI's Liberalised Remittance Scheme (LRS), resident Indians can legally remit up to $250,000 per financial year for overseas investments, including US equities and ETFs."
  },
  {
    category: "Mechanics",
    question: "How does LRS work?",
    answer: "LRS allows you to transfer funds abroad. We partner with leading Indian banks to digitize this flow. When you transfer funds, a 20% Tax Collected at Source (TCS) applies on amounts over ₹7 Lakhs, which can be fully adjusted against your annual income tax liability."
  },
  {
    category: "Security",
    question: "Where are my assets held?",
    answer: "All cash and securities are held in your name at a regulated, SEC-registered, and FINRA-member US brokerage. Spring Street operates strictly as an advisor and technology layer; we never take custody of your money."
  },
  {
    category: "Security",
    question: "What happens if Spring Street ceases operations?",
    answer: "Because your assets reside in your own US brokerage account, you retain complete, unbroken access to your money and ETFs regardless of Spring Street's operational status. Your investments are fully segregated."
  },
  {
    category: "Strategy",
    question: "How are the portfolios constructed?",
    answer: "We use a quantitative, evidence-based approach combining Modern Portfolio Theory with factor tilts. Portfolios are constructed using low-cost institutional ETFs (from Vanguard, BlackRock, etc.) to ensure geographic and sector diversification."
  },
  {
    category: "Pricing",
    question: "What fees are charged?",
    answer: "We charge a transparent, flat advisory fee based on Assets Under Management (AUM). There are no hidden commissions, entry loads, or exit loads. Underlying ETFs have their own minimal expense ratios (typically 0.05% - 0.15%)."
  },
  {
    category: "Strategy",
    question: "How often are portfolios rebalanced?",
    answer: "Portfolios are monitored daily and rebalanced systematically. We use threshold-based rebalancing (rather than strict calendar rebalancing) to minimize tax drag and trading friction while maintaining your exact risk profile."
  },
  {
    category: "Security",
    question: "What risks should investors understand?",
    answer: "All investments carry risk. Global investing introduces currency risk (INR vs USD fluctuations), geopolitical risks, and standard equity market volatility. Our portfolios are designed for time horizons of 5+ years to mitigate short-term volatility."
  }
];

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQS.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="relative w-full py-section md:py-section-md lg:py-section bg-canvas min-h-screen">
      <div className="w-full max-w-3xl mx-auto px-page-margin-sm md:px-page-margin">
        
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-gold-500 rounded-sm" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-[0.08em]">
              Knowledge Base
            </span>
          </div>
          <h1 className="font-playfair text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary leading-tight text-balance mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-body-lg text-secondary text-balance mb-10">
            Uncompromising transparency regarding custody, mechanics, and strategy.
          </p>

          {/* Search Input */}
          <div className="relative w-full">
            <svg 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" 
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A101C] border border-white/10 rounded-sm py-4 pl-12 pr-4 text-primary placeholder:text-tertiary focus:outline-none focus:border-gold-500/50 transition-colors"
            />
          </div>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4"
        >
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-secondary">
              No results found for "{searchQuery}". Please try adjusting your search.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div 
                  key={faq.question}
                  variants={fadeUp}
                  className={`border border-white/5 rounded-sm overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-white/[0.02]' : 'bg-transparent'}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="font-medium text-primary md:text-lg pr-8">
                      {faq.question}
                    </span>
                    <span className={`flex-shrink-0 text-gold-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} // smooth ease-out
                      >
                        <div className="px-6 pb-6 pt-0">
                          <div className="h-[1px] w-full bg-white/5 mb-6" />
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest px-2 py-1 bg-white/5 rounded-sm">
                              {faq.category}
                            </span>
                          </div>
                          <p className="text-secondary leading-relaxed text-sm md:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </motion.div>

      </div>
    </section>
  );
}

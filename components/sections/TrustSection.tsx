"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";

const FLOW_STEPS = [
  {
    role: "You",
    entity: "The Investor",
    desc: "Sole beneficial owner of all assets and cash.",
    color: "bg-white",
  },
  {
    role: "Advisor & Tech",
    entity: "Spring Street",
    desc: "Provides strategy, automated rebalancing, and platform interface.",
    color: "bg-[#5A6478]",
  },
  {
    role: "Custodian & Broker",
    entity: "Regulated US Partner",
    desc: "Holds your assets. Executes trades. SEC registered & SIPC insured.",
    color: "bg-gold-600",
  },
  {
    role: "Underlying Assets",
    entity: "Vanguard / BlackRock",
    desc: "The actual ETFs held in your name at the custodian.",
    color: "bg-[#2A3042]",
  },
];

const COMPLIANCE_ITEMS = [
  {
    title: "Asset Segregation",
    content: "Spring Street never touches your money. Your capital is deposited directly into a brokerage account held in your name at a regulated US custodian. We only have trade execution authority to manage the portfolio."
  },
  {
    title: "Business Continuity",
    content: "Because your assets are held at a third-party US brokerage in your name, you retain full access and control over your portfolio independent of Spring Street's corporate status or operational continuity."
  },
  {
    title: "SIPC Insurance",
    content: "Your brokerage account is protected by the Securities Investor Protection Corporation (SIPC) up to $500,000 (including a $250,000 limit for cash) against the failure of the broker-dealer."
  },
  {
    title: "Regulatory Oversight",
    content: "Our advisory services operate under SEBI regulations in India, while our brokerage partners are heavily regulated by the SEC and FINRA in the United States, ensuring rigorous dual-jurisdiction compliance."
  }
];

export function TrustSection() {
  return (
    <section id="trust" className="relative w-full py-section md:py-section-md lg:py-section lg:py-32 bg-[#050914] overflow-hidden border-t border-white/5">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl mb-20"
        >
          <SectionLabel className="mb-4">Trust & Infrastructure</SectionLabel>
          <h2 className="font-playfair text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight text-primary leading-tight text-balance mb-6">
            Institutional security. <br className="hidden lg:block" />
            Uncompromising custody.
          </h2>
          <p className="text-body-lg text-secondary text-balance">
            We separate advisory from custody. While Spring Street provides the technology and investment strategy, your capital never leaves regulated US infrastructure.
          </p>
        </motion.div>

        {/* Part 1: Custody Flow Diagram */}
        <div className="mb-24 lg:mb-32">
          <h3 className="font-display text-xl text-primary font-medium tracking-tight mb-8">
            Asset Custody Architecture
          </h3>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row items-stretch gap-4 relative"
          >
            {/* Horizontal Line connector (desktop only) */}
            <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[1px] bg-white/10 z-0" />
            
            {FLOW_STEPS.map((step, idx) => (
              <motion.div 
                key={step.entity}
                variants={fadeUp}
                className="flex-1 relative z-10"
              >
                {/* Desktop Node */}
                <div className="hidden lg:flex flex-col items-center text-center">
                  <div className="text-xs font-semibold text-secondary uppercase tracking-[0.08em] mb-4 h-4">
                    {step.role}
                  </div>
                  <div className="w-3 h-3 rounded-full mb-6 ring-4 ring-[#050914] shadow-sm" style={{ backgroundColor: step.color === 'bg-white' ? '#fff' : step.color === 'bg-[#5A6478]' ? '#5A6478' : step.color === 'bg-gold-600' ? '#C9A96E' : '#2A3042' }} />
                  <div className="card-base p-6 w-full h-full min-h-[140px] border-t-2" style={{ borderTopColor: step.color === 'bg-white' ? '#fff' : step.color === 'bg-[#5A6478]' ? '#5A6478' : step.color === 'bg-gold-600' ? '#C9A96E' : '#2A3042' }}>
                    <h4 className="font-medium text-primary mb-2">{step.entity}</h4>
                    <p className="text-xs text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Mobile Flow (Vertical) */}
                <div className="lg:hidden flex items-start gap-4 relative">
                  {/* Vertical line connector */}
                  {idx !== FLOW_STEPS.length - 1 && (
                    <div className="absolute top-8 bottom-[-16px] left-[5px] w-[1px] bg-white/10 z-0" />
                  )}
                  <div className="mt-2 w-3 h-3 rounded-full flex-shrink-0 relative z-10 ring-4 ring-[#050914]" style={{ backgroundColor: step.color === 'bg-white' ? '#fff' : step.color === 'bg-[#5A6478]' ? '#5A6478' : step.color === 'bg-gold-600' ? '#C9A96E' : '#2A3042' }} />
                  <div className="card-base p-5 w-full mb-4 border-l-2" style={{ borderLeftColor: step.color === 'bg-white' ? '#fff' : step.color === 'bg-[#5A6478]' ? '#5A6478' : step.color === 'bg-gold-600' ? '#C9A96E' : '#2A3042' }}>
                    <div className="text-xs font-semibold text-secondary uppercase tracking-[0.08em] mb-1">
                      {step.role}
                    </div>
                    <h4 className="font-medium text-primary mb-2">{step.entity}</h4>
                    <p className="text-sm text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Part 2: Compliance & Infrastructure Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {COMPLIANCE_ITEMS.map((item, idx) => (
            <motion.div 
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-data text-xs text-gold-600 tracking-[0.1em]">0{idx + 1}</span>
                <div className="h-[1px] flex-grow bg-white/10" />
              </div>
              <h3 className="font-medium text-primary text-lg mb-3">{item.title}</h3>
              <p className="text-sm md:text-base text-secondary leading-relaxed text-pretty">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Part 3: Security Badges / Principles */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.08em] text-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Bank-Grade 256-bit AES Encryption</span>
          </div>
          <div className="flex gap-3">
            <Badge variant="ticker">FINRA</Badge>
            <Badge variant="ticker">SIPC</Badge>
            <Badge variant="ticker">SEBI</Badge>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const [formState, setFormState] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <section className="relative w-full py-section lg:py-32 bg-canvas overflow-hidden">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        
        {/* Contact Hero */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mb-16 lg:mb-24"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-gold-500 rounded-sm" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-[0.08em]">
              Advisory Consultation
            </span>
          </div>
          <h1 className="font-playfair text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary leading-tight text-balance mb-6">
            Speak with our <br className="hidden md:block" /> investment team.
          </h1>
          <p className="text-body-lg text-secondary text-balance max-w-2xl">
            Whether you are ready to allocate capital or simply evaluating your global investment options, our advisors are available for a private consultation.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Form */}
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[55%]"
          >
            {formState === "success" ? (
              <div className="card-base p-8 lg:p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold-500"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="text-xl font-medium text-primary mb-2">Request Received</h3>
                <p className="text-secondary text-balance">
                  Thank you for reaching out. A senior advisor will contact you within 24 business hours to schedule your consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-medium text-secondary uppercase tracking-widest">Full Name</label>
                    <input 
                      required
                      type="text" 
                      id="name"
                      className="bg-[#0A101C] border border-white/10 rounded-sm px-4 py-3 text-primary placeholder:text-tertiary focus:outline-none focus:border-gold-500/50 transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-medium text-secondary uppercase tracking-widest">Work Email</label>
                    <input 
                      required
                      type="email" 
                      id="email"
                      className="bg-[#0A101C] border border-white/10 rounded-sm px-4 py-3 text-primary placeholder:text-tertiary focus:outline-none focus:border-gold-500/50 transition-colors"
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs font-medium text-secondary uppercase tracking-widest">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      className="bg-[#0A101C] border border-white/10 rounded-sm px-4 py-3 text-primary placeholder:text-tertiary focus:outline-none focus:border-gold-500/50 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="investment" className="text-xs font-medium text-secondary uppercase tracking-widest">Investment Range</label>
                    <select 
                      id="investment"
                      className="bg-[#0A101C] border border-white/10 rounded-sm px-4 py-3 text-primary focus:outline-none focus:border-gold-500/50 transition-colors appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-tertiary">Select an option</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-250k">$100,000 - $250,000</option>
                      <option value="250k+">$250,000+</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-medium text-secondary uppercase tracking-widest">Message (Optional)</label>
                  <textarea 
                    id="message"
                    rows={4}
                    className="bg-[#0A101C] border border-white/10 rounded-sm px-4 py-3 text-primary placeholder:text-tertiary focus:outline-none focus:border-gold-500/50 transition-colors resize-none"
                    placeholder="Tell us about your investment goals..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full mt-2"
                  disabled={formState === "submitting"}
                >
                  {formState === "submitting" ? "Sending Request..." : "Request Consultation"}
                </Button>
                
                <p className="text-[11px] text-tertiary text-center text-balance mt-2">
                  By submitting this form, you agree to our privacy policy. Your information is securely encrypted and never shared.
                </p>
              </form>
            )}
          </motion.div>

          {/* Right Column: Office & Trust Info */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[45%] flex flex-col gap-10"
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-2">
              <h3 className="font-medium text-primary text-lg">Response Expectation</h3>
              <p className="text-secondary text-sm leading-relaxed">
                We respect your time. All inquiries are routed directly to our investment advisory team, not a sales desk. Expect a substantive response within 24 business hours.
              </p>
            </motion.div>

            <div className="h-[1px] w-full bg-white/5" />

            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <h3 className="font-medium text-primary text-lg mb-1">Corporate Offices</h3>
              
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-secondary uppercase tracking-[0.08em] mb-1">India (Advisory)</span>
                <p className="text-primary text-sm">Spring Street Financial Advisors</p>
                <p className="text-secondary text-sm">Level 4, Maker Maxity, BKC</p>
                <p className="text-secondary text-sm">Mumbai, MH 400051</p>
              </div>

              <div className="flex flex-col gap-1 mt-4">
                <span className="text-xs font-semibold text-secondary uppercase tracking-[0.08em] mb-1">United States (Custody Partners)</span>
                <p className="text-primary text-sm">Regulated US Brokerage Infrastructure</p>
                <p className="text-secondary text-sm">New York, NY</p>
              </div>
            </motion.div>
            
            <div className="h-[1px] w-full bg-white/5" />

            <motion.div variants={fadeUp} className="flex flex-col gap-2">
              <h3 className="font-medium text-primary text-lg">Direct Contact</h3>
              <p className="text-secondary text-sm">
                Email: <a href="mailto:advisors@springstreet.com" className="text-primary hover:text-gold-500 transition-colors">advisors@springstreet.com</a>
              </p>
              <p className="text-secondary text-sm">
                Phone: <span className="text-primary">+91 22 4000 0000</span>
              </p>
            </motion.div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

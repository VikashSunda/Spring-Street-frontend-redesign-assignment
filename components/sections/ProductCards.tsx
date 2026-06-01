"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const PRODUCTS = [
  {
    name: "Global Core Prisma",
    ticker: "PRC",
    objective: "Long-term capital appreciation with moderate volatility through a globally diversified multi-asset allocation.",
    risk: 3,
    investor: "Balanced investors seeking global exposure with downside protection.",
    horizon: "3–5 Years",
    characteristics: ["60% Equity / 40% Fixed Income", "Developed Markets Focus", "Quarterly Rebalancing"],
  },
  {
    name: "Global Growth Prisma",
    ticker: "PRG",
    objective: "Maximum capital appreciation through aggressive global equity allocation. High conviction, higher volatility.",
    risk: 4,
    investor: "Growth-oriented investors comfortable with short-term market fluctuations.",
    horizon: "5–7+ Years",
    characteristics: ["85% Equity / 15% Fixed Income", "Emerging Market Tilt", "Dynamic Rebalancing"],
  },
  {
    name: "Global Advantage Prisma",
    ticker: "PRA",
    objective: "Absolute return focus utilizing a 100% equity allocation across specialized global sectors and megatrends.",
    risk: 5,
    investor: "Aggressive investors maximizing upside over long time horizons.",
    horizon: "7–10+ Years",
    characteristics: ["100% Equity", "Sector-Specific Allocations", "High Volatility Tolerance"],
  },
];

const RiskSpectrum = ({ level }: { level: number }) => {
  return (
    <div className="flex flex-col gap-2 mt-4 mb-6">
      <div className="flex justify-between text-[10px] font-semibold text-secondary uppercase tracking-widest">
        <span>Conservative</span>
        <span>Aggressive</span>
      </div>
      <div className="flex gap-1 h-1.5 w-full">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i} 
            className={`flex-1 rounded-full transition-colors ${
              i <= level 
                ? (i < 3 ? "bg-[#5A6478]" : i < 5 ? "bg-gold-500" : "bg-[#C9A96E]") 
                : "bg-white/5"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export function ProductCards() {
  return (
    <section className="relative w-full py-section bg-canvas">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.ticker}
              variants={fadeUp}
              className="card-base flex flex-col h-full"
            >
              {/* Card Header */}
              <div className="p-6 border-b border-white/5 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <Badge variant="ticker">{product.ticker}</Badge>
                  <span className="text-xs font-data text-secondary">AUM: $12.4M</span>
                </div>
                <h2 className="font-playfair text-2xl font-medium text-primary mt-2">
                  {product.name}
                </h2>
                
                <RiskSpectrum level={product.risk} />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col gap-6">
                
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-secondary uppercase tracking-[0.08em]">Investment Objective</span>
                  <p className="text-sm text-primary leading-relaxed">{product.objective}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-semibold text-secondary uppercase tracking-[0.08em]">Target Investor</span>
                    <p className="text-xs text-primary">{product.investor}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-semibold text-secondary uppercase tracking-[0.08em]">Holding Period</span>
                    <p className="text-xs text-primary">{product.horizon}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-auto pt-4">
                  <span className="text-[11px] font-semibold text-secondary uppercase tracking-[0.08em]">Key Characteristics</span>
                  <ul className="flex flex-col gap-2">
                    {product.characteristics.map((char, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-secondary">
                        <div className="w-1 h-1 bg-gold-600 rounded-full" />
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 mt-auto flex gap-3">
                <Button variant="primary" size="sm" className="flex-1 text-xs">
                  Invest Now
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  Factsheet &darr;
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const METRICS = [
  { label: "Target Equity", core: "60%", growth: "85%", advantage: "100%" },
  { label: "Target Fixed Income", core: "40%", growth: "15%", advantage: "0%" },
  { label: "Historical CAGR (10Y)", core: "7.8%", growth: "9.4%", advantage: "11.2%" },
  { label: "Historical Volatility", core: "9.2%", growth: "13.5%", advantage: "16.8%" },
  { label: "Max Drawdown", core: "-14.5%", growth: "-22.4%", advantage: "-28.6%" },
  { label: "Expense Ratio (Underlying)", core: "0.08%", growth: "0.12%", advantage: "0.15%" },
  { label: "Rebalancing Frequency", core: "Quarterly", growth: "Dynamic", advantage: "Strategic" },
];

export function ProductComparison() {
  return (
    <section className="relative w-full py-section bg-canvas">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col"
        >
          <div className="mb-10">
            <h3 className="font-display text-xl text-primary font-medium tracking-tight mb-2">
              Portfolio Comparison
            </h3>
            <p className="text-sm text-secondary">
              Comparative metrics based on 10-year historical backtesting of underlying indexes.
            </p>
          </div>

          <div className="overflow-x-auto overflow-y-hidden border border-white/5 rounded-card">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-[#0A101C] text-xs uppercase font-semibold text-secondary tracking-[0.08em] border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Key Metrics</th>
                  <th className="px-6 py-4 font-medium text-primary">Core</th>
                  <th className="px-6 py-4 font-medium text-primary">Growth</th>
                  <th className="px-6 py-4 font-medium text-primary">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {METRICS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 font-medium text-secondary">{row.label}</td>
                    <td className="px-6 py-4 font-data text-primary">{row.core}</td>
                    <td className="px-6 py-4 font-data text-primary">{row.growth}</td>
                    <td className="px-6 py-4 font-data text-primary font-semibold">{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-tertiary mt-4 max-w-3xl">
            *Historical performance is not indicative of future returns. Metrics are gross of advisory fees but net of underlying ETF expense ratios. Assumes monthly systematic investments (SIP).
          </p>
        </motion.div>
      </div>
    </section>
  );
}

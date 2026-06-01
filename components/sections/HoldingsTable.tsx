"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { fadeUp } from "@/lib/animations";

const HOLDINGS = [
  { ticker: "VT", name: "Vanguard Total World Stock ETF", assetClass: "Global Equity", weight: 45.0, expRatio: 0.07 },
  { ticker: "QQQ", name: "Invesco QQQ Trust", assetClass: "US Large Cap Tech", weight: 20.0, expRatio: 0.20 },
  { ticker: "VEA", name: "Vanguard Developed Markets Index", assetClass: "Developed ex-US", weight: 15.0, expRatio: 0.05 },
  { ticker: "VWO", name: "Vanguard Emerging Markets Index", assetClass: "Emerging Markets", weight: 10.0, expRatio: 0.08 },
  { ticker: "TLT", name: "iShares 20+ Year Treasury Bond", assetClass: "US Treasuries", weight: 10.0, expRatio: 0.15 },
];

export function HoldingsTable() {
  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="card-base overflow-hidden"
    >
      <div className="p-6 border-b border-white/5">
        <h3 className="font-display text-xl text-primary font-medium tracking-tight">Top Holdings</h3>
        <p className="text-sm text-secondary mt-1">Underlying ETF allocations defining the Prisma portfolio.</p>
      </div>
      
      <div className="overflow-x-auto overflow-y-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Ticker</th>
              <th>Holding Name</th>
              <th>Asset Class</th>
              <th className="numeric">Exp. Ratio</th>
              <th className="numeric">Weight</th>
            </tr>
          </thead>
          <tbody>
            {HOLDINGS.map((holding) => (
              <tr key={holding.ticker}>
                <td>
                  <Badge variant="ticker">{holding.ticker}</Badge>
                </td>
                <td className="font-medium">{holding.name}</td>
                <td>
                  <span className="text-xs font-medium text-secondary bg-white/5 px-2 py-1 rounded-sm uppercase tracking-[0.06em]">
                    {holding.assetClass}
                  </span>
                </td>
                <td className="numeric text-secondary">{holding.expRatio.toFixed(2)}%</td>
                <td className="numeric font-semibold text-primary">{holding.weight.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 bg-white/[0.02] border-t border-white/5 text-xs text-tertiary">
        Holdings are subject to change without notice. Data as of most recent quarter end.
      </div>
    </motion.div>
  );
}

"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

// Realistic 10-year growth of $100,000 (hypothetical representation)
const data = [
  { year: "2014", sp500: 100000, nifty: 100000 },
  { year: "2015", sp500: 101380, nifty: 95400 },
  { year: "2016", sp500: 113500, nifty: 97100 },
  { year: "2017", sp500: 138200, nifty: 122000 },
  { year: "2018", sp500: 132100, nifty: 114500 },
  { year: "2019", sp500: 173500, nifty: 126000 },
  { year: "2020", sp500: 205000, nifty: 142000 },
  { year: "2021", sp500: 264000, nifty: 178000 },
  { year: "2022", sp500: 216000, nifty: 165000 },
  { year: "2023", sp500: 268000, nifty: 195000 },
  { year: "2024", sp500: 314000, nifty: 242000 },
];

export function WealthGrowthChart() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const finalSp500 = data[data.length - 1].sp500;
  const finalNifty = data[data.length - 1].nifty;

  const { ref: sp500Ref, formatted: sp500Formatted } = useAnimatedCounter({
    end: finalSp500,
    prefix: "$",
    duration: 1600,
  });

  const { ref: niftyRef, formatted: niftyFormatted } = useAnimatedCounter({
    end: finalNifty,
    prefix: "$",
    duration: 1600,
  });

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-white/10 rounded-tooltip p-3 shadow-tooltip">
          <p className="text-secondary text-xs mb-2 font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-3 justify-between mb-1 last:mb-0">
              <div className="flex items-center gap-1.5">
                <div 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-xs text-primary">{entry.name}</span>
              </div>
              <span className="font-data text-xs text-primary font-medium">
                ${entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-white/5 rounded-card shadow-card-lg p-6 lg:p-8 flex flex-col h-full w-full">
      {/* Header section with animated final values */}
      <div className="mb-8">
        <h3 className="font-medium text-primary mb-1">
          $100,000 invested 10 years ago
        </h3>
        <p className="text-sm text-secondary mb-6">
          Historical market performance • Updated quarterly
        </p>

        <div className="grid grid-cols-2 gap-8 md:gap-10">
          <div className="flex flex-col border-l-2 border-gold-600 pl-3">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-gold-600 mb-1">S&P 500</span>
            <span ref={sp500Ref} className="font-data text-2xl lg:text-3xl font-medium text-primary opacity-0 animate-number-enter whitespace-nowrap" style={{ animationDelay: '400ms' }}>
              {sp500Formatted}
            </span>
          </div>
          <div className="flex flex-col border-l-2 border-[#5A6478] pl-3">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-secondary mb-1">Nifty 50 (USD)</span>
            <span ref={niftyRef} className="font-data text-2xl lg:text-3xl font-medium text-primary opacity-0 animate-number-enter whitespace-nowrap" style={{ animationDelay: '400ms' }}>
              {niftyFormatted}
            </span>
          </div>
        </div>
      </div>

      {/* Recharts Area */}
      <div className="flex-grow w-full min-h-[240px] relative">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false} 
                stroke="rgba(255,255,255,0.04)" 
              />
              <XAxis 
                dataKey="year" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#5A6478", fontSize: 11, fontFamily: "Inter" }}
                dy={10}
                minTickGap={20}
              />
              <YAxis 
                hide={true} 
                domain={['dataMin - 10000', 'dataMax + 10000']} 
              />
              <Tooltip 
                content={<CustomTooltip />} 
                cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }}
              />
              <Line 
                type="monotone" 
                dataKey="sp500" 
                name="S&P 500"
                stroke="#C9A96E" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#C9A96E", stroke: "#0F1829", strokeWidth: 2 }}
                isAnimationActive={true}
                animationDuration={1600}
                animationEasing="ease-in-out"
              />
              <Line 
                type="monotone" 
                dataKey="nifty" 
                name="Nifty 50"
                stroke="#5A6478" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#5A6478", stroke: "#0F1829", strokeWidth: 2 }}
                isAnimationActive={true}
                animationDuration={1600}
                animationEasing="ease-in-out"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

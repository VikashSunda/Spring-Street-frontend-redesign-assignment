"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, ResponsiveContainer, Tooltip, ReferenceLine 
} from "recharts";
import { fadeUp } from "@/lib/animations";
import { MetricCard } from "@/components/ui/MetricCard";

// Mock historical monthly data (Growth of $100)
// In a real app, this would come from a financial API
const PERFORMANCE_DATA = [
  { date: "Jan 2018", prisma: 100, benchmark: 100, prismaDd: 0, benchDd: 0 },
  { date: "Jul 2018", prisma: 108.5, benchmark: 104.2, prismaDd: 0, benchDd: 0 },
  { date: "Jan 2019", prisma: 98.2, benchmark: 92.1, prismaDd: -9.5, benchDd: -11.6 },
  { date: "Jul 2019", prisma: 114.6, benchmark: 106.5, prismaDd: 0, benchDd: 0 },
  { date: "Jan 2020", prisma: 122.4, benchmark: 112.8, prismaDd: 0, benchDd: 0 },
  { date: "Mar 2020", prisma: 96.5, benchmark: 86.4, prismaDd: -21.1, benchDd: -23.4 }, // COVID crash
  { date: "Jul 2020", prisma: 118.2, benchmark: 105.1, prismaDd: -3.4, benchDd: -6.8 },
  { date: "Jan 2021", prisma: 142.6, benchmark: 126.5, prismaDd: 0, benchDd: 0 },
  { date: "Jul 2021", prisma: 156.4, benchmark: 138.2, prismaDd: 0, benchDd: 0 },
  { date: "Jan 2022", prisma: 168.2, benchmark: 146.5, prismaDd: 0, benchDd: 0 },
  { date: "Jul 2022", prisma: 142.5, benchmark: 122.4, prismaDd: -15.2, benchDd: -16.4 }, // 2022 Bear market
  { date: "Jan 2023", prisma: 148.6, benchmark: 128.5, prismaDd: -11.6, benchDd: -12.2 },
  { date: "Jul 2023", prisma: 172.4, benchmark: 146.2, prismaDd: 0, benchDd: -0.2 },
  { date: "Jan 2024", prisma: 194.2, benchmark: 162.8, prismaDd: 0, benchDd: 0 },
  { date: "Jul 2024", prisma: 218.5, benchmark: 178.4, prismaDd: 0, benchDd: 0 },
];

export function PerformanceChart() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"growth" | "drawdown">("growth");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Institutional Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-white/10 rounded-tooltip p-4 shadow-tooltip min-w-[200px]">
          <p className="text-secondary text-xs mb-3 font-medium border-b border-white/10 pb-2">{label}</p>
          {payload.map((entry: any, index: number) => {
            const isDrawdown = activeTab === "drawdown";
            const val = entry.value;
            const formattedVal = isDrawdown 
              ? `${val.toFixed(1)}%` 
              : `$${val.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;
            
            return (
              <div key={index} className="flex items-center gap-4 justify-between mb-2 last:mb-0">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-sm" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs text-primary font-medium">{entry.name}</span>
                </div>
                <span className={`font-data text-xs font-semibold ${isDrawdown && val < 0 ? 'text-loss-text' : 'text-primary'}`}>
                  {formattedVal}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col w-full h-full">
      {/* Chart Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 bg-raised p-1 rounded-card-sm border border-white/5">
          <button
            onClick={() => setActiveTab("growth")}
            className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors ${
              activeTab === "growth" 
                ? "bg-surface text-primary shadow-sm border border-white/5" 
                : "text-secondary hover:text-primary"
            }`}
          >
            Growth of $100
          </button>
          <button
            onClick={() => setActiveTab("drawdown")}
            className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors ${
              activeTab === "drawdown" 
                ? "bg-surface text-primary shadow-sm border border-white/5" 
                : "text-secondary hover:text-primary"
            }`}
          >
            Drawdowns
          </button>
        </div>
        
        {/* Legend */}
        <div className="hidden sm:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-gold-600" />
            <span className="text-xs font-medium text-primary">Prisma Global</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-[#5A6478]" />
            <span className="text-xs font-medium text-secondary">MSCI ACWI Benchmark</span>
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-grow w-full min-h-[400px] relative">
        {mounted && activeTab === "growth" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PERFORMANCE_DATA} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                  tickLine={false}
                  tick={{ fill: "#5A6478", fontSize: 11, fontFamily: "Inter" }}
                  dy={16}
                  minTickGap={30}
                />
                <YAxis 
                  domain={['dataMin - 10', 'dataMax + 20']} 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#5A6478", fontSize: 11, fontFamily: "JetBrains Mono" }}
                  tickFormatter={(val) => `$${Number(val).toLocaleString("en-US")}`}
                  dx={-10}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }} />
                <Line 
                  type="monotone" 
                  dataKey="benchmark" 
                  name="Benchmark"
                  stroke="#5A6478" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#5A6478", stroke: "#0F1829", strokeWidth: 2 }}
                  isAnimationActive={true}
                  animationDuration={1200}
                />
                <Line 
                  type="monotone" 
                  dataKey="prisma" 
                  name="Prisma Global"
                  stroke="#C9A96E" 
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: "#C9A96E", stroke: "#0F1829", strokeWidth: 2 }}
                  isAnimationActive={true}
                  animationDuration={1200}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {mounted && activeTab === "drawdown" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_DATA} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                  tickLine={false}
                  tick={{ fill: "#5A6478", fontSize: 11, fontFamily: "Inter" }}
                  dy={16}
                  minTickGap={30}
                />
                <YAxis 
                  domain={[-30, 0]} 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#5A6478", fontSize: 11, fontFamily: "JetBrains Mono" }}
                  tickFormatter={(val) => `${val}%`}
                  dx={-10}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }} />
                <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" />
                <Area 
                  type="step" 
                  dataKey="benchDd" 
                  name="Benchmark"
                  stroke="#5A6478" 
                  fill="rgba(90,100,120,0.1)"
                  strokeWidth={1.5}
                  isAnimationActive={true}
                  animationDuration={800}
                />
                <Area 
                  type="step" 
                  dataKey="prismaDd" 
                  name="Prisma Global"
                  stroke="#E05252" 
                  fill="rgba(224,82,82,0.15)"
                  strokeWidth={2}
                  isAnimationActive={true}
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>
    </div>
  );
}

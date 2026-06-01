"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { fadeUp } from "@/lib/animations";

const GEO_DATA = [
  { name: "United States", value: 65, color: "#C9A96E" }, // Gold
  { name: "Europe (Dev)", value: 15, color: "#5A6478" },  // Slate
  { name: "Asia (Emerging)", value: 10, color: "#3A4256" }, // Darker Slate
  { name: "Japan", value: 6, color: "#2A3042" },         // Even darker
  { name: "Other", value: 4, color: "#1A1F2E" },         // Darkest
];

const SECTOR_DATA = [
  { name: "Information Tech", value: 24, color: "#C9A96E" },
  { name: "Financials", value: 16, color: "#5A6478" },
  { name: "Healthcare", value: 14, color: "#4A5265" },
  { name: "Consumer Disc.", value: 11, color: "#3A4256" },
  { name: "Industrials", value: 10, color: "#2A3042" },
  { name: "Communication", value: 8, color: "#202534" },
  { name: "Other Sectors", value: 17, color: "#1A1F2E" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-surface border border-white/10 rounded-tooltip p-3 shadow-tooltip flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: data.color }} />
          <span className="text-xs text-primary font-medium">{data.name}</span>
        </div>
        <span className="font-data text-xs font-semibold text-primary">
          {data.value}%
        </span>
      </div>
    );
  }
  return null;
};

function DonutChartCard({ title, data }: { title: string; data: any[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="card-base p-6 flex flex-col h-full">
      <h3 className="font-display text-lg text-primary font-medium tracking-tight mb-6">{title}</h3>
      
      <div className="flex-grow flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Chart */}
        <div className="w-[160px] h-[160px] relative flex-shrink-0">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  isAnimationActive={true}
                  animationDuration={1200}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[0.625rem] text-secondary font-medium tracking-[0.1em] uppercase">
              100%
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full sm:w-auto flex-grow">
          <ul className="flex flex-col space-y-2">
            {data.map((item) => (
              <li key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-secondary">{item.name}</span>
                </div>
                <span className="font-data text-primary font-medium ml-4">{item.value}%</span>
              </li>
            ))}
          </ul>
        </div>
        
      </div>
    </div>
  );
}

export function AllocationCharts() {
  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
    >
      <DonutChartCard title="Geographic Allocation" data={GEO_DATA} />
      <DonutChartCard title="Sector Allocation" data={SECTOR_DATA} />
    </motion.div>
  );
}

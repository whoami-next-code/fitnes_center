"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { revenueBars } from "@/lib/demo-data";

export function RevenueBarChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className="h-[280px] w-full min-w-0 rounded-xl bg-zinc-100"
        aria-hidden
      />
    );
  }

  return (
    <div className="h-[280px] w-full min-w-0 min-h-[280px]">
      <ResponsiveContainer width="100%" height={280} minHeight={280} minWidth={0}>
        <BarChart data={revenueBars} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
          <XAxis
            dataKey="i"
            tick={{ fill: "#71717a", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={2}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #e4e4e7",
              borderRadius: "12px",
              fontSize: "12px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.08)",
            }}
            formatter={(value, name) => [
              `${value}k S/`,
              name === "ingresos" ? "Ingresos" : "Gastos operativos",
            ]}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "#52525b" }}
            formatter={(value) =>
              value === "ingresos" ? "Ingresos estimados" : "Gastos operativos"
            }
          />
          <Bar dataKey="ingresos" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={14} />
          <Bar dataKey="gastos" fill="#ca8a04" radius={[4, 4, 0, 0]} maxBarSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { checkinTrend } from "@/lib/demo-data";

export function BookingLineChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className="h-[260px] w-full min-w-0 rounded-xl bg-zinc-100"
        aria-hidden
      />
    );
  }

  return (
    <div className="h-[260px] w-full min-w-0 min-h-[260px]">
      <ResponsiveContainer width="100%" height={260} minHeight={260} minWidth={0}>
        <AreaChart data={checkinTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="fillCheckins" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dc2626" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            domain={[0, "dataMax + 20"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #e4e4e7",
              borderRadius: "12px",
              fontSize: "12px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.08)",
            }}
            labelStyle={{ color: "#52525b" }}
            formatter={(v) => [`${v ?? 0} accesos`, ""]}
          />
          <Area
            type="monotone"
            dataKey="accesos"
            stroke="#dc2626"
            strokeWidth={2}
            fill="url(#fillCheckins)"
            dot={false}
            activeDot={{ r: 4, fill: "#ef4444" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

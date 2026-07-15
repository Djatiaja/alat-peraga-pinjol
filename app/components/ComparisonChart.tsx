"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import SectionWrapper from "./SectionWrapper";
import { loanComparison, formatRupiah } from "@/lib/calculator";

const chartData = loanComparison.map((opt) => ({
  name: opt.name,
  min: opt.minRate,
  max: opt.maxRate,
  color: opt.color,
}));

export default function ComparisonChart() {
  return (
    <SectionWrapper id="comparison">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §4 Perbandingan
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Pinjol vs Dunia
      </h2>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Bandingkan bunga tahunan pinjol dengan alternatif legal. Skala logaritmik karena
        rentangnya sangat besar.
      </p>

      <div className="h-[420px] w-full rounded-xl border border-white/5 bg-[#1E293B] p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <XAxis
              type="number"
              scale="log"
              domain={[10, 2500]}
              stroke="#4B5563"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(v: number) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={120}
              stroke="#4B5563"
              tick={{ fill: "#D1D5DB", fontSize: 13 }}
            />
            <Tooltip
              contentStyle={{ background: "#1E293B", border: "1px solid #374151", borderRadius: 8 }}
              formatter={(v: any) => `${v}% / tahun`}
            />
            <Legend formatter={(value: string) => <span className="text-zinc-300 text-sm">{value}</span>} />
            <Bar dataKey="max" name="Bunga Maks" radius={[0, 6, 6, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} fillOpacity={0.8} />
              ))}
            </Bar>
            <Bar dataKey="min" name="Bunga Min" radius={[0, 6, 6, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} fillOpacity={0.4} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {loanComparison.map((opt) => (
          <div
            key={opt.name}
            className="rounded-lg border border-white/5 bg-[#1E293B] p-3"
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: opt.color }} />
              <span className="text-sm font-medium text-zinc-300">{opt.name}</span>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              {opt.minRate}% — {opt.maxRate}% / tahun
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

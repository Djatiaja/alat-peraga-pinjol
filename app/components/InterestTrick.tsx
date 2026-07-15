"use client";

import { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { generateInterestComparisonData, formatRupiah } from "@/lib/calculator";

export default function InterestTrick() {
  const [dailyRate, setDailyRate] = useState(0.1); // 0.1% default
  const principal = 1_000_000;

  const data = useMemo(
    () => generateInterestComparisonData(dailyRate / 100, principal),
    [dailyRate]
  );

  const lastPoint = data[data.length - 1];
  const flatTotal = lastPoint?.flat ?? principal;
  const compoundTotal = lastPoint?.compound ?? principal;

  return (
    <SectionWrapper id="interest-trick">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §1 Trik Bunga
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        &ldquo;Cuma 0,1% per hari&rdquo;
      </h2>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Terdengar kecil? Lihat apa yang terjadi dalam setahun dengan bunga flat
        vs compound.
      </p>

      {/* slider */}
      <div className="mb-8 max-w-md">
        <label className="mb-2 block text-sm text-zinc-300">
          Bunga harian: <span className="font-mono text-red-400">{dailyRate.toFixed(2)}%</span>
        </label>
        <input
          type="range"
          min={0.05}
          max={1}
          step={0.01}
          value={dailyRate}
          onChange={(e) => setDailyRate(parseFloat(e.target.value))}
          className="w-full"
          style={{ '--thumb-color': '#ef4444' } as React.CSSProperties}
        />
      </div>

      {/* result cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Pinjaman", value: formatRupiah(principal), color: "text-white" },
          { label: "Bayar (Flat)", value: formatRupiah(flatTotal), color: "text-orange-400" },
          { label: "Bayar (Compound)", value: formatRupiah(compoundTotal), color: "text-red-500" },
        ].map((c) => (
          <motion.div
            key={c.label}
            className="rounded-xl border border-white/5 bg-[#1E293B] p-5"
            whileHover={{ scale: 1.03 }}
          >
            <p className="text-xs text-zinc-500">{c.label}</p>
            <p className={`mt-1 font-mono text-2xl font-bold ${c.color}`}>{c.value}</p>
          </motion.div>
        ))}
      </div>

      {/* chart */}
      <div className="h-72 w-full rounded-xl border border-white/5 bg-[#1E293B] p-4 md:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="day"
              stroke="#4B5563"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              label={{ value: "Hari", position: "insideBottomRight", offset: -5, fill: "#9CA3AF" }}
            />
            <YAxis
              stroke="#4B5563"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}jt`}
            />
            <Tooltip
              contentStyle={{ background: "#1E293B", border: "1px solid #374151", borderRadius: 8 }}
              labelFormatter={(d: any) => `Hari ke-${d}`}
              formatter={(v: any) => formatRupiah(Number(v))}
            />
            <Legend />
            <Line type="monotone" dataKey="flat" name="Bunga Flat" stroke="#F97316" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="compound" name="Bunga Compound" stroke="#EF4444" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        Pinjaman {formatRupiah(principal)} &mdash; bunga {dailyRate.toFixed(2)}% per hari selama 365 hari.
      </p>
    </SectionWrapper>
  );
}

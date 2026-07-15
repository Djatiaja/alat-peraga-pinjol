"use client";

import { useState, useMemo, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { calcDebtSpiral, formatRupiah } from "@/lib/calculator";

export default function DebtSpiral() {
  const [playing, setPlaying] = useState(false);
  const [month, setMonth] = useState(1);

  const spiral = useMemo(() => calcDebtSpiral(1_000_000, 0.3, 12), []);
  const visible = spiral.slice(0, month);

  useEffect(() => {
    if (!playing) return;
    if (month >= 12) { setPlaying(false); return; }
    const t = setTimeout(() => setMonth((m) => m + 1), 800);
    return () => clearTimeout(t);
  }, [playing, month]);

  const current = spiral[month - 1];

  function getBarColor(totalDebt: number) {
    if (totalDebt < 2_000_000) return "#FBBF24";
    if (totalDebt < 4_000_000) return "#F97316";
    return "#EF4444";
  }

  return (
    <SectionWrapper id="debt-spiral">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §2 Jebakan Utang
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Gali Lubang Tutup Lubang
      </h2>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Pinjam Rp 1 juta. Bayar dengan pinjol baru. Ulangi. Dalam 12 bulan,
        utangmu bisa berlipat ganda.
      </p>

      {/* controls */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => {
            if (month >= 12) return;
            setPlaying(!playing);
          }}
          className="flex items-center gap-2 rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/30"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          onClick={() => { setMonth(1); setPlaying(false); }}
          className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/10"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
        <span className="ml-auto font-mono text-sm text-zinc-500">
          Bulan {month}/12
        </span>
      </div>

      {/* running total */}
      <motion.div
        key={month}
        className="mb-8 rounded-xl border border-white/5 bg-[#1E293B] p-6"
        initial={{ scale: 0.95, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-sm text-zinc-500">Total utang saat ini</p>
        <p className="mt-1 font-mono text-4xl font-bold text-red-500">
          {formatRupiah(current.totalDebt)}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Mulai dari Rp 1.000.000 → {((current.totalDebt / 1_000_000 - 1) * 100).toFixed(0)}% lebih besar
        </p>
      </motion.div>

      {/* chart */}
      <div className="h-72 w-full rounded-xl border border-white/5 bg-[#1E293B] p-4 md:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={visible}>
            <XAxis
              dataKey="month"
              stroke="#4B5563"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              label={{ value: "Bulan", position: "insideBottomRight", offset: -5, fill: "#9CA3AF" }}
            />
            <YAxis
              stroke="#4B5563"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}jt`}
            />
            <Tooltip
              contentStyle={{ background: "#1E293B", border: "1px solid #374151", borderRadius: 8 }}
              formatter={(v: any) => formatRupiah(Number(v))}
              labelFormatter={(m: any) => `Bulan ke-${m}`}
            />
            <Bar dataKey="totalDebt" name="Total Utang" radius={[6, 6, 0, 0]}>
              {visible.map((entry, i) => (
                <Cell key={i} fill={getBarColor(entry.totalDebt)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        Simulasi: pinjam Rp 1jt, bunga 30%/bulan, bayar dengan pinjol baru setiap bulan.
      </p>
    </SectionWrapper>
  );
}

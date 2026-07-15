"use client";

import { useMemo, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { calcFeeBreakdown, feeBreakdownTotal, formatRupiah } from "@/lib/calculator";

const COLORS = ["#10B981", "#EF4444", "#F59E0B", "#6366F1", "#EC4899"];

export default function FeeBreakdown() {
  const [adminPct, setAdminPct] = useState(5);
  const [insurancePct, setInsurancePct] = useState(3);

  const principal = 1_000_000;
  const dailyRate = 0.001; // 0.1%
  const days = 30;

  const breakdown = useMemo(
    () => calcFeeBreakdown(principal, dailyRate, days, adminPct / 100, insurancePct / 100),
    [adminPct, insurancePct]
  );
  const total = feeBreakdownTotal(breakdown);

  const chartData = [
    { name: "Pokok", value: breakdown.pokok },
    { name: "Bunga", value: breakdown.bunga },
    { name: "Admin", value: breakdown.admin },
    { name: "Asuransi", value: breakdown.asuransi },
  ];

  return (
    <SectionWrapper id="fee-breakdown">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §3 Kemana Uangmu?
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Uangmu Bukan Sepenuhnya untukmu
      </h2>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Pinjam Rp 1 juta, terima berapa? Lihat sendiri komposisi biayanya.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* chart */}
        <div className="h-80 w-full rounded-xl border border-white/5 bg-[#1E293B] p-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
                animationDuration={600}
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1E293B", border: "1px solid #374151", borderRadius: 8 }}
                formatter={(v: any) => formatRupiah(Number(v))}
              />
              <Legend formatter={(value: string) => <span className="text-zinc-300 text-sm">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* controls + detail */}
        <div className="flex flex-col justify-center gap-6">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Biaya Admin: <span className="font-mono text-orange-400">{adminPct}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={20}
              step={1}
              value={adminPct}
              onChange={(e) => setAdminPct(parseInt(e.target.value))}
              className="w-full"
              style={{ '--thumb-color': '#f97316' } as React.CSSProperties}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Biaya Asuransi: <span className="font-mono text-indigo-400">{insurancePct}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={15}
              step={1}
              value={insurancePct}
              onChange={(e) => setInsurancePct(parseInt(e.target.value))}
              className="w-full"
              style={{ '--thumb-color': '#818cf8' } as React.CSSProperties}
            />
          </div>

          <motion.div
            className="rounded-xl border border-white/5 bg-[#1E293B] p-5"
            key={total}
            initial={{ scale: 0.97 }}
            animate={{ scale: 1 }}
          >
            <p className="text-sm text-zinc-500">Total bayar</p>
            <p className="font-mono text-3xl font-bold text-red-500">{formatRupiah(total)}</p>
            <p className="mt-1 text-xs text-zinc-500">
              Terima: {formatRupiah(principal - breakdown.admin)} &mdash; kehilangan{" "}
              <span className="text-red-400">
                {formatRupiah(total - principal + breakdown.admin)}
              </span>{" "}
              ({(((total - principal + breakdown.admin) / principal) * 100).toFixed(1)}%)
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

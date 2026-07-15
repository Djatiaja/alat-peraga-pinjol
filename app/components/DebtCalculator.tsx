"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { calcTotalFlat, calcEffectiveRate, calcCompoundInterest, formatRupiah } from "@/lib/calculator";

const PRESETS = [
  { label: "Pinjol Legal", dailyRate: 0.001, adminPct: 0.05, insurancePct: 0.03 },
  { label: "Pinjol Ilegal", dailyRate: 0.01, adminPct: 0.2, insurancePct: 0 },
];

export default function DebtCalculator() {
  const [principal, setPrincipal] = useState(2_000_000);
  const [days, setDays] = useState(30);
  const [dailyRate, setDailyRate] = useState(0.1);
  const [adminPct, setAdminPct] = useState(5);
  const [insurancePct, setInsurancePct] = useState(3);

  const result = useMemo(() => {
    const flat = calcTotalFlat(principal, dailyRate / 100, days, adminPct / 100 + insurancePct / 100);
    const received = principal - principal * (adminPct / 100);
    const eff = calcEffectiveRate(received, flat.total, days);
    const bankTotal = principal + calcCompoundInterest(principal, 0.15 / 365, days); // bank 15%/yr
    return { ...flat, received, eff, bankTotal };
  }, [principal, days, dailyRate, adminPct, insurancePct]);

  function applyPreset(p: typeof PRESETS[number]) {
    setDailyRate(p.dailyRate * 100);
    setAdminPct(p.adminPct * 100);
    setInsurancePct(p.insurancePct * 100);
  }

  return (
    <SectionWrapper id="calculator">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §5 Kalkulator
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Hitung Sendiri
      </h2>
      <p className="mb-8 max-w-2xl text-zinc-400">
        Masukkan angka pinjamanmu. Lihat berapa sesungguhnya yang harus kamu bayar.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* inputs */}
        <div className="space-y-5">
          <div>
            <label className="mb-1 block text-sm text-zinc-300">
              Jumlah Pinjaman: <span className="font-mono text-white">{formatRupiah(principal)}</span>
            </label>
            <input
              type="range"
              min={100000}
              max={20000000}
              step={100000}
              value={principal}
              onChange={(e) => setPrincipal(parseInt(e.target.value))}
              className="w-full"
              style={{ '--thumb-color': '#ef4444' } as React.CSSProperties}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-300">
              Tenor: <span className="font-mono text-white">{days} hari</span>
            </label>
            <input
              type="range"
              min={7}
              max={365}
              step={1}
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
              className="w-full"
              style={{ '--thumb-color': '#ef4444' } as React.CSSProperties}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-300">
              Bunga per hari: <span className="font-mono text-red-400">{dailyRate.toFixed(2)}%</span>
            </label>
            <input
              type="range"
              min={0.05}
              max={2}
              step={0.01}
              value={dailyRate}
              onChange={(e) => setDailyRate(parseFloat(e.target.value))}
              className="w-full"
              style={{ '--thumb-color': '#ef4444' } as React.CSSProperties}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm text-zinc-300">
                Admin: <span className="font-mono text-orange-400">{adminPct}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                value={adminPct}
                onChange={(e) => setAdminPct(parseInt(e.target.value))}
                className="w-full"
                style={{ '--thumb-color': '#f97316' } as React.CSSProperties}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-zinc-300">
                Asuransi: <span className="font-mono text-indigo-400">{insurancePct}%</span>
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
          </div>

          {/* presets */}
          <div className="flex gap-3">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => applyPreset(p)}
                className="rounded-lg bg-white/5 px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* results */}
        <div className="flex flex-col justify-center gap-4">
          {[
            { label: "Kamu Terima", value: formatRupiah(result.received), color: "text-green-400", icon: "↓" },
            { label: "Kamu Bayar", value: formatRupiah(result.total), color: "text-red-500", icon: "↑" },
            { label: "Bunga + Biaya", value: formatRupiah(result.total - result.received), color: "text-orange-400", icon: "−" },
            { label: "Effective Rate", value: `${result.eff.annualized.toFixed(0)}% / tahun`, color: "text-red-400", icon: "%" },
          ].map((r) => (
            <motion.div
              key={r.label}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-[#1E293B] p-5"
              layout
            >
              <div>
                <p className="text-xs text-zinc-500">{r.label}</p>
                <p className={`mt-1 font-mono text-xl font-bold ${r.color}`}>{r.value}</p>
              </div>
              <span className="text-3xl">{r.icon}</span>
            </motion.div>
          ))}

          <motion.div
            className="rounded-xl border border-green-500/20 bg-green-500/5 p-5"
            layout
          >
            <p className="text-xs text-green-400">Kalau di bank (15%/tahun)</p>
            <p className="mt-1 font-mono text-xl font-bold text-green-400">
              {formatRupiah(result.bankTotal)}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Selisih: <span className="text-red-400">{formatRupiah(result.total - result.bankTotal)}</span> lebih murah
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

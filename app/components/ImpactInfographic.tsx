"use client";

import { motion } from "framer-motion";
import { Heart, Users, Briefcase, AlertTriangle, Skull, TrendingDown } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const impacts = [
  {
    icon: Heart,
    title: "Stres & Depresi",
    desc: "Tekanan mental akibat teror penagihan dan utang yang terus membesar.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: Users,
    title: "Hubungan Rusak",
    desc: "Kontak disebar — keluarga, teman, rekan kerja semua kena teror.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: Briefcase,
    title: "Kehilangan Pekerjaan",
    desc: "Penagih menelepon kantor. Reputasi profesional hancur.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: AlertTriangle,
    title: "Data Pribadi Bocor",
    desc: "Akses kamera, mikrofon, galeri, GPS. Data dijual atau disebar.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: TrendingDown,
    title: "Debt Trap",
    desc: "Gali lubang tutup lubang. Utang dari 1 pinjol lunas dengan pinjol baru.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Skull,
    title: "Kasus Ekstrem",
    desc: "Dalam kasus terparah, tekanan berujung pada percobaan bunuh diri.",
    color: "text-red-600",
    bg: "bg-red-900/20",
  },
];

const stats = [
  { value: "117jt+", label: "Rekening peminjam (AFPI 2026)" },
  { value: "19-35", label: "Usia mayoritas korban" },
  { value: "94", label: "Pinjol terdaftar OJK" },
  { value: "1000+", label: "Pinjol ilegal diblokir" },
];

export default function ImpactInfographic() {
  return (
    <SectionWrapper id="impact">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §6 Dampak
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Korban Nyata
      </h2>
      <p className="mb-10 max-w-2xl text-zinc-400">
        Pinjol bukan sekadar masalah uang. Dampaknya menghancurkan hidup.
      </p>

      {/* stats */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            className="rounded-xl border border-white/5 bg-[#1E293B] p-4 text-center"
            whileHover={{ scale: 1.05 }}
          >
            <p className="font-mono text-2xl font-bold text-red-400">{s.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* impact cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {impacts.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className={`rounded-xl border border-white/5 ${item.bg} p-6 transition hover:border-white/10`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Icon className={`mb-3 h-8 w-8 ${item.color}`} />
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

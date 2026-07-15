"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Shield, ExternalLink } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const rules = [
  {
    title: "Wajib Terdaftar di OJK",
    desc: "Semua pinjol legal harus terdaftar dan berizin OJK. Cek daftarnya di ojk.go.id.",
  },
  {
    title: "Bunga Dibatasi",
    desc: "OJK dan AFPI mengatur batas maksimal bunga dan biaya layanan fintech lending.",
  },
  {
    title: "Dilarang Akses Data Berlebihan",
    desc: "Pinjol tidak boleh mengakses kontak, galeri, SMS, atau data pribadi lain di luar yang diperlukan.",
  },
  {
    title: "Dilarang Teror ke Pihak Ketiga",
    desc: "Penagihan hanya boleh dilakukan ke peminjam, bukan ke keluarga, teman, atau rekan kerja.",
  },
  {
    title: "Transparansi Biaya",
    desc: "Semua biaya (bunga, admin, asuransi, denda) harus dijelaskan di awal sebelum akad.",
  },
];

const reportChannels = [
  { name: "OJK 157", desc: "Hotline resmi OJK", icon: Phone, link: "tel:157" },
  { name: "Satgas Waspada Investasi", desc: "Lapor pinjol ilegal", icon: Shield, link: "https://satgaswaspadainvestasi.ojk.go.id" },
  { name: "AFPI Pengaduan", desc: "Kanal pengaduan resmi", icon: ExternalLink, link: "https://www.afpi.or.id/pengaduan" },
];

export default function RegulationInfo() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <SectionWrapper id="regulation">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-red-400">
        §7 Regulasi
      </p>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        Perlindungan & Pelaporan
      </h2>
      <p className="mb-10 max-w-2xl text-zinc-400">
        Kamu dilindungi hukum. Tapi harus tahu hakmu dan cara melapor.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* accordion rules */}
        <div className="space-y-3">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            Aturan OJK
          </h3>
          {rules.map((rule, i) => (
            <div
              key={rule.title}
              className="overflow-hidden rounded-xl border border-white/5 bg-[#1E293B]"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <span className="text-sm font-medium text-zinc-200">{rule.title}</span>
                <ChevronDown
                  className={`h-4 w-4 text-zinc-500 transition-transform ${
                    openIdx === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-sm text-zinc-400">{rule.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* report channels */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            Laporkan
          </h3>
          <div className="space-y-4">
            {reportChannels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-white/5 bg-[#1E293B] p-5 transition hover:border-red-500/30 hover:bg-red-500/5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/20">
                    <Icon className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{ch.name}</p>
                    <p className="text-sm text-zinc-500">{ch.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-green-500/20 bg-green-500/5 p-5">
            <h4 className="mb-2 font-semibold text-green-400">Alternatif Aman</h4>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>• Kredit tanpa agunan bank (12-24%/tahun)</li>
              <li>• Koperasi simpan pinjam (12-18%/tahun)</li>
              <li>• KUR — Kredit Usaha Rakyat (bunga subsidi)</li>
              <li>• Dana darurat pribadi</li>
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

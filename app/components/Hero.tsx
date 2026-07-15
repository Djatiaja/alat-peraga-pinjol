"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1a0a0a] to-[#0F172A] px-6 text-center">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        <motion.p
          className="mb-4 text-sm uppercase tracking-[0.3em] text-red-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Edukasi Interaktif
        </motion.p>

        <motion.h1
          className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Jeratan{" "}
          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Pinjol
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto mb-10 max-w-xl text-lg text-zinc-400 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Bunga <span className="font-mono text-red-400">0,1%</span> per hari
          terdengar kecil. Tapi efeknya? <span className="text-red-400 font-semibold">Mematikan.</span>
        </motion.p>

        <motion.a
          href="#interest-trick"
          className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm font-medium text-red-400 backdrop-blur transition hover:bg-red-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
        >
          Lihat Faktanya
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        className="absolute bottom-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="h-6 w-6 text-zinc-600" />
      </motion.div>
    </section>
  );
}

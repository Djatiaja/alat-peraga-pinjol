# Plan: Arsitektur Visualisasi Interaktif Bahaya Pinjol

## Overview

Single-page Next.js app (App Router) dengan scroll-based interactive storytelling.
User scroll → tiap section punya visualisasi interaktif yang hidup.

---

## Tech Stack (sudah ada)

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript

## Tambahan Dependencies

| Package | Alasan |
|---------|--------|
| `recharts` | Chart library ringan, React-native, SSR-friendly |
| `framer-motion` | Animasi scroll-triggered & transitions |
| `lucide-react` | Icon set clean & ringan |

---

## Struktur Folder

```
app/
├── layout.tsx              — root layout (font, metadata, global style)
├── page.tsx                — landing: hero + navigasi section
├── globals.css             — Tailwind + custom utility
└── components/
    ├── Hero.tsx            — opening: judul + tagline + CTA scroll
    ├── SectionWrapper.tsx  — reusable scroll-triggered section container
    ├── InterestTrick.tsx   — §1: visual "0.1%/hari" → bunga tahunan
    ├── DebtSpiral.tsx      — §2: animated debt trap simulation
    ├── FeeBreakdown.tsx    — §3: donut chart komposisi biaya
    ├── ComparisonChart.tsx — §4: bar chart pinjol vs bank vs kk
    ├── DebtCalculator.tsx  — §5: interactive input → hitung total bayar
    ├── ImpactInfographic.tsx — §6: dampak psikologis & sosial
    ├── RegulationInfo.tsx  — §7: regulasi OJK + cara lapor
    └── Footer.tsx          — sumber data + CTA edukasi
```

---

## Section Breakdown (7 section, scroll-based)

### §0 — Hero
- Judul besar: "Jeratan Pinjol"
- Subtitle: satu kalimat impactful
- Animated arrow scroll-down
- Background: gradient gelap → merah

### §1 — Interest Trick ("Bunga 0.1% Per Hari")
- **Visual:** Animated number counter
  - Start: "0.1%" → morph → "36%" → morph → "44% (compound)"
- **Interaksi:** Slider bunga harian, lihat efek flat vs compound
- **Data:** dari research §3.2
- **Komponen:** `InterestTrick.tsx`
  - 2 line chart: flat interest vs compound interest over 365 days
  - Slider input: daily rate (0.05% — 1%)
  - Highlight: "Kecil tapi mematikan"

### §2 — Debt Spiral ("Gali Lubang Tutup Lubang")
- **Visual:** Animated timeline 12 bulan
  - Tiap bulan: bar/bubble utang membesar
  - Pinjol A → B → C → D → dst
- **Interaksi:** Play/pause animation, reset
- **Data:** dari research §5 Kasus 3
- **Komponen:** `DebtSpiral.tsx`
  - Animated bar chart, bulan per bulan muncul
  - Total utang: running counter naik terus
  - Warna: makin merah makin dalam

### §3 — Fee Breakdown ("Uangmu ke Mana?")
- **Visual:** Donut chart interaktif
  - Segmen: pokok, bunga, admin, asuransi, denda
- **Interaksi:** Hover tiap segmen → detail nominal
- **Data:** dari research §3.3
- **Komponen:** `FeeBreakdown.tsx`
  - Recharts PieChart
  - Tooltip detail per komponen
  - Default: simulasi pinjol Rp 1jt

### §4 — Comparison ("Pinjol vs Dunia")
- **Visual:** Horizontal bar chart
  - Bank, Koperasi, KK, Pinjol Legal, Pinjol Ilegal, Rentenir
- **Interaksi:** Hover → detail range bunga
- **Data:** dari research §6
- **Komponen:** `ComparisonChart.tsx`
  - Recharts BarChart horizontal
  - Color-coded: hijau → kuning → merah
  - Scale: logarithmic (karena range 12% — 2000%)

### §5 — Debt Calculator ("Hitung Sendiri")
- **Visual:** Form input + hasil real-time
- **Interaksi:**
  - Input: jumlah pinjaman (slider)
  - Input: tenor (hari/bulan)
  - Input: tipe pinjol (legal/ilegal/custom)
  - Output: total bayar, effective rate, breakdown biaya
- **Data:** formula dari research §5
- **Komponen:** `DebtCalculator.tsx`
  - useState untuk input values
  - useMemo untuk kalkulasi
  - Animated result cards
  - Perbandingan: "Kalau di bank, kamu bayar: Rp X"

### §6 — Impact ("Korban Nyata")
- **Visual:** Infographic cards
  - Statistik: jumlah korban, demografi usia
  - Dampak: ikon + deskripsi (stres, keluarga, pekerjaan)
- **Interaksi:** Click card → expand detail
- **Data:** dari research §4
- **Komponen:** `ImpactInfographic.tsx`
  - Grid cards dengan icon
  - Animated counter untuk statistik
  - Expandable detail per dampak

### §7 — Regulasi & Pelaporan
- **Visual:** Info cards: aturan OJK + cara lapor
- **Data:** dari research §8
- **Komponen:** `RegulationInfo.tsx`
  - Accordion: aturan-aturan
  - Call-to-action: nomor pelaporan

---

## Design System

### Warna (Tailwind custom)
```css
--danger:    #DC2626  (merah — bahaya, pinjol ilegal)
--warning:   #F59E0B  (kuning — peringatan)
--safe:      #10B981  (hijau — aman, alternatif)
--neutral:   #6B7280  (abu — data netral)
--bg-dark:   #0F172A  (background utama)
--bg-card:   #1E293B  (card background)
```

### Typography
- Heading: Geist Sans (sudah ada di project)
- Body: Geist Sans
- Angka/data: Geist Mono (sudah ada)

### Prinsip Desain
- Dark theme utama → data visual lebih impactful
- Scroll-triggered animation → user kontrol pace
- Mobile-first → target audience anak muda di HP
- Minimal text → visual & angka dominan

---

## Kalkulasi Logic (shared utils)

```
lib/
└── calculator.ts
```

Fungsi-fungsi:
1. `calcFlatInterest(principal, dailyRate, days)` → total flat
2. `calcCompoundInterest(principal, dailyRate, days)` → total compound
3. `calcEffectiveRate(principal, received, totalPay, days)` → % efektif
4. `calcDebtSpiral(initialAmount, monthlyRate, months)` → array per bulan
5. `calcFeeBreakdown(principal, config)` → { pokok, bunga, admin, denda }
6. `formatRupiah(amount)` → "Rp 1.234.567"

---

## Animasi Plan (framer-motion)

| Section | Trigger | Animation |
|---------|---------|-----------|
| Hero | page load | Fade in + scale up |
| InterestTrick | scroll into view | Number morph, line draw |
| DebtSpiral | scroll into view | Bars grow left→right, staggered |
| FeeBreakdown | scroll into view | Donut segments animate in |
| ComparisonChart | scroll into view | Bars slide in from left |
| DebtCalculator | input change | Result cards spring animate |
| ImpactInfographic | scroll into view | Cards fade up, staggered |
| RegulationInfo | click | Accordion expand/collapse |

---

## Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| mobile (<640px) | Single column, stacked charts |
| tablet (640-1024px) | 2-column grid untuk cards |
| desktop (>1024px) | Full layout, side-by-side charts |

---

## Implementation Order

1. `lib/calculator.ts` — core logic (bisa di-test tanpa UI)
2. `SectionWrapper.tsx` — reusable container + scroll animation
3. `Hero.tsx` — landing section
4. `InterestTrick.tsx` — visual bunga trick (paling impactful)
5. `DebtSpiral.tsx` — debt trap visualization
6. `FeeBreakdown.tsx` — donut chart biaya
7. `ComparisonChart.tsx` — bar chart perbandingan
8. `DebtCalculator.tsx` — interactive calculator
9. `ImpactInfographic.tsx` — dampak section
10. `RegulationInfo.tsx` — regulasi section
11. `Footer.tsx` — sumber & CTA
12. Polish: responsive, a11y, performance

---

## File Size Estimate

| File | ~Lines |
|------|--------|
| `lib/calculator.ts` | 80 |
| `Hero.tsx` | 60 |
| `SectionWrapper.tsx` | 40 |
| `InterestTrick.tsx` | 120 |
| `DebtSpiral.tsx` | 130 |
| `FeeBreakdown.tsx` | 90 |
| `ComparisonChart.tsx` | 100 |
| `DebtCalculator.tsx` | 150 |
| `ImpactInfographic.tsx` | 100 |
| `RegulationInfo.tsx` | 80 |
| `Footer.tsx` | 40 |
| **Total** | **~1000** |

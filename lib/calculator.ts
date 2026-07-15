// Bunga flat: bunga dihitung dari pokok awal
export function calcFlatInterest(principal: number, dailyRate: number, days: number) {
  return principal * dailyRate * days;
}

// Bunga compound: bunga atas bunga
export function calcCompoundInterest(principal: number, dailyRate: number, days: number) {
  return principal * Math.pow(1 + dailyRate, days) - principal;
}

// Total yang harus dibayar (flat)
export function calcTotalFlat(principal: number, dailyRate: number, days: number, adminPct: number) {
  const admin = principal * adminPct;
  const interest = calcFlatInterest(principal, dailyRate, days);
  return { principal, interest, admin, total: principal + interest + admin };
}

// Effective rate: dari nominal terima vs bayar
export function calcEffectiveRate(received: number, totalPay: number, days: number) {
  const rate = (totalPay - received) / received;
  return {
    perPeriod: rate * 100,
    annualized: rate * (365 / days) * 100,
  };
}

// Debt spiral: pinjam di pinjol baru tiap bulan
export interface SpiralMonth {
  month: number;
  borrowed: number;
  owed: number;
  totalDebt: number;
}
export function calcDebtSpiral(initialAmount: number, monthlyRate: number, months: number): SpiralMonth[] {
  const result: SpiralMonth[] = [];
  let currentDebt = initialAmount;
  for (let m = 1; m <= months; m++) {
    const owed = currentDebt * monthlyRate;
    const totalDebt = currentDebt + owed;
    result.push({ month: m, borrowed: currentDebt, owed, totalDebt });
    // gali lubang: pinjam lagi untuk bayar
    currentDebt = totalDebt;
  }
  return result;
}

// Fee breakdown
export interface FeeBreakdown {
  pokok: number;
  bunga: number;
  admin: number;
  asuransi: number;
  denda: number;
}
export function calcFeeBreakdown(
  principal: number,
  dailyRate: number,
  days: number,
  adminPct: number,
  insurancePct: number,
  penaltyPct: number = 0
): FeeBreakdown {
  return {
    pokok: principal,
    bunga: principal * dailyRate * days,
    admin: principal * adminPct,
    asuransi: principal * insurancePct,
    denda: principal * penaltyPct,
  };
}

export function feeBreakdownTotal(f: FeeBreakdown) {
  return f.pokok + f.bunga + f.admin + f.asuransi + f.denda;
}

// Perbandingan bunga
export interface LoanOption {
  name: string;
  minRate: number; // % per tahun
  maxRate: number;
  color: string;
}
export const loanComparison: LoanOption[] = [
  { name: "Bank (KTA)", minRate: 12, maxRate: 24, color: "#10B981" },
  { name: "Koperasi", minRate: 12, maxRate: 18, color: "#34D399" },
  { name: "Kartu Kredit", minRate: 24, maxRate: 36, color: "#FBBF24" },
  { name: "Pinjol Legal", minRate: 36, maxRate: 120, color: "#F97316" },
  { name: "Pinjol Ilegal", minRate: 300, maxRate: 2000, color: "#EF4444" },
  { name: "Rentenir", minRate: 120, maxRate: 600, color: "#DC2626" },
];

// Format Rupiah
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Generate compound vs flat data for chart (365 days)
export function generateInterestComparisonData(dailyRate: number, principal: number) {
  const data: { day: number; flat: number; compound: number }[] = [];
  for (let d = 0; d <= 365; d += 5) {
    data.push({
      day: d,
      flat: principal + calcFlatInterest(principal, dailyRate, d),
      compound: principal + calcCompoundInterest(principal, dailyRate, d),
    });
  }
  return data;
}

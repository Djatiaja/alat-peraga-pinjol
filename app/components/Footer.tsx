export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0F172A] px-6 py-12 text-center">
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-sm text-zinc-500">
          Sumber data: OJK &middot; AFPI &middot; Bank Indonesia &middot; Satgas Waspada Investasi
        </p>
        <p className="mb-6 text-xs text-zinc-600">
          Data bersifat edukatif dan berdasarkan riset per Juli 2026. Angka aktual dapat berbeda.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-500">
          <a href="https://ojk.go.id" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
            ojk.go.id
          </a>
          <span>·</span>
          <a href="https://afpi.or.id" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
            afpi.or.id
          </a>
          <span>·</span>
          <a href="https://satgaswaspadainvestasi.ojk.go.id" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
            satgaswaspadainvestasi.ojk.go.id
          </a>
        </div>
        <p className="mt-8 text-xs text-zinc-700">
          Dibuat untuk edukasi — KKN 2026
        </p>
      </div>
    </footer>
  );
}

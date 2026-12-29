export function AdminHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 bg-[#151515] px-5 py-4 sm:px-6">
      <div className="min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            SANFLIX MANAGEMENT
          </p>
        </div>

        <h1 className="text-lg font-bold tracking-wide text-white">
          Panel Administrator
        </h1>

        <p className="text-xs leading-relaxed text-neutral-500">
          Sistem Manajemen Pemesanan Tiket Bioskop
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/5 bg-[#101010] p-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8b6b22] bg-[#252015] font-bold text-[#d4af37]">
          A
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-white">Administrator</p>
          <p className="text-xs text-neutral-500">Admin Panel</p>
        </div>

        <span className="rounded-full border border-[#8b6b22] bg-[#252015] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#e0bd58]">
          ADMIN
        </span>
      </div>
    </header>
  );
}

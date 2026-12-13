
export function AdminHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 bg-[#151515] px-6 py-4">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          SANFLIX MANAGEMENT
        </p>

        <h1 className="mt-1 text-lg font-semibold text-white">
          Panel Administrator
        </h1>

        <p className="mt-1 text-xs text-neutral-500">
          Sistem Manajemen Pemesanan Tiket Bioskop
        </p>
      </div>

      <span className="rounded-full border border-[#8b6b22] px-3 py-1 text-xs font-semibold text-[#e0bd58]">
        ADMIN
      </span>
    </header>
  );
}

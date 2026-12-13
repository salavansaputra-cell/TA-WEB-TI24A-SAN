import Link from "next/link";

const menus = [
  { label: "Dashboard", href: "/admin", icon: "▦" },
  { label: "Film", href: "/admin/movies", icon: "▣" },
  { label: "Bioskop", href: "/admin/cinemas", icon: "▤" },
  { label: "Studio", href: "/admin/studios", icon: "▥" },
  { label: "Kursi", href: "/admin/seats", icon: "▧" },
  { label: "Jadwal Tayang", href: "/admin/showtimes", icon: "◷" },
  { label: "Pemesanan", href: "/admin/bookings", icon: "▱" },
  { label: "Pengguna", href: "/admin/users", icon: "♙" },
];

export function AdminSidebar() {
  return (
    <aside className="flex min-h-screen w-full shrink-0 flex-col border-b border-white/10 bg-[#101010] p-5 text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <Link href="/admin" className="mb-8 block">
        <h2 className="text-2xl font-black tracking-widest text-[#d4af37]">
          SANFLIX
        </h2>

        <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-red-500">
          ADMIN PANEL
        </span>
      </Link>

      <div className="mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Menu Utama
        </p>
      </div>

      <nav className="grid flex-1 grid-cols-2 gap-2 md:grid-cols-1">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 text-sm text-neutral-300 transition duration-200 hover:border-[#8b6b22]/30 hover:bg-[#252015] hover:text-[#e0bd58]"
          >
            <span className="w-5 text-center text-lg text-[#d4af37]">
              {menu.icon}
            </span>

            <span>{menu.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-8 border-t border-white/10 pt-5">
        <div className="flex items-center gap-3 rounded-lg bg-[#181818] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d4af37] font-bold text-black">
            A
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Administrator</p>

            <p className="text-xs text-neutral-500">SANFLIX Management</p>
          </div>
        </div>
      </div>
    </aside>
  );
}


import Link from "next/link";

const menus = [
  { label: "Dashboard", href: "/admin" },
  { label: "Film", href: "/admin/movies" },
  { label: "Bioskop", href: "/admin/cinemas" },
  { label: "Studio", href: "/admin/studios" },
  { label: "Kursi", href: "/admin/seats" },
  { label: "Jadwal Tayang", href: "/admin/showtimes" },
  { label: "Pemesanan", href: "/admin/bookings" },
  { label: "Pengguna", href: "/admin/users" },
];

export function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen shrink-0 border-r border-white/10 bg-[#101010] p-5 text-white">
      <Link
        href="/admin"
        className="mb-10 block"
      >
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

      <nav className="flex flex-col gap-2">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="rounded-lg border border-transparent px-3 py-3 text-sm text-neutral-300 transition duration-200 hover:border-[#8b6b22]/30 hover:bg-[#252015] hover:text-[#e0bd58]"
          >
            {menu.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

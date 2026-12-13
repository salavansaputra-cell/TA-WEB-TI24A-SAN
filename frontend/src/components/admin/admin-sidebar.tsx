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
    <aside className="w-64 min-h-screen bg-[#101010] border-r border-white/10 p-5 text-white">
      <Link
        href="/admin"
        className="mb-8 block text-2xl font-black tracking-wider text-[#d4af37]"
      >
        SANFLIX
        <span className="mt-1 block text-[10px] font-medium tracking-[0.3em] text-red-500">
          ADMIN PANEL
        </span>
      </Link>

      <nav className="flex flex-col gap-2">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="rounded-lg px-3 py-2 text-sm text-neutral-300 transition hover:bg-[#252015] hover:text-[#e0bd58]"
          >
            {menu.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

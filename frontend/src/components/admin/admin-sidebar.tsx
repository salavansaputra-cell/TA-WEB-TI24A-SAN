"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  { label: "Dashboard", href: "/admin", icon: "DB" },
  { label: "Film", href: "/admin/movies", icon: "FL" },
  { label: "Genre", href: "/admin/genres", icon: "GN" },
  { label: "Bioskop", href: "/admin/cinemas", icon: "BK" },
  { label: "Studio", href: "/admin/studios", icon: "ST" },
  { label: "Kursi", href: "/admin/seats", icon: "KS" },
  { label: "Jadwal Tayang", href: "/admin/showtimes", icon: "JT" },
  { label: "Pemesanan", href: "/admin/bookings", icon: "PM" },
  { label: "Pengguna", href: "/admin/users", icon: "PG" },
];

export function AdminSidebar() {
  const pathname = usePathname();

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
        {menus.map((menu) => {
          const isActive =
            pathname === menu.href ||
            (menu.href !== "/admin" && pathname.startsWith(`${menu.href}/`));

          return (
            <Link
              key={menu.href}
              href={menu.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg border px-3 py-3 text-sm transition duration-200 ${
                isActive
                  ? "border-[#8b6b22]/50 bg-[#252015] text-[#e0bd58]"
                  : "border-transparent text-neutral-300 hover:border-[#8b6b22]/30 hover:bg-[#252015] hover:text-[#e0bd58]"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${
                  isActive
                    ? "bg-[#d4af37] text-black"
                    : "bg-[#252015] text-[#d4af37]"
                }`}
              >
                {menu.icon}
              </span>

              <span>{menu.label}</span>
            </Link>
          );
        })}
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

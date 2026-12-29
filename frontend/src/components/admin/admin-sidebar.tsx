"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuGroups = [
  {
    title: "Ringkasan",
    menus: [{ label: "Dashboard", href: "/admin", icon: "DB" }],
  },
  {
    title: "Manajemen Data",
    menus: [
      { label: "Film", href: "/admin/movies", icon: "FL" },
      { label: "Genre", href: "/admin/genres", icon: "GN" },
      { label: "Bioskop", href: "/admin/cinemas", icon: "BK" },
      { label: "Studio", href: "/admin/studios", icon: "ST" },
      { label: "Kursi", href: "/admin/seats", icon: "KS" },
      { label: "Jadwal Tayang", href: "/admin/showtimes", icon: "JT" },
    ],
  },
  {
    title: "Administrasi",
    menus: [
      { label: "Pemesanan", href: "/admin/bookings", icon: "PM" },
      { label: "Pengguna", href: "/admin/users", icon: "PG" },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#101010] p-4 text-white sm:p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <Link href="/admin" className="mb-6 block sm:mb-8">
        <h2 className="text-2xl font-black tracking-widest text-[#d4af37]">
          SANFLIX
        </h2>
        <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-red-500">
          ADMIN PANEL
        </span>
      </Link>

      <nav className="flex-1 space-y-5">
        {menuGroups.map((group, index) => (
          <div
            key={group.title}
            className={index > 0 ? "border-t border-white/10 pt-4" : ""}
          >
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              {group.title}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-1">
              {group.menus.map((menu) => {
                const isActive =
                  pathname === menu.href ||
                  (menu.href !== "/admin" &&
                    pathname.startsWith(`${menu.href}/`));

                return (
                  <Link
                    key={menu.href}
                    href={menu.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-w-0 items-center gap-2 rounded-lg border px-2 py-3 text-xs transition duration-200 sm:gap-3 sm:px-3 sm:text-sm ${
                      isActive
                        ? "border-[#8b6b22]/50 bg-[#252015] text-[#e0bd58]"
                        : "border-transparent text-neutral-300 hover:border-[#8b6b22]/30 hover:bg-[#252015] hover:text-[#e0bd58]"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                        isActive
                          ? "bg-[#d4af37] text-black"
                          : "bg-[#252015] text-[#d4af37]"
                      }`}
                    >
                      {menu.icon}
                    </span>
                    <span className="truncate">{menu.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-5 border-t border-white/10 pt-4 sm:mt-8 sm:pt-5">
        <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#181818] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#252015] text-sm font-bold text-[#d4af37]">
            A
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              Administrator
            </p>
            <p className="truncate text-xs text-neutral-500">
              SANFLIX Management
            </p>
          </div>

          <span className="rounded-md border border-[#8b6b22]/40 bg-[#252015] px-2 py-1 text-[9px] font-bold tracking-wider text-[#d4af37]">
            ADMIN
          </span>
        </div>
      </div>
    </aside>
  );
}

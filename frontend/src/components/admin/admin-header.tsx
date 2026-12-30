"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearAuthToken } from "@/lib/api";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/movies": "Manajemen Film",
  "/admin/genres": "Manajemen Genre",
  "/admin/cinemas": "Manajemen Bioskop",
  "/admin/studios": "Manajemen Studio",
  "/admin/seats": "Manajemen Kursi",
  "/admin/showtimes": "Jadwal Tayang",
  "/admin/bookings": "Data Pemesanan",
  "/admin/users": "Data Pengguna",
};

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const matchedPath = Object.keys(pageTitles)
    .filter(
      (path) =>
        pathname === path ||
        (path !== "/admin" && pathname.startsWith(`${path}/`)),
    )
    .sort((a, b) => b.length - a.length)[0];

  const pageTitle = matchedPath
    ? pageTitles[matchedPath]
    : "Panel Administrator";

  function handleLogout() {
    clearAuthToken();
    router.replace("/admin-login");
  }

  return (
    <header
      aria-label="Header administrator SANFLIX"
      className="sticky top-0 z-20 flex w-full flex-col justify-between gap-3 border-b border-neutral-800 bg-[#151515]/95 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur sm:flex-row sm:items-center sm:px-6 sm:py-4"
    >
      <div className="min-w-0 flex-1 space-y-2">
        <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] sm:text-[10px]">
          SANFLIX MANAGEMENT
        </p>

        <h1 className="truncate text-base font-bold tracking-wide text-white sm:text-lg">
          {pageTitle}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 text-[10px] text-neutral-500 sm:text-xs"
        >
          <Link
            href="/admin"
            className="shrink-0 transition hover:text-[#d4af37]"
          >
            Admin
          </Link>

          <span aria-hidden="true" className="text-neutral-700">
            /
          </span>

          <span
            aria-current="page"
            className="truncate font-medium text-[#e0bd58]"
          >
            {pageTitle}
          </span>
        </nav>
      </div>

      <div className="flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#8b6b22]/20 bg-[#101010] p-2 sm:gap-3">
        <div
          aria-label="Avatar administrator"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8b6b22] bg-[#252015] font-bold text-[#d4af37] sm:h-10 sm:w-10"
        >
          A
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-white">Administrator</p>
          <p className="text-xs text-neutral-500">Admin Panel</p>
        </div>

        <span className="rounded-full border border-[#8b6b22] bg-[#252015] px-2.5 py-1.5 text-[9px] font-semibold tracking-wider text-[#e0bd58] sm:px-3 sm:text-xs">
          ADMIN
        </span>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-red-900/50 bg-red-950/30 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-900/50 hover:text-red-300"
        >
          Keluar
        </button>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminGuard } from "@/components/admin/admin-guard";

export const metadata: Metadata = {
  title: "Admin Panel | SANFLIX",
  description:
    "Panel administrator untuk mengelola sistem pemesanan tiket bioskop SANFLIX.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#090909] text-white md:flex-row">
        <AdminSidebar />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <AdminHeader />

          <main className="w-full min-h-0 min-w-0 flex-1 overflow-x-auto bg-[#090909] p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl min-w-0">{children}</div>
          </main>

          <footer className="border-t border-neutral-800 bg-[#101010] px-4 py-5 sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
              <p className="text-sm font-bold tracking-wider text-[#d4af37]">
                SANFLIX
              </p>

              <p className="text-center text-xs text-neutral-500 sm:text-right">
                Copyright 2026 SANFLIX. Sistem Manajemen Pemesanan Tiket
                Bioskop.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </AdminGuard>
  );
}

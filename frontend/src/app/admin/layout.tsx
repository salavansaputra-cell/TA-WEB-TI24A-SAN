import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white md:flex-row">
      <AdminSidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <AdminHeader />

        <main className="w-full min-w-0 flex-1 overflow-x-hidden bg-[#090909] p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>

        <footer className="border-t border-neutral-800 bg-[#101010] px-4 py-5 text-center sm:px-6">
          <p className="text-xs leading-relaxed text-neutral-500">
            Copyright 2026 SANFLIX. Sistem Manajemen Pemesanan Tiket Bioskop.
          </p>
        </footer>
      </div>
    </div>
  );
}

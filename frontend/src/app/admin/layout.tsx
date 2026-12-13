
import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0b0b0b]">
      <AdminSidebar />

      <div>
        <AdminHeader />

        <main>
          {children}
        </main>
      </div>
    </div>
  );
}

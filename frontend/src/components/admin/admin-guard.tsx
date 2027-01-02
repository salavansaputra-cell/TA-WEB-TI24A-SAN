"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, clearAuthToken, getAuthToken } from "@/lib/api";

type AdminCheckResponse = {
  message: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
};

export function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      const token = getAuthToken();

      if (!token) {
        router.replace("/admin-login");
        return;
      }

      try {
        const result = await apiFetch<AdminCheckResponse>("/auth/admin-test");

        if (result.user.role !== "ADMIN") {
          throw new Error("Akun ini bukan administrator.");
        }

        if (active) {
          setAuthorized(true);
        }
      } catch {
        if (!active) return;

        clearAuthToken();
        router.replace("/admin-login");
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [router]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090909] px-4 text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-neutral-700 border-t-[#d4af37]" />
          <p className="mt-4 text-sm text-neutral-400">
            Memeriksa akses administrator...
          </p>
          <p className="mt-2 text-xs text-neutral-600">SANFLIX MANAGEMENT</p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}


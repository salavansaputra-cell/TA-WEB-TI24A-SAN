"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, getAuthToken } from "@/lib/api";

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
    async function verifyAdmin() {
      const token = getAuthToken();

      if (!token) {
        router.replace("/admin-login");
        return;
      }

      try {
        const result = await apiFetch<AdminCheckResponse>("/auth/admin-check");

        if (result.user.role !== "ADMIN") {
          router.replace("/admin-login");
          return;
        }

        setAuthorized(true);
      } catch {
        router.replace("/admin-login");
      }
    }

    verifyAdmin();
  }, [router]);

  return <>{authorized ? children : null}</>;
}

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

      await apiFetch<AdminCheckResponse>("/auth/admin-check");
    }

    verifyAdmin();
  }, [router]);

  return <>{authorized ? children : null}</>;
}

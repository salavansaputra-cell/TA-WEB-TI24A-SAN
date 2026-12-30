"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getAuthToken } from "@/lib/api";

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
    const token = getAuthToken();

    if (!token) {
      router.replace("/admin-login");
    }
  }, [router]);

  return <>{authorized ? children : null}</>;
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch, saveAuthToken, clearAuthToken } from "@/lib/api";

type LoginResponse = {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  accessToken: string;
};

type AdminCheckResponse = {
  message: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
};

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const result = await apiFetch<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!result.accessToken) {
        throw new Error("Token login tidak ditemukan.");
      }

      saveAuthToken(result.accessToken);

      try {
        const admin = await apiFetch<AdminCheckResponse>("/auth/admin-check");

        if (admin.user.role !== "ADMIN") {
          throw new Error("Akun ini tidak memiliki akses administrator.");
        }
      } catch {
        clearAuthToken();
        throw new Error(
          "Akun berhasil login, tetapi tidak memiliki hak akses Admin.",
        );
      }

      router.replace("/admin");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat login.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090909] text-white">
      <h1 className="text-3xl font-bold text-[#d4af37]">SANFLIX ADMIN LOGIN</h1>
    </main>
  );
}

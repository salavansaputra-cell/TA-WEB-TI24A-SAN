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
    <main className="flex min-h-screen items-center justify-center bg-[#090909] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-2xl border border-[#8b6b22]/30 bg-[#141414] p-6 sm:p-9">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black tracking-[0.2em] text-[#d4af37]">
            SANFLIX
          </h1>

          <p className="mt-2 text-xs tracking-[0.3em] text-red-500">
            ADMINISTRATOR ACCESS
          </p>

          <h2 className="mt-6 text-xl font-bold">Login Administrator</h2>

          <p className="mt-2 text-sm text-neutral-400">
            Masuk menggunakan akun yang memiliki hak akses administrator.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm">
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-neutral-700 bg-[#0c0c0c] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm">
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-neutral-700 bg-[#0c0c0c] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-900 bg-red-950/40 p-3 text-sm leading-5 text-red-300"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#d4af37] px-4 py-3 text-sm font-bold text-black disabled:opacity-50"
          >
            {loading ? "MEMERIKSA AKUN..." : "MASUK KE ADMIN"}
          </button>
        </form>
      </section>
    </main>
  );
}

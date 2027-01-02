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
  access_token: string;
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

      if (!result.access_token) {
        throw new Error("Token login tidak ditemukan.");
      }

      saveAuthToken(result.access_token);

      try {
        const admin = await apiFetch<AdminCheckResponse>("/auth/admin-test");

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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090909] px-4 py-10 text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-[120px]" />

      <section className="relative w-full max-w-md rounded-2xl border border-[#8b6b22]/30 bg-[#141414] p-6 shadow-2xl shadow-black/50 sm:p-9">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black tracking-[0.2em] text-[#d4af37]">
            SANFLIX
          </h1>

          <p className="mt-2 text-[10px] font-semibold tracking-[0.4em] text-red-500">
            ADMINISTRATOR ACCESS
          </p>

          <div className="mx-auto mt-6 h-px w-20 bg-[#8b6b22]" />

          <h2 className="mt-6 text-xl font-bold">Login Administrator</h2>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            Masuk menggunakan akun yang memiliki hak akses administrator.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-neutral-300"
            >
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
              className="w-full rounded-lg border border-neutral-700 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-neutral-300"
            >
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
              className="w-full rounded-lg border border-neutral-700 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-[#d4af37]"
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
            className="w-full rounded-lg bg-[#d4af37] px-4 py-3 text-sm font-bold tracking-wider text-black transition hover:bg-[#e8c65b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "MEMERIKSA AKUN..." : "MASUK KE ADMIN"}
          </button>
        </form>

        <div className="mt-7 border-t border-neutral-800 pt-5 text-center">
          <Link
            href="/"
            className="text-xs text-neutral-500 transition hover:text-[#d4af37]"
          >
            Kembali ke halaman utama
          </Link>
        </div>
      </section>
    </main>
  );
}


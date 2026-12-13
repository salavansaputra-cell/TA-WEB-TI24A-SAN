"use client";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError("");

        const result = await getPopularMovies(1);

        if (active) {
          setMovies(result);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-black p-8 text-white">
        Memuat katalog film...
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-black p-8 text-red-400">{error}</main>
    );
  }

  if (!movies) {
    return (
      <main className="min-h-screen bg-black p-8 text-white">
        Belum ada data film.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white">
      <section className="mx-auto max-w-7xl">
        <p className="mb-2 text-sm font-semibold tracking-[0.25em] text-[#d4af37]">
          SANFLIX
        </p>
        <h1 className="mb-6 text-3xl font-bold">Katalog Film</h1>

        {/* TODO:
            Setelah response backend diperiksa:
            1. Tetapkan tipe Movie.
            2. Ambil array film dari bentuk response yang benar.
            3. Render MovieCard untuk setiap film.
        */}
        <pre className="overflow-auto rounded-lg border border-white/10 p-4 text-xs text-neutral-300">
          {JSON.stringify(movies, null, 2)}
        </pre>
      </section>
    </main>
  );
}

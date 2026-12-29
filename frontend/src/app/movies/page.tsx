"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import MovieGrid from "@/components/movies/movie-grid";
import { getMovies, type Movie } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError("");

        const result = await getMovies();

        if (active) {
          setMovies(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil data film.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      active = false;
    };
  }, []);

  const genres = useMemo(() => {
    const names = movies.flatMap((movie) =>
      movie.genres?.map((genre) => genre.name) ?? [],
    );

    return ["Semua", ...Array.from(new Set(names)).sort()];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesGenre =
        selectedGenre === "Semua" ||
        movie.genres?.some(
          (genre) => genre.name === selectedGenre,
        );

      return matchesSearch && matchesGenre;
    });
  }, [movies, search, selectedGenre]);

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="text-2xl font-black tracking-[0.2em]">
            <span className="text-[#d8ad55]">SAN</span>FLIX
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-neutral-300 transition hover:text-[#d8ad55]"
          >
            Kembali ke Beranda
          </Link>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#211909] via-[#100e09] to-[#090909] px-5 py-16 sm:px-8 sm:py-24">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#d8ad55]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.4em] text-[#d8ad55]">
            SANFLIX CINEMA EXPERIENCE
          </p>

          <h1 className="mt-5 text-4xl font-black sm:text-6xl">
            JELAJAHI
            <br />
            <span className="text-[#d8ad55]">DUNIA FILM</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
            Temukan film favoritmu dan nikmati pengalaman menonton
            yang lebih berkesan bersama SANFLIX.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold text-neutral-300">
            <span className="border-l-2 border-[#d8ad55] pl-3">
              FILM PILIHAN
            </span>
            <span className="border-l-2 border-[#d8ad55] pl-3">
              KUALITAS TERBAIK
            </span>
            <span className="border-l-2 border-[#d8ad55] pl-3">
              PENGALAMAN PREMIUM
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#d8ad55]">
              MOVIE COLLECTION
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              KATALOG <span className="text-[#d8ad55]">FILM</span>
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Temukan film yang ingin kamu tonton.
            </p>
          </div>

          <p className="text-sm text-neutral-400">
            {movies.length} film tersedia
          </p>
        </div>

        <div className="mb-8 space-y-5">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari judul film..."
            className="w-full rounded-xl border border-white/10 bg-[#151515] px-5 py-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-[#d8ad55]"
          />

          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  selectedGenre === genre
                    ? "border-[#d8ad55] bg-[#d8ad55] text-black"
                    : "border-white/10 bg-[#151515] text-neutral-400 hover:border-[#d8ad55]/50 hover:text-[#d8ad55]"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#d8ad55]/20 border-t-[#d8ad55]" />

            <p className="mt-5 text-sm text-neutral-400">
              Sedang memuat katalog film...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-12 text-center">
            <p className="font-semibold text-red-400">
              Gagal Memuat Katalog Film
            </p>

            <p className="mt-3 text-sm text-neutral-400">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-[#d8ad55] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#edc777]"
            >
              Coba Lagi
            </button>
          </div>
        ) : (
          <MovieGrid movies={filteredMovies} />
        )}
      </section>

      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-neutral-500">
        Copyright 2026 SANFLIX. All Rights Reserved.
      </footer>
    </main>
  );
}
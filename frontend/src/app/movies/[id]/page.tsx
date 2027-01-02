"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getMovieById, type Movie } from "@/lib/movies-api";

function formatDuration(minutes: number) {
  if (!minutes || minutes <= 0) return "Belum tersedia";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${remainingMinutes} menit`;
  if (remainingMinutes === 0) return `${hours} jam`;

  return `${hours} jam ${remainingMinutes} menit`;
}

function formatDate(date: string | null) {
  if (!date) return "Belum tersedia";

  const value = date.slice(0, 10);
  const parts = value.split("-");

  if (parts.length !== 3) return "Belum tersedia";

  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function MovieDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovie() {
      try {
        setLoading(true);
        setError("");

        const data = await getMovieById(id);

        if (active) {
          setMovie(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil detail film."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (id) loadMovie();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="relative z-20 border-b border-white/10 bg-black">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="text-2xl font-black tracking-[0.2em]">
            <span className="text-[#d8ad55]">SAN</span>FLIX
          </Link>

          <Link
            href="/movies"
            className="text-sm font-semibold text-neutral-300 transition hover:text-[#d8ad55]"
          >
            Katalog Film
          </Link>
        </nav>
      </header>

      {loading && (
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-6">
          <div className="mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#d8ad55] border-t-transparent" />
          <p className="text-sm text-neutral-400">
            Memuat informasi film...
          </p>
        </section>
      )}

      {!loading && error && (
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-[#d8ad55]">
            SANFLIX CINEMA
          </p>

          <h1 className="mt-5 text-3xl font-black">
            FILM TIDAK DITEMUKAN
          </h1>

          <p className="mt-4 max-w-md text-sm leading-7 text-neutral-400">
            {error}
          </p>

          <Link
            href="/movies"
            className="mt-8 rounded-lg bg-[#d8ad55] px-7 py-3 text-sm font-bold text-black transition hover:bg-[#edc875]"
          >
            KEMBALI KE KATALOG
          </Link>
        </section>
      )}

      {!loading && !error && movie && (
        <>
          <section className="relative isolate overflow-hidden">
            {movie.backdropUrl && (
              <div className="absolute inset-0 -z-20">
                <Image
                  src={movie.backdropUrl}
                  alt=""
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover opacity-25"
                />
              </div>
            )}

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/90 to-black/65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080808] via-transparent to-black/40" />

            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[300px_1fr] md:gap-14 md:py-24">
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#d8ad55]/30 bg-[#151515] shadow-2xl">
                {movie.posterUrl ? (
                  <Image
                    src={movie.posterUrl}
                    alt={`Poster ${movie.title}`}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 768px) 90vw, 300px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center text-neutral-500">
                    Poster film belum tersedia
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.35em] text-[#d8ad55]">
                  SANFLIX MOVIE DETAIL
                </p>

                <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                  {movie.title}
                </h1>

                <div className="mt-6 flex flex-wrap gap-2">
                  {movie.genres?.length ? (
                    movie.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="rounded-full border border-[#d8ad55]/40 bg-[#d8ad55]/10 px-4 py-2 text-xs font-semibold text-[#e6c477]"
                      >
                        {genre.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-neutral-400">
                      Genre belum tersedia
                    </span>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="rounded-lg border border-white/10 bg-black/50 px-4 py-3">
                    <p className="text-[10px] tracking-wider text-neutral-500">
                      DURASI
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {formatDuration(movie.duration)}
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/50 px-4 py-3">
                    <p className="text-[10px] tracking-wider text-neutral-500">
                      TANGGAL RILIS
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {formatDate(movie.releaseDate)}
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/50 px-4 py-3">
                    <p className="text-[10px] tracking-wider text-neutral-500">
                      RATING USIA
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#d8ad55]">
                      {movie.ageRating || "Belum tersedia"}
                    </p>
                  </div>
                </div>

                <div className="mt-10 max-w-2xl">
                  <h2 className="text-xl font-bold text-[#d8ad55]">
                    Sinopsis Film
                  </h2>

                  <p className="mt-4 text-sm leading-8 text-neutral-300 sm:text-base">
                    {movie.synopsis ||
                      "Sinopsis film belum tersedia."}
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/showtimes"
                    className="rounded-lg bg-[#d8ad55] px-7 py-3 text-sm font-black tracking-wider text-black transition hover:bg-[#edc875]"
                  >
                    LIHAT JADWAL
                  </Link>

                  <Link
                    href="/movies"
                    className="rounded-lg border border-[#d8ad55]/60 px-7 py-3 text-sm font-bold text-[#d8ad55] transition hover:bg-[#d8ad55] hover:text-black"
                  >
                    KEMBALI KE KATALOG
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <footer className="border-t border-white/10 px-6 py-7 text-center text-xs text-neutral-500">
            Copyright 2027 SANFLIX. All Rights Reserved.
          </footer>
        </>
      )}
    </main>
  );
}


"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import MovieCard from "./movie-card";
import { getMovies, type Movie } from "@/lib/movies-api";

type MovieSectionProps = {
  title: string;
  subtitle: string;
  items: Movie[];
};

function MovieSection({
  title,
  subtitle,
  items,
}: MovieSectionProps) {
  return (
    <section className="mx-auto w-[92%] max-w-[1380px] py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[4px] text-[#d8ad55]">
            SANFLIX COLLECTION
          </p>

          <h2 className="text-2xl font-black text-white sm:text-3xl">
            {title}
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            {subtitle}
          </p>
        </div>

        <Link
          href="/movies"
          className="border-b border-[#d8ad55] pb-2 text-xs font-bold tracking-wider text-[#d8ad55] transition hover:text-white"
        >
          LIHAT SEMUA FILM →
        </Link>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:gap-6">
          {items.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-10 text-center">
          <p className="text-sm text-neutral-400">
            Belum ada film dalam kategori ini.
          </p>
        </div>
      )}
    </section>
  );
}

// Mengubah tanggal menjadi format YYYY-MM-DD tanpa membaca waktu sistem.
function getDateKey(date: string | null): string {
  if (!date) return "";
  return date.slice(0, 10);
}

export default function HomeMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      try {
        const data = await getMovies();

        if (active) {
          setMovies(data.filter((movie) => movie.isActive));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil data film."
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

  const {
    releasedMovies,
    upcomingMovies,
    latestMovies,
  } = useMemo(() => {
    // Tanggal hari ini diambil dari browser setelah data tersedia.
    // Nilai awal tidak menggunakan waktu sistem saat prerender.
    const todayKey = movies.length > 0
      ? new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Jakarta",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date())
      : "";

    const released = movies
      .filter((movie) => {
        const date = getDateKey(movie.releaseDate);
        return date !== "" && date <= todayKey;
      })
      .sort((a, b) =>
        getDateKey(b.releaseDate).localeCompare(
          getDateKey(a.releaseDate)
        )
      );

    const upcoming = movies
      .filter((movie) => {
        const date = getDateKey(movie.releaseDate);
        return date !== "" && date > todayKey;
      })
      .sort((a, b) =>
        getDateKey(a.releaseDate).localeCompare(
          getDateKey(b.releaseDate)
        )
      );

    const latest = [...movies]
      .sort((a, b) =>
        getDateKey(b.releaseDate).localeCompare(
          getDateKey(a.releaseDate)
        )
      )
      .slice(0, 8);

    return {
      releasedMovies: released,
      upcomingMovies: upcoming,
      latestMovies: latest,
    };
  }, [movies]);

  if (loading) {
    return (
      <section className="mx-auto w-[92%] max-w-[1380px] py-16 text-center">
        <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#d8ad55] border-t-transparent" />

        <p className="text-sm text-neutral-400">
          Memuat koleksi film SANFLIX...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-[92%] max-w-[1380px] py-16 text-center">
        <p className="text-red-400">{error}</p>

        <Link
          href="/movies"
          className="mt-4 inline-block text-[#d8ad55]"
        >
          Buka katalog film →
        </Link>
      </section>
    );
  }

  return (
    <div className="border-t border-white/10 bg-[#080808]">
      <MovieSection
        title="Sedang Tayang"
        subtitle="Film yang tanggal rilisnya telah tiba."
        items={releasedMovies.slice(0, 8)}
      />

      <div className="mx-auto w-[92%] max-w-[1380px] border-t border-white/10" />

      <MovieSection
        title="Segera Hadir"
        subtitle="Film dengan tanggal rilis mendatang."
        items={upcomingMovies.slice(0, 8)}
      />

      <div className="mx-auto w-[92%] max-w-[1380px] border-t border-white/10" />

      <MovieSection
        title="Koleksi Film SANFLIX"
        subtitle="Jelajahi koleksi film terbaru kami."
        items={latestMovies}
      />
    </div>
  );
}

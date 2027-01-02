"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getShowtimes, type Showtime } from "@/lib/showtimes-api";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPrice(value: number | string) {
  return Number(value).toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });
}

export default function ShowtimesPage() {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadShowtimes() {
    try {
      setLoading(true);
      setError("");
      const data = await getShowtimes();
      setShowtimes(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat jadwal tayang."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadShowtimes();
  }, []);

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-white/10 bg-black">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-black tracking-widest">
            <span className="text-[#d8ad55]">SAN</span>FLIX
          </Link>
          <div className="flex gap-5 text-sm">
            <Link href="/" className="text-neutral-400 hover:text-[#d8ad55]">
              Beranda
            </Link>
            <Link href="/movies" className="text-neutral-400 hover:text-[#d8ad55]">
              Film
            </Link>
            <Link href="/showtimes" className="font-bold text-[#d8ad55]">
              Jadwal
            </Link>
          </div>
        </nav>
      </header>

      <section className="border-b border-white/10 bg-gradient-to-br from-[#211909] to-[#090909] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.4em] text-[#d8ad55]">
            SANFLIX CINEMA EXPERIENCE
          </p>
          <h1 className="mt-5 text-4xl font-black sm:text-6xl">
            JADWAL <span className="text-[#d8ad55]">TAYANG</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400">
            Temukan jadwal film dan waktu tayang di bioskop SANFLIX.
            Pilih film yang ingin kamu tonton.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.3em] text-[#d8ad55]">
            NOW SHOWING
          </p>
          <h2 className="mt-2 text-3xl font-black">
            DAFTAR <span className="text-[#d8ad55]">JADWAL</span>
          </h2>
        </div>

        {loading ? (
          <p className="py-20 text-center text-neutral-400">
            Memuat jadwal tayang...
          </p>
        ) : error ? (
          <div className="rounded-xl border border-red-500/20 p-8 text-center">
            <p className="text-red-400">{error}</p>
            <button
              onClick={loadShowtimes}
              className="mt-5 rounded-lg bg-[#d8ad55] px-5 py-3 font-bold text-black"
            >
              Coba Lagi
            </button>
          </div>
        ) : showtimes.length === 0 ? (
          <div className="rounded-xl border border-white/10 p-12 text-center">
            <h3 className="text-xl font-bold">Belum Ada Jadwal Tayang</h3>
            <p className="mt-3 text-sm text-neutral-400">
              Jadwal film akan muncul setelah admin menambah jadwal tayang.
            </p>
            <Link
              href="/movies"
              className="mt-6 inline-block font-bold text-[#d8ad55]"
            >
              Jelajahi katalog film →
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {showtimes.map((item) => (
              <article
                key={item.id}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#141414] p-4 transition hover:border-[#d8ad55]/50"
              >
                <div className="h-44 w-28 shrink-0 overflow-hidden rounded-lg bg-[#242424]">
                  {item.movie.posterUrl ? (
                    <img
                      src={item.movie.posterUrl}
                      alt={item.movie.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-2 text-center text-xs text-neutral-500">
                      POSTER FILM
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-widest text-[#d8ad55]">
                    JADWAL BIOSKOP
                  </p>
                  <h3 className="mt-2 text-lg font-black">
                    {item.movie.title}
                  </h3>
                  <p className="mt-3 text-sm text-neutral-400">
                    {item.studio.cinema.name}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {item.studio.cinema.city} · Studio {item.studio.name}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-white">
                    {formatDate(item.startTime)}
                  </p>
                  <p className="mt-1 text-lg font-black text-[#d8ad55]">
                    {formatTime(item.startTime)}
                  </p>
                  <p className="mt-2 text-sm text-neutral-300">
                    {formatPrice(item.price)}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {item.showtimeSeats?.length ?? 0} kursi tersedia dalam studio
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-neutral-500">
        © 2027 SANFLIX. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}

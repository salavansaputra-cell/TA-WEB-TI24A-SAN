
import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/lib/movies-api";

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const duration = movie.duration
    ? `${Math.floor(movie.duration / 60)} jam ${movie.duration % 60} menit`
    : "Durasi belum tersedia";

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition duration-300 hover:-translate-y-2 hover:border-[#d8ad55]/60 hover:shadow-[0_15px_45px_rgba(216,173,85,0.12)]">
      <Link href={`/movies/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden bg-[#1b1b1b]">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt={`Poster ${movie.title}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-5 text-center text-sm text-neutral-500">
              Poster belum tersedia
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

          {movie.ageRating && (
            <span className="absolute right-3 top-3 rounded-md border border-[#d8ad55]/50 bg-black/80 px-3 py-1 text-xs font-bold text-[#d8ad55]">
              {movie.ageRating}
            </span>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-xs font-bold tracking-widest text-[#d8ad55]">
              SANFLIX MOVIE
            </p>

            <h2 className="mt-2 line-clamp-2 text-lg font-black text-white">
              {movie.title}
            </h2>
          </div>
        </div>

        <div className="space-y-3 p-4">
          <div className="flex min-h-6 flex-wrap gap-2">
            {movie.genres?.slice(0, 2).map((genre) => (
              <span
                key={genre.id}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-neutral-400"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <p className="text-xs text-neutral-500">{duration}</p>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs font-semibold text-neutral-400">
              Lihat detail
            </span>

            <span className="text-lg text-[#d8ad55] transition group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
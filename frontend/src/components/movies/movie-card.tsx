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
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
      <Link href={`/movies/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden bg-[#1b1b1b]">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt={`Poster ${movie.title}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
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
        </div>

        <div className="space-y-3 p-4">
          <h2 className="text-lg font-bold text-white">
            {movie.title}
          </h2>

          <p className="text-xs text-neutral-500">{duration}</p>
        </div>
      </Link>
    </article>
  );
}
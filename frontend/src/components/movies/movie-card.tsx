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
          <h2 className="absolute bottom-4 left-4 z-10 text-lg font-bold text-white">
            {movie.title}
          </h2>
        </div>

        <div className="space-y-3 p-4">
          <p className="text-xs text-neutral-500">{duration}</p>
        </div>
      </Link>
    </article>
  );
}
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
        <h2 className="p-4 text-lg font-bold text-white">
          {movie.title}
        </h2>

        <p className="px-4 pb-4 text-xs text-neutral-500">
          {duration}
        </p>
      </Link>
    </article>
  );
}
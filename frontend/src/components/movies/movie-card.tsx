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
    <article className="rounded-2xl bg-[#111111] p-4">
      <h2 className="text-lg font-bold text-white">
        {movie.title}
      </h2>

      <p className="mt-3 text-xs text-neutral-500">
        {duration}
      </p>
    </article>
  );
}
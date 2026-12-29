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
    <article>
      <h2>{movie.title}</h2>
      <p>{duration}</p>
    </article>
  );
}
import MovieCard from "./movie-card";
import type { Movie } from "@/lib/movies-api";

type MovieGridProps = {
  movies: Movie[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div>
      <h2>Daftar Film</h2>
      <p>Jumlah film: {movies.length}</p>
    </div>
  );
}
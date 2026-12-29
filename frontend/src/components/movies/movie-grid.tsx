import MovieCard from "./movie-card";
import type { Movie } from "@/lib/movies-api";

type MovieGridProps = {
  movies: Movie[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
        <div className="mb-4 text-5xl">🎬</div>

        <h2 className="text-xl font-bold text-white">
          Film Tidak Ditemukan
        </h2>

        <p className="mt-3 text-sm text-neutral-400">
          Belum ada film yang sesuai dengan pencarianmu.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:gap-6">
      {movies.map((movie) => (
        <div key={movie.id}>
          {movie.title}
        </div>
      ))}
    </div>
  );
}
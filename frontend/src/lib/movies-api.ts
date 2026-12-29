import { apiFetch } from "./api";

export type Genre = {
  id: string;
  name: string;
};

export type Movie = {
  id: string;
  tmdbId: number | null;
  title: string;
  synopsis: string | null;
  posterUrl: string | null;
  backdropUrl: string | null;
  duration: number;
  releaseDate: string | null;
  ageRating: string | null;
  isActive: boolean;
  genres: Genre[];
};

export async function getMovies(): Promise<Movie[]> {
  const result = await apiFetch<Movie[]>("/movies");

  if (!Array.isArray(result)) {
    throw new Error("Format data katalog film tidak valid.");
  }

  return result;
}

export async function getMovieById(id: string): Promise<Movie> {
  if (!id.trim()) {
    throw new Error("ID film tidak valid.");
  }

  return apiFetch<Movie>(`/movies/${encodeURIComponent(id)}`);
}
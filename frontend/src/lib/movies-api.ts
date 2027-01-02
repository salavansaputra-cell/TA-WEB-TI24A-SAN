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

export type MovieInput = {
  tmdbId?: number;
  title: string;
  synopsis?: string;
  posterPath?: string;
  backdropPath?: string;
  duration: number;
  releaseDate?: string;
};

export type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
};

export async function getMovies(): Promise<Movie[]> {
  const result = await apiFetch<Movie[]>("/movies");

  if (!Array.isArray(result)) {
    throw new Error("Format data film tidak valid.");
  }

  return result;
}

export async function getMovieById(id: string): Promise<Movie> {
  return apiFetch<Movie>(`/movies/${encodeURIComponent(id)}`);
}

export async function searchTmdbMovies(query: string) {
  return apiFetch<{ results: TmdbMovie[] }>(
    `/movies/search?query=${encodeURIComponent(query)}`
  );
}

export async function syncTmdbMovie(id: number) {
  return apiFetch<Movie>(`/movies/sync-tmdb/${id}`, {
    method: "POST",
  });
}

export async function createMovie(data: MovieInput) {
  return apiFetch<Movie>("/movies", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateMovie(id: string, data: MovieInput) {
  return apiFetch<Movie>(`/movies/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteMovie(id: string) {
  return apiFetch<Movie>(`/movies/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

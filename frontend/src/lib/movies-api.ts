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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getPopularMovies(page = 1): Promise<unknown> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL belum dikonfigurasi.");
  }

  const response = await fetch(
    `${API_BASE_URL}/movies/popular?page=${page}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(`Gagal memuat katalog film (${response.status}).`);
  }

  return response.json() as Promise<unknown>;
}

export async function getMovies(): Promise<Movie[]> {
  const result = await apiFetch<Movie[]>("/movies");

  if (!Array.isArray(result)) {
    throw new Error("Format data katalog film tidak valid.");
  }

  return result;
}

export async function getMovieById(id: string): Promise<Movie> {
  return apiFetch<Movie>(`/movies/${id}`);
}
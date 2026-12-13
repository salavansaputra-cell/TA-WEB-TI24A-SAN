"use client";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true);
        setError("");

        const result = await getPopularMovies(1);
        setMovies(result);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Terjadi kesalahan."
        );
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  return (
    <main>
      <h1>Katalog Film</h1>
      {loading && <p>Memuat katalog film...</p>}
      {error && <p>{error}</p>}
    </main>
  );
}
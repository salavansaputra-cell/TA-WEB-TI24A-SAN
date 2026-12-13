"use client";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError("");

        const result = await getPopularMovies(1);

        if (active) {
          setMovies(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Terjadi kesalahan."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Katalog Film</h1>
      {loading && <p>Memuat katalog film...</p>}
      {error && <p>{error}</p>}
    </main>
  );
}
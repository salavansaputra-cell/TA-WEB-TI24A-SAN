"use client";

import { useEffect, useState } from "react";

import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadMovies() {
    try {
      setLoading(true);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    }
  }

  return (
    <main>
      <h1>Katalog Film</h1>
    </main>
  );
}
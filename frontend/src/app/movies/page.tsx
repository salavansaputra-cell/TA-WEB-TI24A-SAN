"use client";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Memulai pemuatan katalog film.");
  }, []);

  return (
    <main>
      <h1>Katalog Film</h1>
      {loading && <p>Memuat katalog film...</p>}
      {error && <p>{error}</p>}
    </main>
  );
}
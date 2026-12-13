"use client";

import { useEffect, useState } from "react";

import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  return (
    <main>
      <h1>Katalog Film</h1>
    </main>
  );
}
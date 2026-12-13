"use client";

import { useEffect, useState } from "react";

import { getPopularMovies } from "@/lib/movies-api";

export default function MoviesPage() {
  const [movies, setMovies] = useState<unknown>(null);

  return (
    <main>
      <h1>Katalog Film</h1>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import {
  getGenres,
  createGenre,
  updateGenre,
  deleteGenre,
  type Genre,
} from "@/lib/genres-api";

export default function GenresPage() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadGenres() {
    try {
      setError("");
      const data = await getGenres();
      setGenres(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil genre.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGenres();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return;

    try {
      if (editId) {
        await updateGenre(editId, name.trim());
      } else {
        await createGenre(name.trim());
      }

      setName("");
      setEditId(null);
      await loadGenres();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan genre.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus genre ini?")) return;

    try {
      await deleteGenre(id);
      await loadGenres();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus genre.");
    }
  }

  return (
    <main className="min-h-screen bg-[#090909] p-6 text-white">
      <h1 className="text-2xl font-bold text-[#d4af37]">
        Manajemen Genre
      </h1>
      <p className="mt-2 text-sm text-neutral-400">
        Kelola kategori genre film SANFLIX.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap gap-3">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Masukkan nama genre"
          className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none focus:border-[#d4af37]"
        />
        <button className="rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-bold text-black">
          {editId ? "Simpan Perubahan" : "Tambah Genre"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
            }}
            className="rounded-lg border border-white/20 px-4 py-3 text-sm"
          >
            Batal
          </button>
        )}
      </form>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#151515]">
        <div className="border-b border-white/10 p-4">
          <h2 className="font-semibold">Daftar Genre ({genres.length})</h2>
        </div>

        {loading ? (
          <p className="p-5 text-sm text-neutral-400">Memuat data...</p>
        ) : genres.length === 0 ? (
          <p className="p-5 text-sm text-neutral-400">Belum ada data genre.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {genres.map((genre) => (
              <div key={genre.id} className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium">{genre.name}</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {genre.movies?.length ?? 0} film
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(genre.id);
                      setName(genre.name);
                    }}
                    className="rounded-md border border-[#d4af37]/40 px-3 py-2 text-xs text-[#d4af37]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(genre.id)}
                    className="rounded-md border border-red-500/30 px-3 py-2 text-xs text-red-400"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

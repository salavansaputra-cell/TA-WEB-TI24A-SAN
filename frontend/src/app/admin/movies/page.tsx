"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  getMovies,
  searchTmdbMovies,
  syncTmdbMovie,
  createMovie,
  updateMovie,
  deleteMovie,
  type Movie,
  type TmdbMovie,
  type MovieInput,
} from "@/lib/movies-api";

const emptyForm = {
  title: "",
  synopsis: "",
  posterPath: "",
  backdropPath: "",
  duration: "120",
  releaseDate: "",
};

export default function AdminMoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [keyword, setKeyword] = useState("");
  const [tmdbResults, setTmdbResults] = useState<TmdbMovie[]>([]);
  const [searching, setSearching] = useState(false);
  const [importing, setImporting] = useState<number | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  async function loadMovies() {
    try {
      setError("");
      const result = await getMovies();
      setMovies(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil data film.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function initialLoad() {
      try {
        const result = await getMovies();

        if (active) {
          setMovies(result);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil data film."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initialLoad();

    return () => {
      active = false;
    };
  }, []);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!keyword.trim()) return;

    try {
      setSearching(true);
      setMessage("");
      const result = await searchTmdbMovies(keyword.trim());
      setTmdbResults(result.results ?? []);
      if (!result.results?.length) {
        setMessage("Film tidak ditemukan di TMDB.");
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Pencarian TMDB gagal.");
    } finally {
      setSearching(false);
    }
  }

  async function handleImport(id: number) {
    try {
      setImporting(id);
      setMessage("");
      await syncTmdbMovie(id);
      await loadMovies();
      setMessage("Film berhasil disinkronkan ke SANFLIX.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Gagal mengimpor film.");
    } finally {
      setImporting(null);
    }
  }

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
    setMessage("");
  }

  function openEditForm(movie: Movie) {
    setEditingId(movie.id);
    setForm({
      title: movie.title,
      synopsis: movie.synopsis ?? "",
      posterPath: movie.posterUrl ?? "",
      backdropPath: movie.backdropUrl ?? "",
      duration: String(movie.duration),
      releaseDate: movie.releaseDate?.slice(0, 10) ?? "",
    });
    setFormOpen(true);
    setMessage("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data: MovieInput = {
      title: form.title.trim(),
      synopsis: form.synopsis.trim() || undefined,
      posterPath: form.posterPath.trim() || undefined,
      backdropPath: form.backdropPath.trim() || undefined,
      duration: Number(form.duration),
      releaseDate: form.releaseDate || undefined,
    };

    try {
      setSaving(true);
      setMessage("");

      if (editingId) {
        await updateMovie(editingId, data);
        setMessage("Data film berhasil diperbarui.");
      } else {
        await createMovie(data);
        setMessage("Film berhasil ditambahkan.");
      }

      setFormOpen(false);
      await loadMovies();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Gagal menyimpan film.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(movie: Movie) {
    if (!window.confirm(`Hapus film "${movie.title}"?`)) return;

    try {
      setMessage("");
      await deleteMovie(movie.id);
      await loadMovies();
      setMessage("Film berhasil dihapus.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Gagal menghapus film.");
    }
  }

  return (
    <section className="space-y-7">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.25em] text-[#d4af37]">
            MANAJEMEN DATA
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">Kelola Film</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Tambah, cari, edit, dan hapus film SANFLIX.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-bold text-black hover:bg-[#e8c65b]"
        >
          + Tambah Film
        </button>
      </header>

      {message && (
        <div className="rounded-lg border border-[#8b6b22]/40 bg-[#d4af37]/10 p-3 text-sm text-[#e8c65b]">
          {message}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-xl border border-[#8b6b22]/40 bg-[#151515] p-5"
        >
          <h3 className="text-lg font-bold text-white">
            {editingId ? "Edit Film" : "Tambah Film"}
          </h3>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">Judul Film</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">Sinopsis</label>
            <textarea
              rows={3}
              value={form.synopsis}
              onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
              className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-neutral-300">URL Poster</label>
              <input
                type="url"
                value={form.posterPath}
                onChange={(e) => setForm({ ...form, posterPath: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-neutral-300">URL Backdrop</label>
              <input
                type="url"
                value={form.backdropPath}
                onChange={(e) => setForm({ ...form, backdropPath: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-neutral-300">Durasi (menit)</label>
              <input
                required
                type="number"
                min="1"
                max="500"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-neutral-300">Tanggal Rilis</label>
              <input
                type="date"
                value={form.releaseDate}
                onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-[#090909] p-3 text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              disabled={saving}
              className="rounded-lg bg-[#d4af37] px-5 py-2.5 text-sm font-bold text-black disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : "Simpan Film"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-neutral-700 px-5 py-2.5 text-sm text-neutral-300"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <section className="space-y-4 rounded-xl border border-neutral-800 bg-[#151515] p-5">
        <div>
          <h3 className="font-bold text-white">Cari Film dari TMDB</h3>
          <p className="mt-1 text-sm text-neutral-400">
            Cari film dan impor ke database SANFLIX.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Masukkan judul film..."
            className="min-w-0 flex-1 rounded-lg border border-neutral-700 bg-[#090909] px-4 py-3 text-sm text-white outline-none focus:border-[#d4af37]"
          />
          <button
            disabled={searching || !keyword.trim()}
            className="rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-bold text-black disabled:opacity-50"
          >
            {searching ? "Mencari..." : "Cari TMDB"}
          </button>
        </form>

        {tmdbResults.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {tmdbResults.map((movie) => (
              <article
                key={movie.id}
                className="flex gap-3 rounded-lg border border-neutral-800 bg-[#0d0d0d] p-3"
              >
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`}
                    alt={movie.title}
                    className="h-28 w-20 rounded object-cover"
                  />
                ) : (
                  <div className="flex h-28 w-20 items-center justify-center rounded bg-neutral-800 text-xs text-neutral-500">
                    No Poster
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-white">{movie.title}</h4>
                  <p className="mt-1 text-xs text-neutral-500">
                    {movie.release_date || "Tanggal rilis tidak tersedia"}
                  </p>
                  <button
                    type="button"
                    disabled={importing === movie.id}
                    onClick={() => handleImport(movie.id)}
                    className="mt-3 rounded-md bg-[#d4af37] px-3 py-2 text-xs font-bold text-black disabled:opacity-50"
                  >
                    {importing === movie.id ? "Mengimpor..." : "Impor Film"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-xl border border-neutral-800 bg-[#151515]">
        <div className="flex items-center justify-between border-b border-neutral-800 p-5">
          <h3 className="font-bold text-white">Daftar Film SANFLIX</h3>
          <span className="text-xs text-neutral-400">{movies.length} film</span>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-neutral-400">Memuat data film...</p>
        ) : error ? (
          <p className="p-6 text-sm text-red-400">{error}</p>
        ) : movies.length === 0 ? (
          <p className="p-6 text-sm text-neutral-400">Belum ada film di database.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#101010] text-neutral-400">
                <tr>
                  <th className="p-4">Film</th>
                  <th className="p-4">Durasi</th>
                  <th className="p-4">TMDB ID</th>
                  <th className="p-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {movies.map((movie) => (
                  <tr key={movie.id} className="border-t border-neutral-800">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {movie.posterUrl ? (
                          <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            className="h-16 w-11 rounded object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-11 items-center justify-center rounded bg-neutral-800 text-xs text-neutral-500">
                            -
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-white">{movie.title}</p>
                          <p className="mt-1 text-xs text-neutral-500">
                            {movie.releaseDate?.slice(0, 10) || "Tanggal belum tersedia"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-neutral-300">{movie.duration} menit</td>
                    <td className="p-4 text-neutral-400">{movie.tmdbId ?? "-"}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(movie)}
                          className="rounded-md border border-[#8b6b22] px-3 py-2 text-xs font-semibold text-[#d4af37] hover:bg-[#d4af37]/10"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(movie)}
                          className="rounded-md border border-red-900 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-950/40"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}


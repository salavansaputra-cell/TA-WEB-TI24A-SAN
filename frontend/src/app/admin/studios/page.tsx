"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getCinemas, type Cinema } from "@/lib/cinemas-api";
import {
  getStudios,
  createStudio,
  updateStudio,
  deleteStudio,
  type Studio,
} from "@/lib/studios-api";

export default function AdminStudiosPage() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [cinemaId, setCinemaId] = useState("");
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("100");
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setError("");
      const [studioData, cinemaData] = await Promise.all([
        getStudios(),
        getCinemas(),
      ]);
      setStudios(studioData);
      setCinemas(cinemaData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setCinemaId("");
    setName("");
    setCapacity("100");
    setEditId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const data = {
        cinemaId,
        name: name.trim(),
        capacity: Number(capacity),
      };

      if (editId) {
        await updateStudio(editId, data);
      } else {
        await createStudio(data);
      }

      resetForm();
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan studio.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus studio ini?")) return;

    try {
      await deleteStudio(id);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus studio.");
    }
  }

  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm text-[#d4af37]">MANAJEMEN</p>
        <h2 className="mt-1 text-2xl font-bold text-white">Kelola Studio</h2>
        <p className="mt-2 text-sm text-neutral-400">
          Pengelolaan studio bioskop SANFLIX.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-white/10 bg-[#151515] p-5">
        <select
          required
          value={cinemaId}
          onChange={(e) => setCinemaId(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white"
        >
          <option value="">Pilih Bioskop</option>
          {cinemas.map((cinema) => (
            <option key={cinema.id} value={cinema.id}>
              {cinema.name}
            </option>
          ))}
        </select>

        <input
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama studio"
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white"
        />

        <input
          required
          type="number"
          min="1"
          max="1000"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          placeholder="Kapasitas kursi"
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white"
        />

        <div className="flex gap-2">
          <button className="rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-bold text-black">
            {editId ? "Simpan Perubahan" : "Tambah Studio"}
          </button>

          {editId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-white/20 px-4 text-sm text-white">
              Batal
            </button>
          )}
        </div>
      </form>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="rounded-xl border border-white/10 bg-[#151515]">
        <div className="border-b border-white/10 p-4 font-semibold text-white">
          Daftar Studio ({studios.length})
        </div>

        {loading ? (
          <p className="p-5 text-sm text-neutral-400">Memuat data...</p>
        ) : studios.length === 0 ? (
          <p className="p-5 text-sm text-neutral-400">Belum ada data studio.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {studios.map((studio) => (
              <div key={studio.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-white">{studio.name}</p>
                  <p className="mt-1 text-xs text-neutral-400">
                    {studio.cinema?.name ?? "Bioskop tidak diketahui"}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Kapasitas: {studio.capacity} kursi
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(studio.id);
                      setCinemaId(studio.cinemaId);
                      setName(studio.name);
                      setCapacity(String(studio.capacity));
                    }}
                    className="rounded-md border border-[#d4af37]/40 px-3 py-2 text-xs text-[#d4af37]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(studio.id)}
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
    </section>
  );
}

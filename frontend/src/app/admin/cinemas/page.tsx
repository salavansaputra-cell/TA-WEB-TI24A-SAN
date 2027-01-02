"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  getCinemas,
  createCinema,
  updateCinema,
  deleteCinema,
  type Cinema,
} from "@/lib/cinemas-api";

export default function AdminCinemasPage() {
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCinemas() {
    try {
      setError("");
      setCinemas(await getCinemas());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil data bioskop.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCinemas();
  }, []);

  function resetForm() {
    setName("");
    setAddress("");
    setCity("");
    setEditId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const data = { name: name.trim(), address: address.trim(), city: city.trim() };

      if (editId) {
        await updateCinema(editId, data);
      } else {
        await createCinema(data);
      }

      resetForm();
      await loadCinemas();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan bioskop.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus bioskop ini?")) return;

    try {
      await deleteCinema(id);
      await loadCinemas();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus bioskop.");
    }
  }

  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm text-[#d4af37]">MANAJEMEN</p>
        <h2 className="mt-1 text-2xl font-bold text-white">Kelola Bioskop</h2>
        <p className="mt-2 text-sm text-neutral-400">Data bioskop SANFLIX.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-white/10 bg-[#151515] p-5">
        <input
          required
          maxLength={150}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama bioskop"
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white outline-none"
        />
        <input
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Alamat bioskop"
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white outline-none"
        />
        <input
          required
          maxLength={100}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Kota"
          className="rounded-lg border border-white/10 bg-[#090909] p-3 text-sm text-white outline-none"
        />

        <div className="flex gap-2">
          <button className="rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-bold text-black">
            {editId ? "Simpan Perubahan" : "Tambah Bioskop"}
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
          Daftar Bioskop ({cinemas.length})
        </div>

        {loading ? (
          <p className="p-5 text-sm text-neutral-400">Memuat data...</p>
        ) : cinemas.length === 0 ? (
          <p className="p-5 text-sm text-neutral-400">Belum ada data bioskop.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {cinemas.map((cinema) => (
              <div key={cinema.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-white">{cinema.name}</p>
                  <p className="mt-1 text-xs text-neutral-400">{cinema.address}</p>
                  <p className="mt-1 text-xs text-neutral-500">{cinema.city}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(cinema.id);
                      setName(cinema.name);
                      setAddress(cinema.address);
                      setCity(cinema.city);
                    }}
                    className="rounded-md border border-[#d4af37]/40 px-3 py-2 text-xs text-[#d4af37]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cinema.id)}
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

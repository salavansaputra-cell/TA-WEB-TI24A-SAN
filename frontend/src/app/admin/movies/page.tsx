
export default function AdminMoviesPage() {
  return (
    <section className="space-y-3">
      <p className="text-sm text-[#d4af37]">
        MANAJEMEN
      </p>

      <h2 className="text-2xl font-bold text-white">
        Kelola Film
      </h2>

      <p className="text-sm text-neutral-400">
        Halaman pengelolaan data film SANFLIX.
        Integrasi API dilakukan setelah kontrak
        endpoint tersedia.
      </p>

      <div className="rounded-xl border border-neutral-800 bg-[#151515] p-5 text-sm text-neutral-400">
        Area tabel film dan tombol tambah/edit/hapus
        akan dibuat pada tahap integrasi.
      </div>
    </section>
  );
}

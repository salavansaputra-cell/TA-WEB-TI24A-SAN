
const summary = [
  { label: "Total Film", value: "—" },
  { label: "Bioskop", value: "—" },
  { label: "Jadwal Tayang", value: "—" },
  { label: "Pemesanan", value: "—" },
];

export default function AdminDashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm text-[#d4af37]">OVERVIEW</p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          Dashboard
        </h2>

        <p className="mt-2 text-sm text-neutral-400">
          Ringkasan pengelolaan sistem pemesanan tiket SANFLIX.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-neutral-800 bg-[#151515] p-5"
          >
            <p className="text-sm text-neutral-400">
              {item.label}
            </p>

            <p className="mt-3 text-3xl font-bold text-[#e0bd58]">
              {item.value}
            </p>

            <p className="mt-2 text-xs text-neutral-600">
              Menunggu integrasi API
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

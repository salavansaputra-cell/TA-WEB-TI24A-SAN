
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

      <div>
        {summary.map((item) => (
          <div key={item.label}>
            <p>{item.label}</p>
            <p>{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


const summary = [
  {
    label: "Total Film",
    value: "—",
    icon: "▣",
    color: "text-[#d4af37]",
  },
  {
    label: "Bioskop",
    value: "—",
    icon: "▤",
    color: "text-red-500",
  },
  {
    label: "Jadwal Tayang",
    value: "—",
    icon: "◷",
    color: "text-[#d4af37]",
  },
  {
    label: "Pemesanan",
    value: "—",
    icon: "▱",
    color: "text-red-500",
  },
];

export default function AdminDashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold tracking-wider text-[#d4af37]">
          OVERVIEW
        </p>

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
            className="rounded-xl border border-neutral-800 border-t-2 border-t-[#8b6b22] bg-[#151515] p-5 transition duration-300 hover:bg-[#1b1b1b]"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-neutral-400">
                {item.label}
              </p>

              <span className={`text-2xl ${item.color}`}>
                {item.icon}
              </span>
            </div>

            <p className="mt-4 text-3xl font-bold text-[#e0bd58]">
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

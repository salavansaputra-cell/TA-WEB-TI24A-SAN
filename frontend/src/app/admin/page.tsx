import Link from "next/link";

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

const quickMenus = [
  { label: "Kelola Film", href: "/admin/movies", icon: "▣" },
  { label: "Kelola Bioskop", href: "/admin/cinemas", icon: "▤" },
  { label: "Kelola Studio", href: "/admin/studios", icon: "▥" },
  { label: "Kelola Kursi", href: "/admin/seats", icon: "▧" },
  { label: "Jadwal Tayang", href: "/admin/showtimes", icon: "◷" },
  { label: "Pemesanan", href: "/admin/bookings", icon: "▱" },
  { label: "Pengguna", href: "/admin/users", icon: "♙" },
];

export default function AdminDashboardPage() {
  return (
    <section className="w-full space-y-8">
      {/* Judul Dashboard */}
      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#d4af37] sm:text-sm">
          OVERVIEW
        </p>

        <h2 className="text-2xl font-bold text-white sm:text-3xl">Dashboard</h2>

        <p className="max-w-2xl text-sm leading-6 text-neutral-400">
          Ringkasan pengelolaan sistem pemesanan tiket SANFLIX.
        </p>
      </div>

      {/* Statistik Dashboard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-neutral-800 border-t-2 border-t-[#8b6b22] bg-[#151515] p-5 transition duration-300 hover:bg-[#1b1b1b]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-neutral-400">{item.label}</p>

              <span className={`text-2xl ${item.color}`}>{item.icon}</span>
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

      {/* Menu Akses Cepat */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Akses Cepat</h3>

          <p className="mt-1 text-sm text-neutral-500">
            Pilih menu untuk membuka halaman pengelolaan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickMenus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#151515] p-4 transition duration-300 hover:border-[#8b6b22] hover:bg-[#1b1b1b]"
            >
              <span className="text-xl text-[#d4af37]">{menu.icon}</span>

              <span className="text-sm font-medium text-neutral-200">
                {menu.label}
              </span>

              <span className="ml-auto text-neutral-500">→</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Informasi dan Aktivitas */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Informasi Sistem */}
        <div className="rounded-xl border border-neutral-800 bg-[#151515] p-5">
          <p className="text-xs font-semibold tracking-widest text-[#d4af37]">
            INFORMASI SISTEM
          </p>

          <h3 className="mt-2 text-lg font-semibold text-white">
            SANFLIX Management System
          </h3>

          <p className="mt-2 text-sm leading-6 text-neutral-400">
            Panel administrator digunakan untuk membantu pengelolaan data film,
            bioskop, studio, kursi, jadwal tayang, pemesanan, dan pengguna pada
            sistem SANFLIX.
          </p>

          <div className="mt-4 flex items-start gap-2 border-t border-neutral-800 pt-4">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-yellow-500" />

            <p className="text-xs leading-5 text-neutral-500">
              Integrasi backend menunggu kesepakatan API.
            </p>
          </div>
        </div>

        {/* Aktivitas Terbaru */}
        <div className="rounded-xl border border-neutral-800 bg-[#151515] p-5">
          <p className="text-xs font-semibold tracking-widest text-[#d4af37]">
            AKTIVITAS TERBARU
          </p>

          <h3 className="mt-2 text-lg font-semibold text-white">
            Riwayat Aktivitas
          </h3>

          <div className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-lg border border-dashed border-neutral-800 p-5 text-center">
            <span className="text-3xl text-neutral-600">◷</span>

            <p className="mt-3 text-sm text-neutral-400">
              Belum ada aktivitas yang ditampilkan.
            </p>

            <p className="mt-1 text-xs leading-5 text-neutral-600">
              Menunggu integrasi data aktivitas dari backend.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

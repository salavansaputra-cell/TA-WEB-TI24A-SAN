import Link from "next/link";

type SummaryItem = {
  label: string;
  value: string;
  icon: string;
  color: string;
};

type QuickMenuItem = {
  label: string;
  href: string;
  icon: string;
};

const summary: SummaryItem[] = [
  { label: "Total Film", value: "-", icon: "FL", color: "text-[#d4af37]" },
  { label: "Bioskop", value: "-", icon: "BK", color: "text-red-500" },
  { label: "Jadwal Tayang", value: "-", icon: "JT", color: "text-[#d4af37]" },
  { label: "Pemesanan", value: "-", icon: "PM", color: "text-red-500" },
];

const quickMenus: QuickMenuItem[] = [
  { label: "Kelola Film", href: "/admin/movies", icon: "FL" },
  { label: "Kelola Bioskop", href: "/admin/cinemas", icon: "BK" },
  { label: "Kelola Studio", href: "/admin/studios", icon: "ST" },
  { label: "Kelola Kursi", href: "/admin/seats", icon: "KS" },
  { label: "Jadwal Tayang", href: "/admin/showtimes", icon: "JT" },
  { label: "Pemesanan", href: "/admin/bookings", icon: "PM" },
  { label: "Pengguna", href: "/admin/users", icon: "PG" },
];

export default function AdminDashboardPage() {
  return (
    <section className="w-full space-y-8">
      <header className="space-y-2 border-b border-neutral-800 pb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#d4af37] sm:text-sm">
          OVERVIEW
        </p>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Dashboard</h2>
        <p className="max-w-2xl text-sm leading-6 text-neutral-400">
          Ringkasan pengelolaan sistem pemesanan tiket SANFLIX.
        </p>
      </header>

      <section
        aria-label="Ringkasan statistik"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summary.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-neutral-800 border-t-2 border-t-[#8b6b22] bg-[#151515] p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#1b1b1b]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-neutral-400">{item.label}</p>
              <span
                aria-hidden="true"
                className={`text-sm font-bold ${item.color}`}
              >
                {item.icon}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-[#e0bd58]">
              {item.value}
            </p>
            <p className="mt-2 text-xs text-neutral-500">Data belum tersedia</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="quick-menu-title" className="space-y-4">
        <div>
          <h3
            id="quick-menu-title"
            className="text-lg font-semibold text-white"
          >
            Akses Cepat
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            Pilih menu untuk membuka halaman pengelolaan.
          </p>
        </div>

        <nav aria-label="Menu pengelolaan">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickMenus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                aria-label={menu.label}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-neutral-800 bg-[#151515] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#8b6b22] hover:bg-[#1b1b1b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#252015] text-xs font-bold text-[#d4af37] transition-colors group-hover:bg-[#352b17]"
                >
                  {menu.icon}
                </span>
                <span className="min-w-0 text-sm font-medium text-neutral-200">
                  {menu.label}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto shrink-0 text-neutral-500 transition-transform group-hover:translate-x-1"
                >
                  {">"}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <section
        aria-label="Informasi dan aktivitas"
        className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      >
        <article className="rounded-xl border border-neutral-800 bg-[#151515] p-5">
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
            <span
              aria-hidden="true"
              className="mt-1 h-2 w-2 shrink-0 rounded-full bg-yellow-500"
            />
            <p className="text-xs leading-5 text-neutral-500">
              Integrasi backend menunggu kesepakatan API.
            </p>
          </div>
        </article>

        <article className="rounded-xl border border-neutral-800 bg-[#151515] p-5">
          <p className="text-xs font-semibold tracking-widest text-[#d4af37]">
            AKTIVITAS TERBARU
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">
            Riwayat Aktivitas
          </h3>
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-lg border border-dashed border-neutral-800 p-5 text-center"
          >
            <span
              aria-hidden="true"
              className="text-2xl font-bold text-neutral-600"
            >
              --
            </span>
            <p className="mt-3 text-sm text-neutral-400">
              Belum ada aktivitas yang ditampilkan.
            </p>
            <p className="mt-1 text-xs leading-5 text-neutral-600">
              Riwayat aktivitas akan ditampilkan setelah sumber data backend
              tersedia.
            </p>
          </div>
        </article>
      </section>
    </section>
  );
}

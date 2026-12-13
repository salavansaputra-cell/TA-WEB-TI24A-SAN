type MovieDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm tracking-[0.25em] text-[#d4af37]">
          SANFLIX
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Detail Film
        </h1>

        <p className="mt-3 text-neutral-400">
          ID film: {id}
        </p>

        {/* TODO:
            Hubungkan ke endpoint detail yang sudah dikonfirmasi.
        */}
      </section>
    </main>
  );
}
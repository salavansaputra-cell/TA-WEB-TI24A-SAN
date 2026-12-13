type MovieDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-black">
      <h1>Detail Film</h1>
      <p>ID film: {id}</p>
    </main>
  );
}
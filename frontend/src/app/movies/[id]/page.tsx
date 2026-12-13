type MovieDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const resolvedParams = await params;

  return (
    <main>
      <h1>Detail Film</h1>
    </main>
  );
}
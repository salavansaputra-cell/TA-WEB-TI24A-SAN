type MovieGridProps = {
  movies: unknown[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div>
      <h2>Daftar Film</h2>
      <p>Jumlah film: {movies.length}</p>
    </div>
  );
}
const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/movies/popular?page=1`
);
 
if (!response.ok) {
  throw new Error("Gagal memuat daftar film");
}
 
const movies = await response.json();


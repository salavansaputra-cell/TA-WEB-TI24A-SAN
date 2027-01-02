import { apiFetch } from "./api";

export type Showtime = {
  id: string;
  startTime: string;
  endTime: string;
  price: number | string;
  movie: {
    id: string;
    tmdbId: number | null;
    title: string;
    posterUrl: string | null;
    duration: number;
    ageRating: string | null;
  };
  studio: {
    name: string;
    cinema: {
      name: string;
      city: string;
      address: string;
    };
  };
  showtimeSeats: {
    id: string;
    status: string;
    seat: {
      row: string;
      number: number;
    };
  }[];
};

export async function getShowtimes(): Promise<Showtime[]> {
  const result = await apiFetch<Showtime[]>("/showtimes");

  if (!Array.isArray(result)) {
    throw new Error("Format data jadwal tidak valid.");
  }

  return result;
}

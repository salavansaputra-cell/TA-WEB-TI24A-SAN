import { apiFetch } from "./api";

export type Cinema = {
  id: string;
  name: string;
  address: string;
  city: string;
  isActive: boolean;
};

export type CinemaInput = {
  name: string;
  address: string;
  city: string;
};

export function getCinemas() {
  return apiFetch<Cinema[]>("/cinemas");
}

export function createCinema(data: CinemaInput) {
  return apiFetch<Cinema>("/cinemas", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateCinema(id: string, data: CinemaInput) {
  return apiFetch<Cinema>(`/cinemas/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteCinema(id: string) {
  return apiFetch<void>(`/cinemas/${id}`, {
    method: "DELETE",
  });
}

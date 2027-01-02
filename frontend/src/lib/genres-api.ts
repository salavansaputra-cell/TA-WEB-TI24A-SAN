import { apiFetch } from "./api";

export type Genre = {
  id: string;
  name: string;
  movies?: { id: string }[];
};

export function getGenres() {
  return apiFetch<Genre[]>("/genres");
}

export function createGenre(name: string) {
  return apiFetch<Genre>("/genres", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function updateGenre(id: string, name: string) {
  return apiFetch<Genre>(`/genres/${id}`, {
    method: "PUT",
    body: JSON.stringify({ name }),
  });
}

export function deleteGenre(id: string) {
  return apiFetch<void>(`/genres/${id}`, {
    method: "DELETE",
  });
}

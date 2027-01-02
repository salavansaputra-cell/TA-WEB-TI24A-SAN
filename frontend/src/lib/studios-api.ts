import { apiFetch } from "./api";

export type Studio = {
  id: string;
  cinemaId: string;
  name: string;
  capacity: number;
  cinema?: {
    id: string;
    name: string;
    city: string;
  };
};

export type StudioInput = {
  cinemaId: string;
  name: string;
  capacity: number;
};

export function getStudios() {
  return apiFetch<Studio[]>("/studios");
}

export function createStudio(data: StudioInput) {
  return apiFetch<Studio>("/studios", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateStudio(id: string, data: StudioInput) {
  return apiFetch<Studio>(`/studios/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteStudio(id: string) {
  return apiFetch<void>(`/studios/${id}`, {
    method: "DELETE",
  });
}

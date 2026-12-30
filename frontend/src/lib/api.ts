const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

type ApiOptions = RequestInit;

export async function apiFetch<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  // Ambil JWT hanya ketika request berjalan di browser.
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("sanflix_token");

    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    let message = `Permintaan gagal (${response.status})`;

    try {
      const result = await response.json();

      if (result.message) {
        message = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message;
      }
    } catch {
      // Pertahankan pesan default jika respons bukan JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

// Menyimpan JWT setelah login.
export function saveAuthToken(token: string): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("sanflix_token", token);
  }
}

// Mengambil JWT dari localStorage.
export function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("sanflix_token");
}

// Menghapus JWT dari localStorage.
export function removeAuthToken(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem("sanflix_token");
  }
}

// Alias untuk fungsi removeAuthToken.
export const clearAuthToken = removeAuthToken;

export { API_BASE_URL };

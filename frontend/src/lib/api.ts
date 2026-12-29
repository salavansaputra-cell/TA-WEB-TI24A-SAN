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

  let token: string | null = null;

  if (typeof window !== "undefined") {
    token = window.localStorage.getItem("sanflix_token");
  }

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const requestUrl = `${API_BASE_URL}${normalizedEndpoint}`;

  const response = await fetch(requestUrl, {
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
      // Gunakan pesan default jika response bukan JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function saveAuthToken(token: string): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("sanflix_token", token);
  }
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("sanflix_token");
}

export function removeAuthToken(): void {
  if (typeof window !== "undefined") {
  }
}

export { API_BASE_URL };
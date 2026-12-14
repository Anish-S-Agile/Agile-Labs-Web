// Minimal HTTP client for the backend (replaces Wasp's generated client SDK).
export const API_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  (import.meta.env.REACT_APP_API_URL as string | undefined) ??
  "http://localhost:3001";

const TOKEN_KEY = "app:sessionId";
const listeners = new Set<() => void>();

export const session = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set(id: string | null) {
    if (id) localStorage.setItem(TOKEN_KEY, id);
    else localStorage.removeItem(TOKEN_KEY);
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
};

export async function http<T = any>(
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const token = session.get();
  const res = await fetch(`${API_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
  });
  if (res.status === 401) session.set(null);
  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;
  if (!res.ok) {
    const err: any = new Error(data?.message ?? res.statusText);
    err.statusCode = res.status;
    err.data = data?.data;
    throw err;
  }
  return data as T;
}

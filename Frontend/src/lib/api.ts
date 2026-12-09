const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8001";

export function getToken() {
  return typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
}

export function setToken(t: string | null) {
  if (typeof window === "undefined") return;
  if (t) {
    localStorage.setItem("admin_token", t);
  } else {
    localStorage.removeItem("admin_token");
  }
}

export async function api(path: string, opts: RequestInit = {}) {
  const headers = new Headers(opts.headers);
  headers.set("Content-Type", "application/json");
  const t = getToken();
  if (t) headers.set("Authorization", `Bearer ${t}`);
  const res = await fetch(`${API_URL}${path}`, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  return data;
}

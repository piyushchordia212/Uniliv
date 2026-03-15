const domain = process.env.EXPO_PUBLIC_DOMAIN ?? "";

export const API_BASE = domain ? `https://${domain}/api` : "/api";
export const DEMO_USER_ID = "user_demo";

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function seedData() {
  await apiFetch("/seed/properties", { method: "POST" });
  await apiFetch("/seed/demo-bookings", { method: "POST" });
}

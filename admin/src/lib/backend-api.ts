import { apiUrl } from "./api";

const LS_KEY = "admin_api_key";

/**
 * Clave para Authorization: Bearer …
 * 1) NEXT_PUBLIC_ADMIN_API_KEY en admin/.env.local (recomendado: misma que ADMIN_API_KEY del backend)
 * 2) Si no hay env, localStorage (compatibilidad)
 */
export function getAdminApiKey(): string {
  const fromEnv = process.env.NEXT_PUBLIC_ADMIN_API_KEY?.trim();
  if (fromEnv) return fromEnv;
  if (typeof window === "undefined") return "";
  return localStorage.getItem(LS_KEY) ?? "";
}

/** @deprecated Usar getAdminApiKey */
export function getStoredApiKey(): string {
  return getAdminApiKey();
}

export function setStoredApiKey(key: string) {
  if (typeof window === "undefined") return;
  if (key.trim()) localStorage.setItem(LS_KEY, key.trim());
  else localStorage.removeItem(LS_KEY);
}

export type BackendUser = {
  id: string;
  name: string;
  zkUserId: number;
  fingerprintId: string | null;
  faceId: string | null;
  role: string;
  memberships: Array<{
    id: string;
    status: "ACTIVE" | "EXPIRED";
    expiresAt: string;
  }>;
};

async function backendFetch(path: string, init: RequestInit = {}) {
  const key = getAdminApiKey();
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  if (key) headers.set("Authorization", `Bearer ${key}`);
  const res = await fetch(apiUrl(path), { ...init, headers });
  const text = await res.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      body = text;
    }
  }
  if (!res.ok) {
    let msg = res.statusText;
    if (typeof body === "object" && body !== null && "message" in body) {
      const m = (body as { message: unknown }).message;
      msg = Array.isArray(m) ? m.join(", ") : String(m);
    } else if (typeof body === "string") {
      msg = body;
    }
    throw new Error(msg || `Error ${res.status}`);
  }
  return body;
}

export async function fetchUsers(): Promise<BackendUser[]> {
  const data = await backendFetch("/users");
  return Array.isArray(data) ? (data as BackendUser[]) : [];
}

export async function createUser(payload: {
  name: string;
  zkUserId: number;
  fingerprintId?: string;
  faceId?: string;
}) {
  return backendFetch("/users", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function activateMembership(userId: string, expiresAtIso: string) {
  return backendFetch("/memberships/activate", {
    method: "POST",
    body: JSON.stringify({ userId, expiresAt: expiresAtIso }),
  });
}

export async function expireMembership(userId: string) {
  return backendFetch("/memberships/expire", {
    method: "POST",
    body: JSON.stringify({ userId }),
  });
}

export type SyncManualResult = {
  ok: boolean;
  deviceRows: number;
  inserted: number;
  error?: string;
};

export async function syncAttendanceManual(): Promise<SyncManualResult> {
  return backendFetch("/sync/manual", { method: "POST" }) as Promise<SyncManualResult>;
}

/**
 * En el navegador, por defecto las rutas van a `/api-backend/*` y Next.js las reenvía al Nest (mismo origen → sin CORS).
 * Desactiva con NEXT_PUBLIC_USE_API_PROXY=false y usa NEXT_PUBLIC_API_URL directo (requiere CORS en el backend).
 */
function useApiProxy(): boolean {
  if (typeof window === "undefined") return false;
  return process.env.NEXT_PUBLIC_USE_API_PROXY !== "false";
}

export function apiUrl(path: string) {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (typeof window !== "undefined" && useApiProxy()) {
    return `/api-backend${p}`;
  }
  const base = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
  return `${base}${p}`;
}

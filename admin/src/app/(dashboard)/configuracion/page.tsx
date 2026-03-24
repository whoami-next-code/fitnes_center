"use client";

import { useEffect, useState } from "react";
import { getAdminApiKey, setStoredApiKey } from "@/lib/backend-api";
import { apiUrl } from "@/lib/api";

export default function ConfiguracionPage() {
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [healthHref, setHealthHref] = useState("/api-backend/health");
  const [apiBase, setApiBase] = useState("Proxy → /api-backend → Nest");

  const fromEnv = !!process.env.NEXT_PUBLIC_ADMIN_API_KEY?.trim();

  useEffect(() => {
    setApiKey(getAdminApiKey());
    setHealthHref(apiUrl("/health"));
    setApiBase(
      process.env.NEXT_PUBLIC_USE_API_PROXY === "false"
        ? (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000").replace(/\/$/, "")
        : "Mismo origen: /api-backend → Nest (sin CORS)",
    );
  }, []);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Configuración</h2>
        <p className="mt-1 text-sm text-zinc-600">
          La clave API puede ir en <code className="rounded bg-zinc-100 px-1">admin/.env.local</code> y no
          hace falta volver a escribirla al reiniciar el admin.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <label className="block text-sm font-medium text-zinc-800">
          Conexión API
          <input
            type="text"
            readOnly
            className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-zinc-50 px-3 py-2 text-sm text-zinc-600"
            value={apiBase}
          />
          <span className="mt-1 block text-xs text-zinc-500">
            URL del Nest: <code className="rounded bg-zinc-100 px-1">BACKEND_URL</code> o{" "}
            <code className="rounded bg-zinc-100 px-1">NEXT_PUBLIC_API_URL</code> en{" "}
            <code className="rounded bg-zinc-100 px-1">.env.local</code> (solo para el proxy). Reinicia{" "}
            <code className="rounded bg-zinc-100 px-1">npm run dev</code> si la cambias.
          </span>
        </label>

        {fromEnv ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950">
            <p className="font-medium">Clave API configurada en proyecto</p>
            <p className="mt-1 text-xs text-emerald-900/90">
              Se usa <code className="rounded bg-white/70 px-1">NEXT_PUBLIC_ADMIN_API_KEY</code> (la misma
              que <code className="rounded bg-white/70 px-1">ADMIN_API_KEY</code> en el backend). No necesitas
              guardar nada aquí.
            </p>
          </div>
        ) : (
          <>
            <label className="block text-sm font-medium text-zinc-800">
              Clave API del backend (<code className="text-xs">ADMIN_API_KEY</code>)
              <input
                type="password"
                autoComplete="off"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setSaved(false);
                }}
                className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none"
                placeholder="Opcional si defines NEXT_PUBLIC_ADMIN_API_KEY en .env.local"
              />
              <span className="mt-1 block text-xs text-zinc-500">
                Solo si no usas variable de entorno: se guarda en el navegador (localStorage).
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStoredApiKey(apiKey);
                  setSaved(true);
                  window.dispatchEvent(new Event("admin-api-key-changed"));
                }}
                className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                Guardar clave en navegador
              </button>
              {saved && <span className="text-sm text-emerald-700">Guardado.</span>}
            </div>
          </>
        )}

        <p className="text-xs text-zinc-500">
          Prueba de conectividad (vía proxy):{" "}
          <a
            href={healthHref}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] underline"
          >
            {healthHref}
          </a>
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <label className="block text-sm font-medium text-zinc-800">
          Nombre del gimnasio
          <input
            type="text"
            className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none"
            defaultValue="Fitness Center Demo"
          />
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-700">
          <input
            type="checkbox"
            defaultChecked
            className="rounded border-zinc-300 text-[var(--accent)] focus:ring-[var(--accent)]"
          />
          Alertas de sesión expirada (como en login de producción)
        </label>
      </div>
    </div>
  );
}

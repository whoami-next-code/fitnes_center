"use client";

import { useRouter } from "next/navigation";
import { Dumbbell } from "lucide-react";
import { FormEvent } from "react";

export default function AdminLoginPage() {
  const router = useRouter();

  function handleDemo(e: FormEvent) {
    e.preventDefault();
    router.push("/");
  }

  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-[var(--background)] px-4 py-16">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[var(--accent)] ring-1 ring-red-100">
            <Dumbbell className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-zinc-900">Fitness Center</h1>
          <p className="mt-1 text-sm text-zinc-600">Inicia sesión en el panel de gestión</p>
        </div>

        <form
          onSubmit={handleDemo}
          className="space-y-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-lg shadow-zinc-200/80"
        >
          <label className="block text-sm font-medium text-zinc-800">
            Correo
            <input
              type="email"
              autoComplete="username"
              className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              placeholder="admin@gym.com"
              defaultValue="admin@demo.local"
            />
          </label>
          <label className="block text-sm font-medium text-zinc-800">
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              placeholder="••••••••"
              defaultValue="demo"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            Entrar (modo demo)
          </button>
          <p className="text-center text-xs text-zinc-500">
            Sin backend: en producción, una URL de checking suele exigir sesión (como en portales
            de gestión de gimnasio); aquí cualquier envío abre el panel demo.
          </p>
        </form>
      </div>
    </div>
  );
}

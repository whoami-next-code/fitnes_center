"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  activateMembership,
  createUser,
  expireMembership,
  fetchUsers,
  getAdminApiKey,
  syncAttendanceManual,
  type BackendUser,
} from "@/lib/backend-api";
import { CreditCard, Loader2, RefreshCw, UserPlus } from "lucide-react";

function membershipLabel(user: BackendUser): { text: string; className: string } {
  const m = user.memberships[0];
  if (!m) {
    return { text: "Sin membresía", className: "bg-zinc-100 text-zinc-600 ring-zinc-200" };
  }
  if (m.status === "ACTIVE") {
    return { text: "Activa", className: "bg-emerald-50 text-emerald-800 ring-emerald-100" };
  }
  return { text: "Vencida", className: "bg-amber-50 text-amber-900 ring-amber-100" };
}

function formatExpires(iso: string | undefined) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("es", {
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export function MembershipClientsPanel() {
  const [users, setUsers] = useState<BackendUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", zkUserId: "" });
  const [expiresByUser, setExpiresByUser] = useState<Record<string, string>>({});

  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const sync = () => setHasKey(!!getAdminApiKey());
    sync();
    window.addEventListener("focus", sync);
    window.addEventListener("admin-api-key-changed", sync);
    return () => {
      window.removeEventListener("focus", sync);
      window.removeEventListener("admin-api-key-changed", sync);
    };
  }, []);

  const load = useCallback(async () => {
    if (!getAdminApiKey()) {
      setUsers([]);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const list = await fetchUsers();
      setUsers(list);
      const next: Record<string, string> = {};
      const defaultExp = new Date();
      defaultExp.setMonth(defaultExp.getMonth() + 1);
      const local = defaultExp.toISOString().slice(0, 16);
      for (const u of list) {
        next[u.id] = local;
      }
      setExpiresByUser((prev) => ({ ...next, ...prev }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo cargar la lista");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onActivate(userId: string) {
    const raw = expiresByUser[userId];
    if (!raw) return;
    const iso = new Date(raw).toISOString();
    setBusyId(userId);
    setError(null);
    try {
      await activateMembership(userId, iso);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al activar");
    } finally {
      setBusyId(null);
    }
  }

  async function onExpire(userId: string) {
    setBusyId(userId);
    setError(null);
    try {
      await expireMembership(userId);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al vencer");
    } finally {
      setBusyId(null);
    }
  }

  async function onCreateUser(e: React.FormEvent) {
    e.preventDefault();
    const zk = parseInt(form.zkUserId, 10);
    if (!form.name.trim() || Number.isNaN(zk) || zk < 1) {
      setError("Nombre y ID ZK (número ≥ 1) son obligatorios.");
      return;
    }
    setBusyId("__create__");
    setError(null);
    try {
      await createUser({ name: form.name.trim(), zkUserId: zk });
      setForm({ name: "", zkUserId: "" });
      setShowForm(false);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al crear socio");
    } finally {
      setBusyId(null);
    }
  }

  async function onSync() {
    setSyncBusy(true);
    setError(null);
    try {
      const r = await syncAttendanceManual();
      if (!r.ok) {
        setError(r.error ?? "Sincronización no completada");
        return;
      }
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error en sincronización");
    } finally {
      setSyncBusy(false);
    }
  }

  if (!hasKey) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm text-amber-950">
        <p className="font-medium">Configura la clave de API del backend</p>
        <p className="mt-2 text-amber-900/90">
          Para activar o vencer membresías y sincronizar con ZKTeco, guarda el mismo valor que{" "}
          <code className="rounded bg-white/80 px-1">ADMIN_API_KEY</code> en el backend.
        </p>
        <Link
          href="/configuracion"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Ir a configuración
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          Actualizar lista
        </button>
        <button
          type="button"
          onClick={() => void onSync()}
          disabled={syncBusy}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 disabled:opacity-60"
        >
          {syncBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
          Sincronizar accesos (ZKTeco)
        </button>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          <UserPlus className="h-4 w-4" />
          Nuevo socio (API)
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={onCreateUser}
          className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm"
        >
          <h3 className="font-semibold text-zinc-900">Alta en backend + terminal</h3>
          <p className="mt-1 text-xs text-zinc-500">
            El <strong>ID ZK</strong> debe coincidir con el uid del usuario en el equipo ZKTeco.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-zinc-800">
              Nombre
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-white px-3 py-2 text-sm"
                placeholder="María López"
              />
            </label>
            <label className="block text-sm font-medium text-zinc-800">
              ID en ZKTeco (uid)
              <input
                required
                type="number"
                min={1}
                value={form.zkUserId}
                onChange={(e) => setForm((f) => ({ ...f, zkUserId: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[var(--card-border)] bg-white px-3 py-2 text-sm"
                placeholder="3"
              />
            </label>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={busyId === "__create__"}
              className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busyId === "__create__" ? "Guardando…" : "Crear socio"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-[var(--card-border)] px-4 py-2 text-sm text-zinc-700"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-medium">Socio</th>
                <th className="px-4 py-3 font-medium">ID ZK</th>
                <th className="px-4 py-3 font-medium">Membresía</th>
                <th className="px-4 py-3 font-medium">Vence</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--card-border)]">
              {loading && users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-[var(--accent)]" />
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                    No hay socios en el backend. Crea uno con el formulario.
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const badge = membershipLabel(u);
                  const m = u.memberships[0];
                  return (
                    <tr key={u.id} className="hover:bg-zinc-50/80">
                      <td className="px-4 py-3 font-medium text-zinc-900">{u.name}</td>
                      <td className="px-4 py-3 tabular-nums text-zinc-600">{u.zkUserId}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${badge.className}`}
                        >
                          {badge.text}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-zinc-600">{formatExpires(m?.expiresAt)}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                          <input
                            type="datetime-local"
                            value={expiresByUser[u.id] ?? ""}
                            onChange={(e) =>
                              setExpiresByUser((prev) => ({ ...prev, [u.id]: e.target.value }))
                            }
                            className="max-w-[200px] rounded-lg border border-[var(--card-border)] bg-white px-2 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() => void onActivate(u.id)}
                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            {busyId === u.id ? "…" : "Activar / renovar"}
                          </button>
                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() => void onExpire(u.id)}
                            className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-50"
                          >
                            Vencer
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-zinc-500">
        <strong>Activar / renovar</strong> llama a <code className="rounded bg-zinc-100 px-1">POST /memberships/activate</code> y
        el backend intenta habilitar al usuario en ZKTeco. <strong>Vencer</strong> usa{" "}
        <code className="rounded bg-zinc-100 px-1">POST /memberships/expire</code>.
      </p>
    </div>
  );
}

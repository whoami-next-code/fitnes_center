import { ClipboardList } from "lucide-react";
import { accessLog } from "@/lib/demo-data";

export default function CheckingPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-zinc-900">
          <ClipboardList className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-lg font-semibold">Checking / accesos</h2>
        </div>
        <p className="mt-1 text-sm text-zinc-600">
          Registro de entradas (demo), similar al módulo de control de acceso de un centro fitness.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Accesos hoy", value: "186" },
          { label: "En sala ahora (estim.)", value: "42" },
          { label: "Incidencias", value: "0" },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4 shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{c.label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-zinc-900">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Hora</th>
              <th className="px-4 py-3 font-medium">Socio</th>
              <th className="px-4 py-3 font-medium">Método</th>
              <th className="px-4 py-3 font-medium">Zona</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            {accessLog.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50/80">
                <td className="px-4 py-3 font-mono tabular-nums text-zinc-700">{r.time}</td>
                <td className="px-4 py-3 font-medium text-zinc-900">{r.member}</td>
                <td className="px-4 py-3 text-zinc-600">{r.method}</td>
                <td className="px-4 py-3 text-zinc-600">{r.zone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

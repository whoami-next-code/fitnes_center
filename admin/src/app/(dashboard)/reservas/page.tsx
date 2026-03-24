import { ptBookings } from "@/lib/demo-data";

const statusClass: Record<string, string> = {
  confirmada: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pendiente: "bg-amber-50 text-amber-800 ring-amber-200",
};

export default function ReservasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">Reservas personal training</h2>
          <p className="mt-1 text-sm text-zinc-600">Sesiones 1:1 con entrenador (demo).</p>
        </div>
        <button
          type="button"
          className="rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          + Nueva reserva PT
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Socio</th>
              <th className="px-4 py-3 font-medium">Entrenador</th>
              <th className="px-4 py-3 font-medium">Fecha</th>
              <th className="px-4 py-3 font-medium">Hora</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            {ptBookings.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50/80">
                <td className="px-4 py-3 font-mono text-xs text-zinc-500">{r.id}</td>
                <td className="px-4 py-3 font-medium text-zinc-900">{r.member}</td>
                <td className="px-4 py-3 text-zinc-600">{r.trainer}</td>
                <td className="px-4 py-3 text-zinc-600">{r.date}</td>
                <td className="px-4 py-3 tabular-nums text-zinc-700">{r.slot}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${statusClass[r.status]}`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

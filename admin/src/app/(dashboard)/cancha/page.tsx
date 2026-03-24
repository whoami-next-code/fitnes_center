import { Goal, Info } from "lucide-react";
import { CanchaReservasCalendario } from "@/components/cancha/CanchaReservasCalendario";
import { canchaCalendarEvents, canchaReservations } from "@/lib/demo-data";

const statusClass: Record<string, string> = {
  confirmada: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pendiente: "bg-amber-50 text-amber-800 ring-amber-200",
};

export default function CanchaPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-zinc-900">
          <Goal className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-lg font-semibold">Reserva canchita de fútbol</h2>
        </div>
        <p className="mt-1 text-sm text-zinc-600">
          Calendario semanal tipo gestión de gimnasio: turnos, cupos y franjas horarias (demo).
        </p>
      </div>

      <CanchaReservasCalendario events={canchaCalendarEvents} />

      <div className="rounded-2xl border border-amber-100 bg-amber-50/80 p-4 shadow-sm">
        <div className="flex gap-3">
          <Info className="h-5 w-5 shrink-0 text-amber-700" />
          <div className="text-sm text-amber-950">
            <p className="font-medium">Condiciones (ejemplo)</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-amber-900/90">
              <li>Duración habitual: 1 h por turno; máx. 22 jugadores en cancha completa.</li>
              <li>Iluminación hasta las 22:00; balón opcional según plan.</li>
              <li>Cancelación gratuita con 24 h de anticipación.</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-base font-semibold text-zinc-900">Reservas administrativas (tabla)</h3>
        <p className="mt-1 text-sm text-zinc-600">
          Mismo listado que antes; puedes enlazarlo a la API o al calendario.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Grupo / responsable</th>
              <th className="px-4 py-3 font-medium">Contacto</th>
              <th className="px-4 py-3 font-medium">Fecha</th>
              <th className="px-4 py-3 font-medium">Horario</th>
              <th className="px-4 py-3 font-medium">Cancha</th>
              <th className="px-4 py-3 font-medium">Jug.</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            {canchaReservations.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50/80">
                <td className="px-4 py-3 font-mono text-xs text-zinc-500">{r.id}</td>
                <td className="px-4 py-3 font-medium text-zinc-900">{r.titular}</td>
                <td className="px-4 py-3 text-zinc-600">{r.contacto}</td>
                <td className="px-4 py-3 text-zinc-700">{r.fecha}</td>
                <td className="px-4 py-3 tabular-nums text-zinc-700">
                  {r.horaInicio} – {r.horaFin}
                </td>
                <td className="px-4 py-3 text-zinc-600">{r.cancha}</td>
                <td className="px-4 py-3 tabular-nums text-zinc-600">{r.jugadores}</td>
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

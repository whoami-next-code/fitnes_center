import { CalendarDays } from "lucide-react";
import { classSchedule } from "@/lib/demo-data";

export default function ClasesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-zinc-900">
          <CalendarDays className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-lg font-semibold">Clases y horarios</h2>
        </div>
        <p className="mt-1 text-sm text-zinc-600">
          Agenda semanal (demo). Sincroniza con tu sistema de reservas de clases.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium">Clase</th>
              <th className="px-4 py-3 font-medium">Días</th>
              <th className="px-4 py-3 font-medium">Hora</th>
              <th className="px-4 py-3 font-medium">Coach</th>
              <th className="px-4 py-3 font-medium">Sala</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            {classSchedule.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50/80">
                <td className="px-4 py-3 font-medium text-zinc-900">{r.name}</td>
                <td className="px-4 py-3 text-zinc-600">{r.day}</td>
                <td className="px-4 py-3 tabular-nums text-zinc-700">{r.hour}</td>
                <td className="px-4 py-3 text-zinc-600">{r.coach}</td>
                <td className="px-4 py-3 text-zinc-600">{r.room}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

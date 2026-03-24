import { members } from "@/lib/demo-data";
import { MembershipClientsPanel } from "@/components/memberships/MembershipClientsPanel";

export default function ClientesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Socios</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Gestión conectada al backend: alta, membresía activa/vencida y sync con torniquete ZKTeco.
        </p>
      </div>

      <MembershipClientsPanel />

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Lista demo (referencia UI)
        </h3>
        <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--card-border)] bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Correo</th>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Check-ins (mes)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--card-border)]">
              {members.map((g) => (
                <tr key={g.id} className="hover:bg-zinc-50/80">
                  <td className="px-4 py-3 font-medium text-zinc-900">{g.name}</td>
                  <td className="px-4 py-3 text-zinc-600">{g.email}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800 ring-1 ring-red-100">
                      {g.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-zinc-600">{g.checkins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

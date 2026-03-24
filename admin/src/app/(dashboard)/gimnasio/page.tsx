import { Dumbbell } from "lucide-react";
import { gymPlans } from "@/lib/demo-data";
import { MembershipClientsPanel } from "@/components/memberships/MembershipClientsPanel";

export default function GimnasioPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Membresías y planes</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Gestión real de socios y membresías (backend + ZKTeco). Los planes de abajo son referencia
          demo.
        </p>
      </div>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Socios y estado de membresía
        </h3>
        <MembershipClientsPanel />
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Planes (vista demo)
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {gymPlans.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Dumbbell className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wide">Plan</span>
              </div>
              <h3 className="mt-3 font-semibold text-zinc-900">{p.name}</h3>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-zinc-900">{p.members}</p>
              <p className="text-xs text-zinc-500">socios activos</p>
              <p className="mt-3 text-sm font-medium text-emerald-700">{p.trend} este mes</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <h3 className="font-semibold text-zinc-900">Horario del centro</h3>
        <ul className="mt-3 space-y-2 text-sm text-zinc-600">
          <li>Lun–Vie: 06:00 – 23:00</li>
          <li>Sáb–Dom: 08:00 – 22:00</li>
          <li>Festivos: consultar cartelera</li>
        </ul>
      </div>
    </div>
  );
}

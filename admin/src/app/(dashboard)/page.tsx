import { BookingLineChart } from "@/components/dashboard/BookingLineChart";
import { ClassesToday } from "@/components/dashboard/ClassesToday";
import { KpiRow } from "@/components/dashboard/KpiRow";
import { RevenueBarChart } from "@/components/dashboard/RevenueBarChart";
import { StaffCarousel } from "@/components/dashboard/StaffCarousel";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Resumen del gimnasio</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Vista inspirada en el flujo de <strong className="font-medium text-zinc-800">checking</strong> (control de accesos) y gestión de socios. Datos simulados
          en{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-red-700">
            src/lib/demo-data.ts
          </code>
          .
        </p>
      </div>

      <KpiRow />

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="min-w-0 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm xl:col-span-2">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-zinc-900">Accesos al centro</h3>
              <p className="text-xs text-zinc-500">Por día de la semana (demo)</p>
            </div>
            <select
              className="rounded-lg border border-[var(--card-border)] bg-zinc-50 px-3 py-1.5 text-xs text-zinc-800 focus:border-[var(--accent)] focus:outline-none"
              defaultValue="all"
              aria-label="Filtro de zona"
            >
              <option value="all">Todas las zonas</option>
              <option value="main">Entrada principal</option>
              <option value="gym">Sala pesas</option>
            </select>
          </div>
          <BookingLineChart />
        </section>

        <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-zinc-900">Clases de hoy</h3>
            <span className="text-[10px] uppercase tracking-wide text-zinc-400">
              Agenda
            </span>
          </div>
          <ClassesToday />
        </section>
      </div>

      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-zinc-900">Entrenadores</h3>
            <p className="text-xs text-zinc-500">Equipo disponible para PT y clases</p>
          </div>
          <button
            type="button"
            className="text-xs font-medium text-[var(--accent)] hover:underline"
          >
            Ver más
          </button>
        </div>
        <StaffCarousel />
      </section>

      <section className="min-w-0 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-zinc-900">Ingresos vs. gastos</h3>
            <p className="text-xs text-zinc-500">
              Serie demo (miles S/). Conecta tu contabilidad o API.
            </p>
          </div>
          <select
            className="rounded-lg border border-[var(--card-border)] bg-zinc-50 px-3 py-1.5 text-xs text-zinc-800 focus:border-[var(--accent)] focus:outline-none"
            defaultValue="weekly"
            aria-label="Periodo"
          >
            <option value="weekly">Semanal</option>
            <option value="monthly">Mensual</option>
          </select>
        </div>
        <RevenueBarChart />
      </section>
    </div>
  );
}

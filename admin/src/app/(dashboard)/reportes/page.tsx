import { RevenueBarChart } from "@/components/dashboard/RevenueBarChart";

export default function ReportesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Ingresos y reportes</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Vista financiera demo del gimnasio. Exporta a CSV cuando conectes tu backend.
        </p>
      </div>

      <div className="min-w-0 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap gap-2">
          {["Semana", "Mes", "Trimestre", "Año"].map((p) => (
            <button
              key={p}
              type="button"
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                p === "Semana"
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--card-border)] text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <RevenueBarChart />
      </div>
    </div>
  );
}

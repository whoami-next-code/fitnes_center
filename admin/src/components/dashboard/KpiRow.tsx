import { Clock, Dumbbell, ScanLine, Users } from "lucide-react";
import { kpiMetrics } from "@/lib/demo-data";

const icons = {
  users: Users,
  scan: ScanLine,
  dumbbell: Dumbbell,
  clock: Clock,
} as const;

const toneClass = {
  primary: "bg-red-50 text-red-600 ring-red-200",
  muted: "bg-zinc-100 text-zinc-700 ring-zinc-200",
  gold: "bg-amber-50 text-amber-800 ring-amber-200",
  soft: "bg-rose-50 text-rose-700 ring-rose-200",
};

export function KpiRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiMetrics.map((m) => {
        const Icon = icons[m.icon];
        return (
          <div
            key={m.id}
            className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-zinc-500">{m.label}</p>
                <p className="mt-2 text-2xl font-semibold tabular-nums text-zinc-900">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] text-zinc-500">{m.sub}</p>
              </div>
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${toneClass[m.tone]}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

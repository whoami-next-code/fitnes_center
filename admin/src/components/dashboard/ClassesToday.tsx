import { ChevronDown, Star } from "lucide-react";
import { upcomingClasses } from "@/lib/demo-data";

export function ClassesToday() {
  return (
    <div className="space-y-3">
      {upcomingClasses.map((item) => (
        <div
          key={item.id}
          className="flex gap-3 rounded-xl border border-[var(--card-border)] bg-zinc-50/80 p-3 transition hover:border-red-200"
        >
          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-red-50 text-center">
            <span className="text-[10px] font-medium uppercase text-red-600">Hoy</span>
            <span className="text-sm font-semibold tabular-nums text-zinc-900">{item.time}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-zinc-900">{item.name}</p>
            <p className="text-xs text-zinc-500">{item.coach}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
              <span>Cupos {item.spots}</span>
              <span className="flex items-center gap-0.5 text-amber-600">
                <Star className="h-3 w-3 fill-current" />
                {item.rating}
              </span>
            </div>
          </div>
        </div>
      ))}
      <div className="flex justify-center pt-1 text-zinc-400">
        <ChevronDown className="h-4 w-4" />
      </div>
    </div>
  );
}

import Image from "next/image";
import { Star } from "lucide-react";
import { staffFeatured } from "@/lib/demo-data";

export default function PersonalPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Entrenadores</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Staff de pista y personal training (demo).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {staffFeatured.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 text-center shadow-sm"
          >
            <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-red-100">
              <Image
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(s.seed)}`}
                alt=""
                width={80}
                height={80}
                unoptimized
              />
            </div>
            <p className="mt-4 font-semibold text-zinc-900">{s.name}</p>
            <p className="text-xs text-zinc-500">{s.role}</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-amber-600">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm">{s.rating}</span>
              <span className="text-xs text-zinc-400">({s.reviews})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { staffFeatured } from "@/lib/demo-data";

export function StaffCarousel() {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scroller.current;
    if (!el) return;
    const delta = dir === "left" ? -280 : 280;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--card-border)] bg-white p-2 text-zinc-500 shadow-sm hover:bg-zinc-50 hover:text-zinc-900"
        aria-label="Anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--card-border)] bg-white p-2 text-zinc-500 shadow-sm hover:bg-zinc-50 hover:text-zinc-900"
        aria-label="Siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div
        ref={scroller}
        className="scrollbar-thin mx-10 flex gap-4 overflow-x-auto pb-2 pt-1"
      >
        {staffFeatured.map((s) => (
          <div
            key={s.id}
            className="min-w-[220px] shrink-0 rounded-2xl border border-[var(--card-border)] bg-zinc-50/80 p-4"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-red-200">
                <Image
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(s.seed)}`}
                  alt=""
                  width={64}
                  height={64}
                  unoptimized
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-zinc-900">{s.name}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{s.role}</p>
              <div className="mt-2 flex items-center gap-1 text-amber-600">
                <Star className="h-3.5 w-3.5 fill-current" />
                <span className="text-sm font-medium tabular-nums">{s.rating}</span>
                <span className="text-[11px] text-zinc-400">({s.reviews})</span>
              </div>
              <button
                type="button"
                className="mt-3 text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Reservar sesión
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

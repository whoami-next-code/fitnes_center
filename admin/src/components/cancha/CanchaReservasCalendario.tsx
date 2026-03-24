"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  CANCHA_END_HOUR,
  CANCHA_START_HOUR,
  formatRange,
  formatWeekRange,
  slotCount,
  startOfWeekSunday,
  timeToSlot,
  toISODate,
} from "@/lib/cancha-calendar";
import type { CanchaCalendarEvent } from "@/lib/demo-data";

const DOW = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] as const;
const SLOT_H = 26;
const FILTERS = [
  { id: "futbol", label: "CANCHA DE FÚTBOL" },
  { id: "grupales", label: "CLASES GRUPALES" },
  { id: "musculacion", label: "MUSCULACIÓN" },
  { id: "basket", label: "CANCHA BASKET" },
] as const;

type ViewTab = "semanal" | "dia" | "lista";

function weekContainsDate(weekStart: Date, isoDate: string): boolean {
  const start = toISODate(weekStart);
  const end = toISODate(addDays(weekStart, 6));
  return isoDate >= start && isoDate <= end;
}

function eventColumn(weekStart: Date, isoDate: string): number {
  const d = new Date(isoDate + "T12:00:00");
  const ws = startOfWeekSunday(weekStart);
  ws.setHours(0, 0, 0, 0);
  const diff = Math.round((d.getTime() - ws.getTime()) / 86400000);
  return Math.max(0, Math.min(6, diff));
}

export function CanchaReservasCalendario({
  events,
}: {
  events: CanchaCalendarEvent[];
}) {
  /** Semana que contiene el 24/03/2026 (domingo = 22/03) */
  const [weekStart, setWeekStart] = useState(() =>
    startOfWeekSunday(new Date(2026, 2, 24)),
  );
  const [view, setView] = useState<ViewTab>("semanal");
  const [dayIndex, setDayIndex] = useState(1);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("futbol");

  const slots = slotCount();
  const totalH = slots * SLOT_H;

  const weekEvents = useMemo(
    () => events.filter((e) => weekContainsDate(weekStart, e.date)),
    [events, weekStart],
  );

  const dayEvents = useMemo(() => {
    const d = addDays(weekStart, dayIndex);
    const iso = toISODate(d);
    return weekEvents.filter((e) => e.date === iso);
  }, [weekEvents, weekStart, dayIndex]);

  function shiftWeek(dir: -1 | 1) {
    setWeekStart((w) => addDays(w, dir * 7));
  }

  const timeLabels = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i < slots; i++) {
      const totalMin = CANCHA_START_HOUR * 60 + i * 30;
      const h = Math.floor(totalMin / 60);
      const m = totalMin % 60;
      const ampm = h >= 12 ? "pm" : "am";
      const h12 = h % 12 === 0 ? 12 : h % 12;
      out.push(`${h12}:${m === 0 ? "00" : "30"} ${ampm}`);
    }
    return out;
  }, [slots]);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      {/* Barra superior estilo gestión (rojo) */}
      <div className="flex flex-wrap items-center gap-3 bg-[#b91c1c] px-3 py-2.5 text-white sm:px-4">
        <span className="rounded-md bg-black/20 px-2.5 py-1 text-xs font-semibold tracking-wide">
          Operaciones
        </span>
        <span className="text-sm font-medium opacity-95">
          Reservas · Canchita de fútbol
        </span>
        <span className="ml-auto hidden text-xs opacity-80 sm:inline">
          Vista similar a calendario semanal de gestión
        </span>
      </div>

      {/* Pestañas de vista */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50/90 px-3 py-2 sm:px-4">
        {(
          [
            ["semanal", "1. Calendario semanal"],
            ["dia", "2. Calendario día"],
            ["lista", "3. Lista de reservas"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
              view === id
                ? "bg-[#b91c1c] text-white shadow-sm"
                : "bg-white text-zinc-600 ring-1 ring-zinc-200 hover:bg-zinc-100"
            }`}
          >
            {label}
          </button>
        ))}
        <span className="hidden text-xs text-emerald-700 sm:ml-4 sm:inline">
          Vista en calendario
        </span>
      </div>

      {/* Filtros tipo píldora */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-100 px-3 py-3 sm:px-4">
        <span className="text-xs font-medium text-zinc-500">Filtrar:</span>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide transition sm:text-xs ${
              filter === f.id
                ? "bg-zinc-900 text-white shadow-sm"
                : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-700 hover:bg-zinc-50"
          >
            Ver cancha
          </button>
          <button
            type="button"
            className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-700 hover:bg-zinc-50"
          >
            Ver contacto
          </button>
          <button
            type="button"
            className="rounded-lg bg-[#2563eb] px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Nueva reserva
          </button>
        </div>
      </div>

      {/* Navegación de fechas */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => shiftWeek(-1)}
            className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-50"
            aria-label="Semana anterior"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => shiftWeek(1)}
            className="rounded-lg border border-zinc-200 p-1.5 text-zinc-600 hover:bg-zinc-50"
            aria-label="Semana siguiente"
          >
            ›
          </button>
          <span className="text-sm font-semibold text-zinc-900">
            {formatWeekRange(weekStart)}
          </span>
        </div>
        <button type="button" className="text-xs font-medium text-blue-600 hover:underline">
          Ir a la Web de reservas
        </button>
      </div>

      {filter !== "futbol" && (
        <p className="border-b border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-900 sm:px-4">
          Filtro demo: solo <strong>CANCHA DE FÚTBOL</strong> muestra datos. Cambia a fútbol para ver el
          calendario.
        </p>
      )}

      {view === "lista" && (
        <ListaReservas events={filter === "futbol" ? weekEvents : []} />
      )}

      {view === "dia" && filter === "futbol" && (
        <div className="border-t border-zinc-100 p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {DOW.map((d, i) => (
              <button
                key={d}
                type="button"
                onClick={() => setDayIndex(i)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  dayIndex === i
                    ? "bg-[#b91c1c] text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <DayColumn
            label={`${DOW[dayIndex]} ${toISODate(addDays(weekStart, dayIndex)).slice(8)}`}
            events={dayEvents}
            slots={slots}
            totalH={totalH}
            slotH={SLOT_H}
          />
        </div>
      )}

      {view === "semanal" && filter === "futbol" && (
        <div className="overflow-x-auto border-t border-zinc-100">
          <div className="min-w-[720px]">
            <div className="flex border-b border-zinc-200">
              <div className="w-[52px] shrink-0 border-r border-zinc-200 bg-zinc-50" />
              {Array.from({ length: 7 }, (_, i) => {
                const d = addDays(weekStart, i);
                const isHighlight = i === 2;
                return (
                  <div
                    key={i}
                    className={`min-w-[96px] flex-1 border-r border-zinc-200 px-1 py-2 text-center text-xs font-semibold last:border-r-0 sm:text-sm ${
                      isHighlight ? "bg-zinc-900 text-white" : "bg-zinc-50 text-zinc-800"
                    }`}
                  >
                    <div>{DOW[i]}</div>
                    <div className="font-normal opacity-90">
                      {d.getDate().toString().padStart(2, "0")}/
                      {(d.getMonth() + 1).toString().padStart(2, "0")}/{d.getFullYear()}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex">
              <div className="w-[52px] shrink-0 border-r border-zinc-200 bg-white">
                {timeLabels.map((t, i) => (
                  <div
                    key={t}
                    className="flex items-start justify-end border-b border-zinc-100 pr-1 text-[10px] leading-none text-zinc-500"
                    style={{ height: SLOT_H }}
                  >
                    {i % 2 === 0 ? t : ""}
                  </div>
                ))}
              </div>
              <div className="flex min-w-0 flex-1">
                {Array.from({ length: 7 }, (_, col) => (
                  <WeekDayColumn
                    key={col}
                    weekStart={weekStart}
                    col={col}
                    events={weekEvents}
                    slots={slots}
                    totalH={totalH}
                    slotH={SLOT_H}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WeekDayColumn({
  weekStart,
  col,
  events,
  slots,
  totalH,
  slotH,
}: {
  weekStart: Date;
  col: number;
  events: CanchaCalendarEvent[];
  slots: number;
  totalH: number;
  slotH: number;
}) {
  const iso = toISODate(addDays(weekStart, col));
  const dayEv = events.filter((e) => e.date === iso);

  return (
    <div
      className="relative min-w-0 flex-1 border-r border-zinc-200 last:border-r-0"
      style={{ height: totalH }}
    >
      {Array.from({ length: slots }, (_, i) => (
        <div
          key={i}
          className="border-b border-zinc-100"
          style={{ height: slotH }}
        />
      ))}
      {dayEv.map((e) => (
        <EventBlock key={e.id} e={e} slotH={slotH} slots={slots} />
      ))}
    </div>
  );
}

function DayColumn({
  label,
  events,
  slots,
  totalH,
  slotH,
}: {
  label: string;
  events: CanchaCalendarEvent[];
  slots: number;
  totalH: number;
  slotH: number;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-zinc-800">{label}</p>
      <div className="relative overflow-hidden rounded-lg border border-zinc-200" style={{ height: totalH }}>
        {Array.from({ length: slots }, (_, i) => (
          <div key={i} className="border-b border-zinc-100" style={{ height: slotH }} />
        ))}
        {events.map((e) => (
          <EventBlock key={e.id} e={e} slotH={slotH} slots={slots} />
        ))}
      </div>
    </div>
  );
}

function EventBlock({
  e,
  slotH,
  slots,
}: {
  e: CanchaCalendarEvent;
  slotH: number;
  slots: number;
}) {
  const start = timeToSlot(e.startHour, e.startMinute);
  const span = Math.max(1, Math.round(e.durationMinutes / 30));
  const top = start * slotH;
  const height = Math.min(span * slotH - 2, slots * slotH - top);
  return (
    <div
      className="absolute left-0.5 right-0.5 z-[1] overflow-hidden rounded border border-zinc-300 bg-zinc-100/95 p-1 text-[10px] leading-tight shadow-sm sm:left-1 sm:right-1 sm:text-[11px]"
      style={{ top, height: Math.max(height, 36) }}
    >
      <div className="flex items-start justify-between gap-1">
        <span className="truncate font-bold text-zinc-900">{e.title}</span>
        <span className="shrink-0 rounded-full border border-zinc-200 bg-white px-1 text-[9px] font-medium tabular-nums text-zinc-700">
          {e.used}/{e.capacity}
        </span>
      </div>
      <div className="truncate text-zinc-600">{e.contactName}</div>
      <div className="text-zinc-500">
        {formatRange(e.startHour, e.startMinute, e.durationMinutes)}
      </div>
      <div className="truncate text-[9px] text-zinc-400">{e.field}</div>
    </div>
  );
}

function ListaReservas({ events }: { events: CanchaCalendarEvent[] }) {
  if (events.length === 0) {
    return (
      <p className="px-4 py-8 text-center text-sm text-zinc-500">
        No hay reservas en esta semana para el filtro seleccionado.
      </p>
    );
  }
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="overflow-x-auto p-3 sm:p-4">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
          <tr>
            <th className="px-3 py-2">Fecha</th>
            <th className="px-3 py-2">Horario</th>
            <th className="px-3 py-2">Actividad</th>
            <th className="px-3 py-2">Contacto</th>
            <th className="px-3 py-2">Cancha</th>
            <th className="px-3 py-2">Cupos</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {sorted.map((e) => (
            <tr key={e.id} className="hover:bg-zinc-50/80">
              <td className="px-3 py-2 tabular-nums text-zinc-800">{e.date}</td>
              <td className="px-3 py-2 text-zinc-700">
                {formatRange(e.startHour, e.startMinute, e.durationMinutes)}
              </td>
              <td className="px-3 py-2 font-medium text-zinc-900">{e.title}</td>
              <td className="px-3 py-2 text-zinc-600">{e.contactName}</td>
              <td className="px-3 py-2 text-zinc-600">{e.field}</td>
              <td className="px-3 py-2 tabular-nums text-zinc-600">
                {e.used}/{e.capacity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

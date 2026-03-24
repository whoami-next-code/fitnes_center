/** Utilidades para posicionar eventos en la rejilla (slots de 30 min desde START_HOUR). */

export const CANCHA_START_HOUR = 5;
export const CANCHA_END_HOUR = 22;
/** Cantidad de filas de tiempo (5:00 … 21:30) */
export function slotCount(): number {
  return (CANCHA_END_HOUR - CANCHA_START_HOUR) * 2;
}

export function timeToSlot(hour: number, minute: number): number {
  const h = hour + minute / 60;
  const base = CANCHA_START_HOUR;
  return Math.round((h - base) * 2);
}

export function slotToLabel(slotIndex: number): string {
  const totalMin = CANCHA_START_HOUR * 60 + slotIndex * 30;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export function formatRange(
  startHour: number,
  startMinute: number,
  durationMinutes: number,
): string {
  const start = new Date(2000, 0, 1, startHour, startMinute);
  const end = new Date(start.getTime() + durationMinutes * 60_000);
  const f = (d: Date) => {
    let h = d.getHours();
    const m = d.getMinutes();
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${m.toString().padStart(2, "0")} ${ampm}`;
  };
  return `${f(start)} - ${f(end)}`;
}

/** Inicio de semana (domingo) en hora local */
export function startOfWeekSunday(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  const day = x.getDay();
  x.setDate(x.getDate() - day);
  return x;
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function toISODate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function formatWeekRange(weekStart: Date): string {
  const end = addDays(weekStart, 6);
  const mo = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${weekStart.getDate()} - ${end.getDate()} ${mo[end.getMonth()]} ${end.getFullYear()}`;
}

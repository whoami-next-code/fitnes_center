/** Datos demo gimnasio — sustituir por API (p. ej. integración tipo checking / socios) */

export const kpiMetrics = [
  {
    id: "members",
    label: "Socios activos",
    value: "412",
    sub: "+18 nuevos este mes",
    icon: "users" as const,
    tone: "primary" as const,
  },
  {
    id: "checkins",
    label: "Check-ins hoy",
    value: "186",
    sub: "vs. ayer +12%",
    icon: "scan" as const,
    tone: "muted" as const,
  },
  {
    id: "classes",
    label: "Clases impartidas (semana)",
    value: "94",
    sub: "ocupación media 82%",
    icon: "dumbbell" as const,
    tone: "gold" as const,
  },
  {
    id: "time",
    label: "Tiempo medio visita",
    value: "1h 12m",
    sub: "últimos 7 días",
    icon: "clock" as const,
    tone: "soft" as const,
  },
];

/** Tendencia de accesos al centro (similar a módulo checking) */
export const checkinTrend = [
  { day: "Dom", accesos: 52 },
  { day: "Lun", accesos: 118 },
  { day: "Mar", accesos: 105 },
  { day: "Mié", accesos: 132 },
  { day: "Jue", accesos: 124 },
  { day: "Vie", accesos: 156 },
  { day: "Sáb", accesos: 142 },
];

export const revenueBars = Array.from({ length: 20 }, (_, i) => ({
  i: i + 1,
  ingresos: Math.round(40 + Math.sin(i / 2.2) * 35 + (i % 4) * 8),
  gastos: Math.round(25 + Math.cos(i / 2.5) * 28 + (i % 3) * 6),
}));

export const staffFeatured = [
  {
    id: "1",
    name: "María González",
    role: "Entrenadora funcional",
    rating: 4.9,
    reviews: 128,
    seed: "maria",
  },
  {
    id: "2",
    name: "Carlos Ruiz",
    role: "Entrenador personal",
    rating: 4.7,
    reviews: 94,
    seed: "carlos",
  },
  {
    id: "3",
    name: "Ana Martín",
    role: "Spinning & cardio",
    rating: 4.8,
    reviews: 201,
    seed: "ana",
  },
  {
    id: "4",
    name: "Luis Herrera",
    role: "Musculación",
    rating: 4.6,
    reviews: 76,
    seed: "luis",
  },
];

export const upcomingClasses = [
  {
    id: "c1",
    name: "Spinning",
    coach: "Ana Martín",
    time: "18:00",
    spots: "8/20",
    rating: 4.8,
  },
  {
    id: "c2",
    name: "CrossTraining",
    coach: "Carlos Ruiz",
    time: "19:00",
    spots: "12/16",
    rating: 4.7,
  },
  {
    id: "c3",
    name: "Yoga",
    coach: "María González",
    time: "20:00",
    spots: "15/18",
    rating: 4.9,
  },
  {
    id: "c4",
    name: "HIIT",
    coach: "Luis Herrera",
    time: "20:30",
    spots: "10/14",
    rating: 4.6,
  },
];

export const gymPlans = [
  { id: "g1", name: "Membresía mensual", members: 234, trend: "+12%" },
  { id: "g2", name: "Clases grupales (bono)", members: 89, trend: "+5%" },
  { id: "g3", name: "PT premium (8 sesiones)", members: 41, trend: "+18%" },
];

export const accessLog = [
  { id: "1", member: "Elena Vidal", time: "07:12", method: "Huella", zone: "Entrada principal" },
  { id: "2", member: "J. Morrison", time: "07:18", method: "Tarjeta", zone: "Entrada principal" },
  { id: "3", member: "Grupo morning", time: "07:22", method: "Manual", zone: "Recepción" },
  { id: "4", member: "L. Kim", time: "07:35", method: "App", zone: "Entrada principal" },
  { id: "5", member: "M. Costa", time: "08:01", method: "Huella", zone: "Entrada principal" },
];

export const classSchedule = [
  { id: "s1", name: "Spinning", day: "Lun–Vie", hour: "18:00", coach: "Ana Martín", room: "Sala 1" },
  { id: "s2", name: "CrossTraining", day: "Mar–Jue", hour: "19:00", coach: "Carlos Ruiz", room: "Box" },
  { id: "s3", name: "Yoga", day: "Lun–Mié–Vie", hour: "20:00", coach: "María González", room: "Estudio" },
  { id: "s4", name: "Musculación guiada", day: "Sáb", hour: "10:00", coach: "Luis Herrera", room: "Sala pesas" },
];

export const ptBookings = [
  { id: "P-901", member: "Elena Vidal", trainer: "Carlos Ruiz", date: "2025-03-24", slot: "10:00", status: "confirmada" as const },
  { id: "P-902", member: "J. Morrison", trainer: "María González", date: "2025-03-24", slot: "11:30", status: "confirmada" as const },
  { id: "P-903", member: "L. Kim", trainer: "Carlos Ruiz", date: "2025-03-25", slot: "09:00", status: "pendiente" as const },
  { id: "P-904", member: "M. Costa", trainer: "Luis Herrera", date: "2025-03-26", slot: "17:00", status: "confirmada" as const },
];

export const members = [
  { id: "1", name: "Elena Vidal", email: "e.vidal@email.com", plan: "Gold anual", checkins: 42 },
  { id: "2", name: "Grupo Morning Fit", email: "contacto@morning.com", plan: "Corporate", checkins: 28 },
  { id: "3", name: "J. Morrison", email: "jm@email.com", plan: "Mensual", checkins: 15 },
];

/** Reservas de la canchita de fútbol (sintética / reducida) */
export const canchaReservations = [
  {
    id: "CF-2401",
    titular: "Equipo Los Andes",
    contacto: "J. Pérez · 999-000-111",
    fecha: "2025-03-26",
    horaInicio: "19:00",
    horaFin: "20:00",
    cancha: "Canchita 1 (sintética)",
    jugadores: 12,
    status: "confirmada" as const,
  },
  {
    id: "CF-2402",
    titular: "Torneo interno staff",
    contacto: "Recepción",
    fecha: "2025-03-27",
    horaInicio: "21:00",
    horaFin: "22:00",
    cancha: "Canchita 1 (sintética)",
    jugadores: 10,
    status: "confirmada" as const,
  },
  {
    id: "CF-2403",
    titular: "Cumpleaños — Familia Ríos",
    contacto: "M. Ríos · 988-222-333",
    fecha: "2025-03-28",
    horaInicio: "17:00",
    horaFin: "18:00",
    cancha: "Canchita 2 (pasto)",
    jugadores: 16,
    status: "pendiente" as const,
  },
  {
    id: "CF-2404",
    titular: "Liga barrial (fecha 4)",
    contacto: "Org. liga",
    fecha: "2025-03-29",
    horaInicio: "15:00",
    horaFin: "17:00",
    cancha: "Canchita 1 (sintética)",
    jugadores: 22,
    status: "confirmada" as const,
  },
];

/** Franjas sugeridas para nuevas reservas (demo) */
export const canchaFranjas = ["07:00–08:00", "08:00–09:00", "18:00–19:00", "19:00–20:00", "20:00–21:00", "21:00–22:00"];

/** Eventos para el calendario semanal (canchita fútbol) — fechas ISO y franjas */
export type CanchaCalendarEvent = {
  id: string;
  date: string;
  startHour: number;
  startMinute: number;
  durationMinutes: number;
  title: string;
  contactName: string;
  used: number;
  capacity: number;
  field: string;
};

/** Semana demo tipo referencia (dom 23 – sáb 29 mar 2026) */
export const canchaCalendarEvents: CanchaCalendarEvent[] = [
  {
    id: "e1",
    date: "2026-03-24",
    startHour: 7,
    startMinute: 30,
    durationMinutes: 60,
    title: "FÚTBOL 7",
    contactName: "Daniel Condor",
    used: 0,
    capacity: 14,
    field: "Canchita 1",
  },
  {
    id: "e2",
    date: "2026-03-24",
    startHour: 18,
    startMinute: 0,
    durationMinutes: 60,
    title: "Entrenamiento",
    contactName: "Liz Puente Díaz",
    used: 8,
    capacity: 16,
    field: "Canchita 1",
  },
  {
    id: "e3",
    date: "2026-03-25",
    startHour: 8,
    startMinute: 0,
    durationMinutes: 90,
    title: "Liga interna",
    contactName: "Equipo Los Andes",
    used: 14,
    capacity: 22,
    field: "Canchita 1",
  },
  {
    id: "e4",
    date: "2026-03-25",
    startHour: 19,
    startMinute: 30,
    durationMinutes: 60,
    title: "Partido amistoso",
    contactName: "Grupo Morning",
    used: 10,
    capacity: 14,
    field: "Canchita 2",
  },
  {
    id: "e5",
    date: "2026-03-26",
    startHour: 6,
    startMinute: 0,
    durationMinutes: 60,
    title: "Escuela menores",
    contactName: "Academia FC",
    used: 12,
    capacity: 20,
    field: "Canchita 1",
  },
  {
    id: "e6",
    date: "2026-03-27",
    startHour: 21,
    startMinute: 0,
    durationMinutes: 60,
    title: "Turno nocturno",
    contactName: "Recepción / Staff",
    used: 6,
    capacity: 12,
    field: "Canchita 1",
  },
  {
    id: "e7",
    date: "2026-03-28",
    startHour: 15,
    startMinute: 0,
    durationMinutes: 120,
    title: "Torneo barrial",
    contactName: "Org. liga",
    used: 18,
    capacity: 22,
    field: "Canchita 1",
  },
  {
    id: "e8",
    date: "2026-03-28",
    startHour: 10,
    startMinute: 0,
    durationMinutes: 60,
    title: "Cumple / evento",
    contactName: "Familia Ríos",
    used: 0,
    capacity: 16,
    field: "Canchita 2",
  },
];

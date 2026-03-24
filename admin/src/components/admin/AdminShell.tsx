"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CalendarCheck,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Dumbbell,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Sparkles,
  Users,
  Bell,
  MessageSquare,
  Bookmark,
  UserPlus,
  Goal,
} from "lucide-react";
import { useState } from "react";

const mainNav = [
  { href: "/", label: "Resumen", icon: LayoutDashboard },
  { href: "/checking", label: "Checking / accesos", icon: ClipboardList },
  { href: "/gimnasio", label: "Membresías y planes", icon: Dumbbell },
  { href: "/clases", label: "Clases y horarios", icon: CalendarDays },
  { href: "/cancha", label: "Canchita de fútbol", icon: Goal },
  { href: "/personal", label: "Entrenadores", icon: Sparkles },
];

const opsNav = [
  { href: "/reservas", label: "Reservas PT", icon: CalendarCheck },
  { href: "/clientes", label: "Socios", icon: Users },
  { href: "/reportes", label: "Ingresos y reportes", icon: BarChart3 },
];

const bottomNav = [
  { href: "/configuracion", label: "Configuración", icon: Settings },
];

function NavLink({
  href,
  label,
  Icon,
  active,
}: {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
        active
          ? "border-l-2 border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]"
          : "border-l-2 border-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
      }`}
    >
      <Icon className="h-4 w-4 shrink-0 opacity-90" />
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [opsOpen, setOpsOpen] = useState(true);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="flex min-h-full flex-1 bg-[var(--background)] text-zinc-900">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-[var(--card-border)] bg-[var(--sidebar)] shadow-sm transition-transform lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center gap-2 border-b border-[var(--card-border)] px-4 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[var(--accent)] ring-1 ring-red-100">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight text-zinc-900">
              Fitness Center
            </p>
            <p className="text-[11px] text-zinc-500">Gestión (demo)</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-4">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Panel
          </p>
          <nav className="flex flex-col gap-0.5">
            {mainNav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                Icon={item.icon}
                active={isActive(item.href)}
              />
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpsOpen(!opsOpen)}
            className="mt-6 mb-2 flex w-full items-center justify-between px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-zinc-600"
          >
            Operaciones
            {opsOpen ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
          </button>
          {opsOpen && (
            <nav className="flex flex-col gap-0.5">
              {opsNav.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  Icon={item.icon}
                  active={isActive(item.href)}
                />
              ))}
            </nav>
          )}

          <p className="mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Sistema
          </p>
          <nav className="flex flex-col gap-0.5">
            {bottomNav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                Icon={item.icon}
                active={isActive(item.href)}
              />
            ))}
          </nav>
        </div>

        <div className="space-y-2 border-t border-[var(--card-border)] p-3">
          <Link
            href="/clientes"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-red-900/15 transition hover:bg-[var(--accent-hover)]"
          >
            <UserPlus className="h-4 w-4" />
            Nuevo socio
          </Link>
          <Link
            href="/login"
            className="block w-full rounded-lg py-2 text-center text-xs text-zinc-500 hover:text-zinc-800"
          >
            Cerrar sesión (demo)
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-h-full min-w-0 flex-1 flex-col lg:pl-0">
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-4 border-b border-[var(--card-border)] bg-[var(--header)] px-4 py-3 shadow-sm sm:px-6">
          <button
            type="button"
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-base font-semibold text-zinc-900">Dashboard</h1>

          <div className="relative mx-auto hidden min-w-[200px] max-w-xl flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              placeholder="Buscar socios, reservas, clases…"
              className="w-full rounded-xl border border-[var(--card-border)] bg-zinc-50 py-2 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {[
              { Icon: Settings, dot: false },
              { Icon: Bell, dot: true },
              { Icon: MessageSquare, dot: true },
              { Icon: Bookmark, dot: true },
            ].map(({ Icon, dot }, i) => (
              <button
                key={i}
                type="button"
                className="relative rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                aria-label="Acción"
              >
                <Icon className="h-5 w-5" />
                {dot && (
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 ring-2 ring-white" />
                )}
              </button>
            ))}
            <div className="ml-2 flex cursor-pointer items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-zinc-100">
              <div className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-red-500 to-red-700 ring-2 ring-white shadow-sm" />
              <div className="hidden text-left sm:block">
                <p className="text-sm font-medium text-zinc-900">Admin Demo</p>
                <p className="text-[11px] text-zinc-500">Super Admin</p>
              </div>
              <ChevronDown className="hidden h-4 w-4 text-zinc-400 sm:block" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

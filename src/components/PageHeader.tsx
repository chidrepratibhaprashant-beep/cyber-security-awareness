import type { ReactNode } from "react";

interface PageHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  accent?: "cyan" | "purple" | "rose" | "blue";
  rightSlot?: ReactNode;
}

const ACCENT_MAP = {
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  purple: "border-purple-400/30 bg-purple-500/10 text-purple-300",
  rose: "border-rose-400/30 bg-rose-500/10 text-rose-300",
  blue: "border-sky-400/30 bg-sky-500/10 text-sky-300"
};

export function PageHeader({ badge, title, subtitle, accent = "cyan", rightSlot }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl cyber-card p-6 sm:p-8 mb-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-purple-600/10 blur-3xl" />
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-mono uppercase tracking-wider ${ACCENT_MAP[accent]}`}
          >
            {badge}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{subtitle}</p>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </section>
  );
}

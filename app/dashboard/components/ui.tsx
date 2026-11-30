"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Clock, Loader2, type LucideIcon } from "lucide-react";
import type { Tone } from "../lib";

export const PINK = "#c4237f";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-[#ece8f2] bg-white shadow-[0_1px_2px_rgba(15,27,61,0.04),0_8px_24px_-12px_rgba(15,27,61,0.12)] dark:border-white/10 dark:bg-[#121633] ${className}`}
    >
      {children}
    </div>
  );
}

export function PanelHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0f1b3d] dark:text-white">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const TONES: Record<Tone, { cls: string; Icon: LucideIcon }> = {
  good: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30", Icon: CheckCircle2 },
  warning: { cls: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30", Icon: Loader2 },
  critical: { cls: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/30", Icon: AlertCircle },
  neutral: { cls: "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10", Icon: Clock },
};

/** Status pill: always icon + label, never colour alone. */
export function StatusBadge({ tone, label }: { tone: Tone; label: string }) {
  const { cls, Icon } = TONES[tone];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${cls}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  accent: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${accent}14`, color: accent }}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      </div>
      <p className="mt-4 text-[28px] font-extrabold leading-none tracking-tight text-[#0f1b3d] dark:text-white">{value}</p>
      {hint && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </Card>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  text,
  cta,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  cta?: { label: string; href: string };
}) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c4237f]/10 text-[#c4237f]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-[#0f1b3d] dark:text-white">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{text}</p>
      {cta && (
        <Link
          href={cta.href}
          className="mt-5 inline-flex h-10 items-center rounded-full bg-[#c4237f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a51d6a]"
        >
          {cta.label}
        </Link>
      )}
    </Card>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/70 dark:bg-white/10 ${className}`} />;
}

export const inputCls =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0f1b3d] outline-none transition focus:border-[#c4237f] focus:ring-4 focus:ring-[#c4237f]/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:disabled:bg-white/5";

export const primaryBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#c4237f] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#a51d6a] disabled:cursor-not-allowed disabled:opacity-50";

export const ghostBtn =
  "inline-flex h-10 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-[#0f1b3d] transition-colors hover:border-[#c4237f] hover:text-[#c4237f] dark:border-white/15 dark:bg-transparent dark:text-white";

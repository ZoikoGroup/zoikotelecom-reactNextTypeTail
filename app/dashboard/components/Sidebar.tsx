"use client";

import { CreditCard, LayoutDashboard, LifeBuoy, LogOut, Package, Radio, UserRound, type LucideIcon } from "lucide-react";
import type { Profile } from "../lib";

export type TabId = "overview" | "orders" | "services" | "billing" | "profile" | "support";

export const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "My orders", icon: Package },
  { id: "services", label: "My services", icon: Radio },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "profile", label: "Profile & security", icon: UserRound },
  { id: "support", label: "Help & support", icon: LifeBuoy },
];

export default function Sidebar({
  tab,
  onChange,
  profile,
  counts,
  onLogout,
}: {
  tab: TabId;
  onChange: (t: TabId) => void;
  profile: Profile | null;
  counts: Partial<Record<TabId, number>>;
  onLogout: () => void;
}) {
  const fullName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || profile?.username || "My account";
  const initials = (`${profile?.first_name?.[0] ?? ""}${profile?.last_name?.[0] ?? ""}` || profile?.username?.[0] || "Z").toUpperCase();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-6 rounded-3xl border border-[#ece8f2] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(15,27,61,0.12)] dark:border-white/10 dark:bg-[#121633]">
          <div className="flex items-center gap-3 rounded-2xl bg-[#f7f4fb] p-3 dark:bg-white/5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c4237f] to-[#6d28d9] font-extrabold text-white">
              {initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-[#0f1b3d] dark:text-white">{fullName}</span>
              <span className="block truncate text-xs text-slate-500">{profile?.email}</span>
            </span>
          </div>
          <nav aria-label="Dashboard" className="mt-4 space-y-1">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  onClick={() => onChange(id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#c4237f] text-white shadow-md shadow-[#c4237f]/25"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0f1b3d] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  <span className="flex-1 text-left">{label}</span>
                  {counts[id] ? (
                    <span className={`rounded-full px-2 py-0.5 text-[11px] ${active ? "bg-white/20" : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}>
                      {counts[id]}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
          <button
            onClick={onLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl border-t border-slate-100 px-3 pt-4 text-sm font-semibold text-slate-500 transition hover:text-rose-600 dark:border-white/10"
          >
            <LogOut className="h-[18px] w-[18px]" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile / tablet tab strip */}
      <nav aria-label="Dashboard" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:hidden">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={tab === id ? "page" : undefined}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              tab === id
                ? "bg-[#c4237f] text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}

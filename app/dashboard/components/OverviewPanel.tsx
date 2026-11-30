"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Gauge,
  HelpCircle,
  Package,
  PoundSterling,
  Radio,
  ShoppingBag,
  Smartphone,
  Wallet,
  Wifi,
  Wrench,
} from "lucide-react";
import {
  activeServices,
  contractEnd,
  fmtDate,
  money,
  orderName,
  orderStatus,
  toNumber,
  type OrderRow,
  type Profile,
} from "../lib";
import { Card, StatCard, StatusBadge } from "./ui";
import type { TabId } from "./Sidebar";

const QUICK_LINKS = [
  { label: "Shop broadband", href: "/broadband", icon: Wifi, color: "#2563eb" },
  { label: "Mobile plans", href: "/ee-mobile-plans", icon: Smartphone, color: "#c4237f" },
  { label: "Speed test", href: "/check-your-speed", icon: Gauge, color: "#0d9488" },
  { label: "Report a problem", href: "/report-a-problem", icon: Wrench, color: "#ea580c" },
  { label: "Billing help", href: "/support-billing-payments", icon: PoundSterling, color: "#7c3aed" },
  { label: "Help centre", href: "/help-center-faqs", icon: HelpCircle, color: "#0f1b3d" },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default function OverviewPanel({
  profile,
  orders,
  onNavigate,
  onViewOrder,
}: {
  profile: Profile | null;
  orders: OrderRow[];
  onNavigate: (tab: TabId) => void;
  onViewOrder: (o: OrderRow) => void;
}) {
  const services = activeServices(orders);
  const monthly = services.reduce((s, o) => s + toNumber(o.monthly_amount), 0);
  const spent = orders.filter((o) => orderStatus(o).tone !== "critical").reduce((s, o) => s + toNumber(o.total), 0);
  const recent = orders.slice(0, 4);
  const nextEnd = services
    .map((o) => ({ o, end: contractEnd(o) }))
    .filter((x): x is { o: OrderRow; end: Date } => !!x.end && x.end > new Date())
    .sort((a, b) => a.end.getTime() - b.end.getTime())[0];

  const name = profile?.first_name || profile?.username || "there";
  const completeness = profile
    ? [profile.first_name, profile.last_name, profile.email].filter(Boolean).length
    : 0;

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0a0e4a] px-6 py-8 text-white sm:px-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(196,35,127,0.55),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(59,90,255,0.45),transparent_55%)]"
        />
        <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-2 top-6 h-28 w-28 rounded-full border border-white/10" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-white/70">{greeting()},</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{name} 👋</h1>
            <p className="mt-2 max-w-md text-sm text-white/75">
              {services.length > 0
                ? `You have ${services.length} active service${services.length > 1 ? "s" : ""}. Everything you need is right here.`
                : "Welcome to your Zoiko Telecom account. Manage orders, billing and your details in one place."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("orders")}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#0a0e4a] transition hover:bg-white/90"
            >
              <Package className="h-4 w-4" /> View orders
            </button>
            <Link
              href="/sim-only-plans"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#c4237f] px-5 text-sm font-semibold text-white transition hover:bg-[#a51d6a]"
            >
              <ShoppingBag className="h-4 w-4" /> Shop deals
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Radio} label="Active services" value={String(services.length)} hint="Monthly plans on your account" accent="#c4237f" />
        <StatCard icon={Wallet} label="Monthly cost" value={money(monthly)} hint="Across all active plans" accent="#2563eb" />
        <StatCard icon={Package} label="Total orders" value={String(orders.length)} hint={orders[0] ? `Last order ${fmtDate(orders[0].created_at)}` : "No orders yet"} accent="#0d9488" />
        <StatCard icon={PoundSterling} label="Total spent" value={money(spent)} hint="All completed and open orders" accent="#7c3aed" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Recent orders */}
        <Card className="p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0f1b3d] dark:text-white">Recent orders</h3>
            {orders.length > 0 && (
              <button onClick={() => onNavigate("orders")} className="inline-flex items-center gap-1 text-sm font-semibold text-[#c4237f] hover:underline">
                See all <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
          {recent.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center dark:border-white/10">
              <p className="text-sm text-slate-500">You haven&apos;t placed any orders yet.</p>
              <Link href="/broadband" className="mt-3 inline-block text-sm font-semibold text-[#c4237f] hover:underline">
                Browse our plans →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-white/10">
              {recent.map((o) => {
                const s = orderStatus(o);
                return (
                  <li key={o.id}>
                    <button
                      onClick={() => onViewOrder(o)}
                      className="-mx-2 flex w-[calc(100%+1rem)] items-center gap-4 rounded-xl px-2 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c4237f]/10 text-[#c4237f]">
                        <Package className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[#0f1b3d] dark:text-white">{orderName(o)}</span>
                        <span className="block text-xs text-slate-500">#{o.external_id} · {fmtDate(o.created_at)}</span>
                      </span>
                      <span className="hidden sm:block"><StatusBadge tone={s.tone} label={s.label} /></span>
                      <span className="w-20 text-right text-sm font-bold text-[#0f1b3d] dark:text-white">{money(o.total)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <div className="space-y-6">
          {/* Contract reminder */}
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10">
                <CalendarClock className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Next contract end</h3>
            </div>
            {nextEnd ? (
              <>
                <p className="mt-4 text-2xl font-extrabold text-[#0f1b3d] dark:text-white">{fmtDate(nextEnd.end)}</p>
                <p className="mt-1 text-sm text-slate-500">{orderName(nextEnd.o)}</p>
                <Link href="/switch-and-save" className="mt-3 inline-block text-sm font-semibold text-[#c4237f] hover:underline">
                  See upgrade offers →
                </Link>
              </>
            ) : (
              <p className="mt-3 text-sm text-slate-500">No contracts ending soon.</p>
            )}
          </Card>

          {/* Profile completeness */}
          {completeness < 3 && (
            <Card className="p-5">
              <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Complete your profile</h3>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className="h-full rounded-full bg-[#c4237f]" style={{ width: `${(completeness / 3) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{completeness} of 3 details added</p>
              <button onClick={() => onNavigate("profile")} className="mt-3 text-sm font-semibold text-[#c4237f] hover:underline">
                Update details →
              </button>
            </Card>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="mb-3 text-lg font-bold text-[#0f1b3d] dark:text-white">Quick actions</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {QUICK_LINKS.map(({ label, href, icon: Icon, color }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-[#ece8f2] bg-white p-4 text-center transition hover:-translate-y-0.5 hover:border-[#c4237f]/40 hover:shadow-lg dark:border-white/10 dark:bg-[#121633]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:scale-110" style={{ background: `${color}14`, color }}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-[#0f1b3d] dark:text-white">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

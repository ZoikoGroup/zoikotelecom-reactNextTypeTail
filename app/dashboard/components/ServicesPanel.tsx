"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Radio, Router, Smartphone, Wifi, type LucideIcon } from "lucide-react";
import { activeServices, contractEnd, fmtDate, money, orderName, orderStatus, termMonths, typeLabel, type OrderRow } from "../lib";
import { Card, EmptyState, PanelHeader, StatusBadge } from "./ui";

const TYPE_ICON: Record<string, LucideIcon> = {
  broadband: Wifi,
  ee_mobile: Smartphone,
  landline: Phone,
  business_landline: Phone,
};

const SUPPORT_LINK: Record<string, string> = {
  broadband: "/check-your-speed",
  ee_mobile: "/sim-esim",
};

function ServiceCard({ order, now }: { order: OrderRow; now: number }) {
  const Icon = TYPE_ICON[order.order_type] ?? Router;
  const s = orderStatus(order);
  const end = contractEnd(order);
  const months = termMonths(order.contract_term);
  const start = new Date(order.created_at);
  const progress =
    end && months
      ? Math.min(100, Math.max(0, ((now - start.getTime()) / (end.getTime() - start.getTime())) * 100))
      : null;
  const monthsLeft = end ? Math.max(0, Math.ceil((end.getTime() - now) / (1000 * 60 * 60 * 24 * 30.44))) : null;

  return (
    <Card className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c4237f] to-[#6d28d9] text-white shadow-lg shadow-[#c4237f]/25">
          <Icon className="h-6 w-6" />
        </span>
        <StatusBadge tone={s.tone} label={s.label} />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{typeLabel(order.order_type)}</p>
      <h3 className="mt-1 text-lg font-bold text-[#0f1b3d] dark:text-white">{orderName(order)}</h3>
      <p className="mt-3">
        <span className="text-3xl font-extrabold text-[#0f1b3d] dark:text-white">{money(order.monthly_amount)}</span>
        <span className="text-sm text-slate-500"> /month</span>
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs text-slate-500">Started</dt>
          <dd className="font-semibold text-[#0f1b3d] dark:text-white">{fmtDate(order.created_at)}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">{order.data_allowance ? "Allowance" : "Contract"}</dt>
          <dd className="font-semibold text-[#0f1b3d] dark:text-white">{order.data_allowance || order.contract_term || "Rolling"}</dd>
        </div>
      </dl>

      {progress !== null && end && (
        <div className="mt-5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Contract progress</span>
            <span>{monthsLeft} month{monthsLeft === 1 ? "" : "s"} left · ends {fmtDate(end)}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-[#c4237f] to-[#6d28d9]" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm font-semibold">
        <Link href={SUPPORT_LINK[order.order_type] ?? "/support-troubleshoot-a-service"} className="text-[#c4237f] hover:underline">
          {order.order_type === "broadband" ? "Test my speed" : "Get help"}
        </Link>
        <Link href="/switch-and-save" className="text-slate-600 hover:text-[#c4237f] dark:text-slate-300">
          Upgrade
        </Link>
        <Link href="/report-a-problem" className="text-slate-600 hover:text-[#c4237f] dark:text-slate-300">
          Report a fault
        </Link>
      </div>
    </Card>
  );
}

export default function ServicesPanel({ orders }: { orders: OrderRow[] }) {
  const services = activeServices(orders);
  const [now] = useState(() => Date.now());
  return (
    <>
      <PanelHeader title="My services" subtitle="Your active monthly plans, contracts and quick help." />
      {services.length === 0 ? (
        <EmptyState
          icon={Radio}
          title="No active services"
          text="Monthly plans such as broadband, mobile and landlines appear here once ordered."
          cta={{ label: "Explore plans", href: "/sim-only-plans" }}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((o) => (
            <ServiceCard key={o.id} order={o} now={now} />
          ))}
        </div>
      )}
    </>
  );
}

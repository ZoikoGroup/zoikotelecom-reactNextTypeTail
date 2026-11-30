"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Download, FileText, Receipt, ShieldCheck } from "lucide-react";
import {
  activeServices,
  downloadCsv,
  fmtDate,
  money,
  monthlySpend,
  orderName,
  orderStatus,
  toNumber,
  type OrderRow,
} from "../lib";
import { Card, EmptyState, PanelHeader, StatusBadge, ghostBtn } from "./ui";

/** Single-series bar chart: spend per month. One hue, thin rounded bars, per-bar tooltip. */
function SpendChart({ data }: { data: ReturnType<typeof monthlySpend> }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.total), 1);
  // A "nice" top for the axis so gridlines land on round numbers.
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const top = Math.ceil(max / step) * step;
  const ticks = [0, 0.5, 1].map((f) => top * f);

  return (
    <div className="relative">
      <div className="relative h-56">
        {ticks.map((t) => (
          <div key={t} className="absolute inset-x-0 flex items-center gap-2" style={{ bottom: `${(t / top) * 100}%` }}>
            <span className="w-12 -translate-y-1/2 text-right text-[11px] tabular-nums text-slate-400">£{Math.round(t)}</span>
            <span className="h-px flex-1 -translate-y-1/2 bg-slate-100 dark:bg-white/10" />
          </div>
        ))}
        <div className="absolute inset-y-0 left-14 right-0 flex items-end gap-[2px]">
          {data.map((d, i) => (
            <div
              key={d.key}
              className="relative flex h-full flex-1 cursor-default items-end justify-center"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className="w-full max-w-[28px] rounded-t-[4px] transition-opacity"
                style={{
                  height: `${(d.total / top) * 100}%`,
                  minHeight: d.total > 0 ? 3 : 0,
                  background: "#c4237f",
                  opacity: hover === null || hover === i ? 1 : 0.45,
                }}
              />
              {hover === i && (
                <div className="pointer-events-none absolute z-10 whitespace-nowrap rounded-xl bg-[#0f1b3d] px-3 py-2 text-xs text-white shadow-xl" style={{ bottom: `calc(${(d.total / top) * 100}% + 8px)` }}>
                  <p className="font-semibold">{d.label} {d.year}</p>
                  <p className="text-white/80">{money(d.total)} · {d.orders} order{d.orders === 1 ? "" : "s"}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="ml-14 mt-2 flex gap-[2px]">
        {data.map((d) => (
          <span key={d.key} className="flex-1 text-center text-xs text-slate-500">{d.label}</span>
        ))}
      </div>
    </div>
  );
}

export default function BillingPanel({ orders }: { orders: OrderRow[] }) {
  const monthly = activeServices(orders).reduce((s, o) => s + toNumber(o.monthly_amount), 0);
  const paid = orders.filter((o) => orderStatus(o).tone !== "critical");
  const spend = monthlySpend(orders, 6);
  const sixMonthTotal = spend.reduce((s, m) => s + m.total, 0);

  const exportCsv = () =>
    downloadCsv("zoiko-payments.csv", [
      ["Date", "Order number", "Description", "Status", "Amount (GBP)"],
      ...orders.map((o) => [fmtDate(o.created_at), o.external_id, orderName(o), orderStatus(o).label, toNumber(o.total).toFixed(2)]),
    ]);

  if (orders.length === 0) {
    return (
      <>
        <PanelHeader title="Billing & payments" subtitle="Your spending, payments and receipts." />
        <EmptyState icon={Receipt} title="No payments yet" text="Your payment history and monthly spend will appear here after your first order." />
      </>
    );
  }

  return (
    <>
      <PanelHeader
        title="Billing & payments"
        subtitle="Your spending, payments and receipts."
        action={
          <button onClick={exportCsv} className={ghostBtn}>
            <Download className="h-4 w-4" /> Download statement
          </button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <Card className="p-5 sm:p-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Spending, last 6 months</h3>
              <p className="text-sm text-slate-500">Order payments by month</p>
            </div>
            <p className="text-2xl font-extrabold text-[#0f1b3d] dark:text-white">{money(sixMonthTotal)}</p>
          </div>
          <SpendChart data={spend} />
        </Card>

        <div className="space-y-5">
          <Card className="relative overflow-hidden bg-gradient-to-br from-[#0a0e4a] to-[#3b1366] p-6 text-white dark:from-[#0a0e4a] dark:to-[#3b1366]">
            <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#c4237f]/40 blur-2xl" />
            <p className="relative text-sm text-white/70">Estimated monthly bill</p>
            <p className="relative mt-2 text-4xl font-extrabold">{money(monthly)}</p>
            <p className="relative mt-2 text-xs text-white/60">Based on your active monthly plans</p>
          </Card>
          <Card className="p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0f1b3d] dark:text-white">Secure payments</h3>
                <p className="mt-1 text-xs text-slate-500">Card payments are processed securely by Stripe. We never store your card details.</p>
              </div>
            </div>
            <Link href="/support-billing-payments" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c4237f] hover:underline">
              <CreditCard className="h-4 w-4" /> Billing help
            </Link>
          </Card>
        </div>
      </div>

      <Card className="mt-5 overflow-hidden">
        <div className="flex items-center justify-between p-5 sm:px-6">
          <h3 className="text-base font-bold text-[#0f1b3d] dark:text-white">Payment history</h3>
          <span className="text-xs text-slate-500">{paid.length} payment{paid.length === 1 ? "" : "s"}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500 dark:bg-white/5">
              <tr>
                <th className="px-5 py-3 font-semibold sm:px-6">Date</th>
                <th className="px-3 py-3 font-semibold">Description</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold sm:px-6">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {orders.map((o) => {
                const s = orderStatus(o);
                return (
                  <tr key={o.id} className="hover:bg-slate-50/60 dark:hover:bg-white/5">
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 sm:px-6 dark:text-slate-300">{fmtDate(o.created_at)}</td>
                    <td className="px-3 py-3.5">
                      <span className="flex items-center gap-2 font-medium text-[#0f1b3d] dark:text-white">
                        <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                        {orderName(o)}
                      </span>
                      <span className="ml-6 text-xs text-slate-500">#{o.external_id}</span>
                    </td>
                    <td className="px-3 py-3.5"><StatusBadge tone={s.tone} label={s.label} /></td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-bold text-[#0f1b3d] sm:px-6 dark:text-white">{money(o.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

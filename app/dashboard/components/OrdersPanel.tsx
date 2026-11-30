"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, Copy, Download, FileText, Package, Search } from "lucide-react";
import {
  TYPE_ORDER,
  downloadCsv,
  fmtDate,
  money,
  orderName,
  orderStatus,
  toNumber,
  typeLabel,
  type OrderRow,
} from "../lib";
import { Card, EmptyState, PanelHeader, StatusBadge, ghostBtn, inputCls } from "./ui";

const STEPS = ["Placed", "Processing", "Completed"];

function Timeline({ order }: { order: OrderRow }) {
  const s = orderStatus(order);
  if (s.step < 0) {
    return <p className="text-sm text-rose-600">This order was {s.label.toLowerCase()}. Contact support if you need help.</p>;
  }
  return (
    <ol className="flex items-center">
      {STEPS.map((label, i) => {
        const done = i + 1 <= s.step;
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  done ? "bg-[#c4237f] text-white" : "bg-slate-100 text-slate-400 dark:bg-white/10"
                }`}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`text-xs font-medium ${done ? "text-[#0f1b3d] dark:text-white" : "text-slate-400"}`}>{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <span className={`mx-2 mb-5 h-0.5 flex-1 rounded ${i + 1 < s.step ? "bg-[#c4237f]" : "bg-slate-200 dark:bg-white/10"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function OrderItem({ order, onView }: { order: OrderRow; onView: () => void }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const s = orderStatus(order);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.external_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-slate-50/70 sm:p-5 dark:hover:bg-white/5"
      >
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c4237f]/10 text-[#c4237f] sm:flex">
          <Package className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-[#0f1b3d] dark:text-white">{orderName(order)}</span>
          <span className="mt-0.5 block text-xs text-slate-500">
            {typeLabel(order.order_type)} · #{order.external_id} · {fmtDate(order.created_at)}
          </span>
        </span>
        <span className="hidden md:block"><StatusBadge tone={s.tone} label={s.label} /></span>
        <span className="text-right">
          <span className="block font-bold text-[#0f1b3d] dark:text-white">{money(order.total)}</span>
          {order.is_monthly && order.monthly_amount && (
            <span className="block text-xs text-slate-500">{money(order.monthly_amount)}/mo</span>
          )}
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="space-y-5 border-t border-slate-100 bg-[#fbfafd] p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.02]">
          <div className="md:hidden"><StatusBadge tone={s.tone} label={s.label} /></div>
          <Timeline order={order} />
          <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {[
              ["Order date", fmtDate(order.created_at)],
              ["Contract", order.contract_term || "—"],
              ["Allowance", order.data_allowance || "—"],
              ["Billing", order.is_monthly ? "Monthly" : "One-off"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-slate-500">{k}</dt>
                <dd className="mt-0.5 font-semibold text-[#0f1b3d] dark:text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            <button onClick={onView} className={ghostBtn}>
              <FileText className="h-4 w-4" /> View receipt
            </button>
            <button onClick={copy} className={ghostBtn}>
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy order number"}
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

type Sort = "newest" | "oldest" | "highest" | "lowest";

export default function OrdersPanel({ orders, onViewOrder }: { orders: OrderRow[]; onViewOrder: (o: OrderRow) => void }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<Sort>("newest");

  const types = useMemo(() => {
    const present = new Set(orders.map((o) => o.order_type));
    return [...TYPE_ORDER.filter((t) => present.has(t)), ...[...present].filter((t) => !TYPE_ORDER.includes(t))];
  }, [orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = orders.filter((o) => {
      if (type !== "all" && o.order_type !== type) return false;
      if (status !== "all" && orderStatus(o).tone !== status) return false;
      if (!q) return true;
      return [orderName(o), o.external_id, typeLabel(o.order_type)].some((v) => v.toLowerCase().includes(q));
    });
    const by: Record<Sort, (a: OrderRow, b: OrderRow) => number> = {
      newest: (a, b) => +new Date(b.created_at) - +new Date(a.created_at),
      oldest: (a, b) => +new Date(a.created_at) - +new Date(b.created_at),
      highest: (a, b) => toNumber(b.total) - toNumber(a.total),
      lowest: (a, b) => toNumber(a.total) - toNumber(b.total),
    };
    return [...list].sort(by[sort]);
  }, [orders, query, type, status, sort]);

  const exportCsv = () =>
    downloadCsv("zoiko-orders.csv", [
      ["Order number", "Product", "Type", "Date", "Status", "Total (GBP)", "Monthly (GBP)"],
      ...visible.map((o) => [
        o.external_id,
        orderName(o),
        typeLabel(o.order_type),
        fmtDate(o.created_at),
        orderStatus(o).label,
        toNumber(o.total).toFixed(2),
        o.is_monthly ? toNumber(o.monthly_amount).toFixed(2) : "",
      ]),
    ]);

  if (orders.length === 0) {
    return (
      <>
        <PanelHeader title="My orders" subtitle="Track and manage everything you've ordered." />
        <EmptyState icon={Package} title="No orders yet" text="When you place an order it will show up here, with its status and receipt." cta={{ label: "Browse plans", href: "/broadband" }} />
      </>
    );
  }

  const chip = (key: string, label: string, count: number) => (
    <button
      key={key}
      onClick={() => setType(key)}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition ${
        type === key
          ? "bg-[#0f1b3d] text-white dark:bg-white dark:text-[#0f1b3d]"
          : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-[#c4237f]/50 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10"
      }`}
    >
      {label}
      <span className={`rounded-full px-1.5 text-[10px] ${type === key ? "bg-white/20" : "bg-slate-100 dark:bg-white/10"}`}>{count}</span>
    </button>
  );

  return (
    <>
      <PanelHeader
        title="My orders"
        subtitle={`${orders.length} order${orders.length === 1 ? "" : "s"} on your account`}
        action={
          <button onClick={exportCsv} className={ghostBtn}>
            <Download className="h-4 w-4" /> Export CSV
          </button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search orders</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by product or order number" className={`${inputCls} pl-10`} />
        </label>
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} sm:w-44`}>
          <option value="all">All statuses</option>
          <option value="neutral">Pending</option>
          <option value="warning">In progress</option>
          <option value="good">Completed</option>
          <option value="critical">Cancelled / failed</option>
        </select>
        <select aria-label="Sort orders" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={`${inputCls} sm:w-44`}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="highest">Highest total</option>
          <option value="lowest">Lowest total</option>
        </select>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {chip("all", "All", orders.length)}
        {types.map((t) => chip(t, typeLabel(t), orders.filter((o) => o.order_type === t).length))}
      </div>

      {visible.length === 0 ? (
        <Card className="px-6 py-12 text-center text-sm text-slate-500">
          No orders match your filters.{" "}
          <button
            onClick={() => {
              setQuery("");
              setType("all");
              setStatus("all");
            }}
            className="font-semibold text-[#c4237f] hover:underline"
          >
            Clear filters
          </button>
        </Card>
      ) : (
        <div className="space-y-3">
          {visible.map((o) => (
            <OrderItem key={o.id} order={o} onView={() => onViewOrder(o)} />
          ))}
        </div>
      )}
    </>
  );
}

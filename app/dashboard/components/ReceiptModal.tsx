"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Printer, X } from "lucide-react";
import { fmtDate, money, orderName, orderStatus, typeLabel, type CartLine, type OrderRow } from "../lib";
import { StatusBadge, primaryBtn } from "./ui";

const CONFIG_FIELDS: [string, string][] = [
  ["productType", "Product"],
  ["allowance", "Allowance"],
  ["porting", "Number porting"],
  ["planDuration", "Contract"],
  ["numberType", "Number type"],
  ["hardware", "Hardware"],
];

/** Order receipt. "Print / Save as PDF" prints only this receipt (see .receipt-print in the style tag). */
export default function ReceiptModal({ order, onClose }: { order: OrderRow; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const status = orderStatus(order);
  const cfg: CartLine = order.cart_raw?.[0] ?? {};
  const details: [string, string][] = [
    ["Order type", typeLabel(order.order_type)],
    ...(order.contract_term ? [["Contract term", order.contract_term] as [string, string]] : []),
    ...(order.data_allowance ? [["Allowance", order.data_allowance] as [string, string]] : []),
    ...CONFIG_FIELDS.filter(([k]) => typeof cfg[k] === "string" && cfg[k]).map(
      ([k, label]) => [label, String(cfg[k])] as [string, string],
    ),
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#0a0e4a]/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Receipt for order ${order.external_id}`}
    >
      <style>{`@media print { body * { visibility: hidden !important; } .receipt-print, .receipt-print * { visibility: visible !important; } .receipt-print { position: absolute; inset: 0; box-shadow: none !important; } .no-print { display: none !important; } }`}</style>
      <div
        className="receipt-print max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl dark:bg-[#121633]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <Image src="/image/logo.png" alt="Zoiko Telecom" width={282} height={123} className="h-auto w-[110px]" />
          <button onClick={onClose} aria-label="Close" className="no-print rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Receipt</p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0f1b3d] dark:text-white">{orderName(order)}</h3>
            <p className="mt-1 text-sm text-slate-500">
              Order #{order.external_id} · {fmtDate(order.created_at)}
            </p>
          </div>
          <StatusBadge tone={status.tone} label={status.label} />
        </div>

        <dl className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-100 dark:divide-white/10 dark:border-white/10">
          {details.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="text-right font-medium text-[#0f1b3d] dark:text-white">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 space-y-2 rounded-2xl bg-[#f7f4fb] p-4 dark:bg-white/5">
          {order.is_monthly && order.monthly_amount && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Monthly charge</span>
              <span className="font-semibold text-[#0f1b3d] dark:text-white">{money(order.monthly_amount)}/mo</span>
            </div>
          )}
          <div className="flex justify-between text-base">
            <span className="font-semibold text-[#0f1b3d] dark:text-white">Total paid</span>
            <span className="font-extrabold text-[#0f1b3d] dark:text-white">{money(order.total)}</span>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Questions about this order? Contact our support team and quote order #{order.external_id}.
        </p>

        <div className="no-print mt-6 flex gap-3">
          <button onClick={() => window.print()} className={`${primaryBtn} flex-1`}>
            <Printer className="h-4 w-4" /> Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}

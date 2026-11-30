/* Shared data helpers for the account dashboard. */

export const API = process.env.NEXT_PUBLIC_API_BASE_URL;
export const LOGIN_PATH = "/login";

/* The login stores DRF TokenAuthentication's `data.token` → "Token" scheme.
 * Token auth is header-based, so no cookies are sent (that would need stricter
 * CORS than the API allows). */
const AUTH_SCHEME = "Token";

export const authFetch = (url: string, init: RequestInit = {}) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `${AUTH_SCHEME} ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
};

export interface CartLine {
  productType?: string;
  allowance?: string;
  porting?: string;
  planDuration?: string;
  numberType?: string;
  hardware?: string;
  [key: string]: unknown;
}

export interface OrderRow {
  id: number;
  external_id: string;
  order_type: string;
  product_name: string;
  contract_term?: string;
  data_allowance?: string;
  total: string;
  currency: string;
  local_status: string;
  bt_state?: string;
  created_at: string;
  cart_raw?: CartLine[];
  is_monthly?: boolean;
  monthly_amount?: string | null;
}

export interface Profile {
  first_name: string;
  last_name: string;
  email: string;
  username: string;
}

export const TYPE_LABELS: Record<string, string> = {
  broadband: "Broadband",
  ee_mobile: "EE Mobile",
  landline: "Landline",
  business_landline: "Business Landline",
  accessories: "Accessories",
  phone_equipment: "Phone & Equipment",
};

export const TYPE_ORDER = [
  "broadband",
  "ee_mobile",
  "landline",
  "business_landline",
  "accessories",
  "phone_equipment",
];

export const typeLabel = (t: string) => TYPE_LABELS[t] || t.replace(/_/g, " ");

export const orderName = (o: OrderRow) => o.product_name || typeLabel(o.order_type);

export const toNumber = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

export const money = (v: unknown) => {
  const n = Number(v);
  if (v === null || v === undefined || v === "" || Number.isNaN(n)) return "—";
  return `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const fmtDate = (iso: string | Date) => {
  const d = iso instanceof Date ? iso : new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

export type Tone = "good" | "warning" | "critical" | "neutral";

/** Map the backend/BT status text onto a small, consistent set of states. */
export function orderStatus(o: OrderRow): { label: string; tone: Tone; step: number } {
  const raw = (o.bt_state || o.local_status || "").toLowerCase();
  const pretty = (o.bt_state || o.local_status || "Pending").replace(/_/g, " ");
  const label = pretty.charAt(0).toUpperCase() + pretty.slice(1);
  if (/(fail|cancel|reject|declin|refund|error)/.test(raw)) return { label, tone: "critical", step: -1 };
  if (/(complete|deliver|active|live|fulfil|done|success)/.test(raw)) return { label, tone: "good", step: 3 };
  if (/(paid|confirm|accept|process|progress|submit|ship|dispatch)/.test(raw)) return { label, tone: "warning", step: 2 };
  return { label, tone: "neutral", step: 1 };
}

/** Contract length in months from text like "24 months" / "1 year". */
export function termMonths(term?: string): number | null {
  if (!term) return null;
  const m = term.match(/(\d+)\s*(month|mo\b|m\b)/i);
  if (m) return Number(m[1]);
  const y = term.match(/(\d+)\s*(year|yr)/i);
  if (y) return Number(y[1]) * 12;
  return null;
}

export function contractEnd(o: OrderRow): Date | null {
  const months = termMonths(o.contract_term);
  if (!months) return null;
  const d = new Date(o.created_at);
  if (Number.isNaN(d.getTime())) return null;
  d.setMonth(d.getMonth() + months);
  return d;
}

/** Orders that are an ongoing monthly service (not cancelled). */
export const activeServices = (orders: OrderRow[]) =>
  orders.filter((o) => o.is_monthly && orderStatus(o).tone !== "critical");

/** Spend per calendar month for the last `count` months (oldest first). */
export function monthlySpend(orders: OrderRow[], count = 6) {
  const now = new Date();
  const months = Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (count - 1 - i), 1);
    return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleDateString("en-GB", { month: "short" }), year: d.getFullYear(), total: 0, orders: 0 };
  });
  for (const o of orders) {
    if (orderStatus(o).tone === "critical") continue;
    const d = new Date(o.created_at);
    const slot = months.find((m) => m.key === `${d.getFullYear()}-${d.getMonth()}`);
    if (slot) {
      slot.total += toNumber(o.total);
      slot.orders += 1;
    }
  }
  return months;
}

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

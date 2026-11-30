"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { logout } from "../utils/auth";
import { API, LOGIN_PATH, activeServices, authFetch, type OrderRow, type Profile } from "./lib";
import Sidebar, { TABS, type TabId } from "./components/Sidebar";
import OverviewPanel from "./components/OverviewPanel";
import OrdersPanel from "./components/OrdersPanel";
import ServicesPanel from "./components/ServicesPanel";
import BillingPanel from "./components/BillingPanel";
import ProfilePanel from "./components/ProfilePanel";
import SupportPanel from "./components/SupportPanel";
import ReceiptModal from "./components/ReceiptModal";
import { Skeleton } from "./components/ui";

type Status = "checking" | "ready" | "redirecting" | "error";

/** The orders API returns `{ grouped: { [type]: OrderRow[] }, count }`; flatten it, newest first. */
function flattenOrders(data: { grouped?: Record<string, OrderRow[]>; results?: OrderRow[] }): OrderRow[] {
  const all = data.results ?? Object.values(data.grouped ?? {}).flat();
  const seen = new Set<number>();
  return all
    .filter((o) => (seen.has(o.id) ? false : (seen.add(o.id), true)))
    .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
}

const isTab = (v: string | null): v is TabId => TABS.some((t) => t.id === v);

function LoadingView() {
  return (
    <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
      <Skeleton className="hidden h-[420px] lg:block" />
      <div className="space-y-6">
        <Skeleton className="h-44" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("checking");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  // Deep link (?tab=orders). Safe for hydration: the tab only renders once data has loaded.
  const [tab, setTab] = useState<TabId>(() => {
    if (typeof window === "undefined") return "overview";
    const fromUrl = new URLSearchParams(window.location.search).get("tab");
    return isTab(fromUrl) ? fromUrl : "overview";
  });
  const [receipt, setReceipt] = useState<OrderRow | null>(null);

  const toLogin = useCallback(() => {
    // Expired/invalid login: forget it so "My Account" links to Login again.
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setStatus("redirecting");
    router.replace(`${LOGIN_PATH}?next=${encodeURIComponent("/dashboard")}`);
  }, [router]);

  const load = useCallback(async () => {
    // No state is set before the first await (this runs from an effect);
    // the page already starts in "checking".
    if (!localStorage.getItem("token")) {
      router.replace(`${LOGIN_PATH}?next=${encodeURIComponent("/dashboard")}`);
      return;
    }
    try {
      const [ordersRes, profileRes] = await Promise.all([
        authFetch(`${API}/api/v1/my-orders/`),
        authFetch(`${API}/api/accounts/dashboard/`).catch(() => null),
      ]);
      if (ordersRes.status === 401 || ordersRes.status === 403) return toLogin();
      if (!ordersRes.ok) throw new Error(`orders ${ordersRes.status}`);
      setOrders(flattenOrders(await ordersRes.json()));

      if (profileRes?.ok) {
        const u = await profileRes.json();
        setProfile({ first_name: u.first_name ?? "", last_name: u.last_name ?? "", email: u.email ?? "", username: u.username ?? "" });
      } else {
        // Fall back to the user cached at login.
        try {
          const u = JSON.parse(localStorage.getItem("user") || "null");
          if (u) setProfile({ first_name: u.first_name ?? "", last_name: u.last_name ?? "", email: u.email ?? "", username: u.username ?? "" });
        } catch {
          /* ignore */
        }
      }
      setStatus("ready");
    } catch (e) {
      console.error("Dashboard load failed:", e);
      setStatus("error");
    }
  }, [router, toLogin]);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) load();
    });
    return () => {
      cancelled = true;
    };
  }, [load]);

  const changeTab = (t: TabId) => {
    setTab(t);
    const url = new URL(window.location.href);
    if (t === "overview") url.searchParams.delete("tab");
    else url.searchParams.set("tab", t);
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const counts = { orders: orders.length, services: activeServices(orders).length };

  return (
    <div className="min-h-screen bg-[#f6f4fa] dark:bg-[#080b26]">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {status === "checking" && <LoadingView />}

        {status === "redirecting" && (
          <p className="py-24 text-center text-sm text-slate-500">Redirecting to sign in…</p>
        )}

        {status === "error" && (
          <div className="mx-auto max-w-md py-24 text-center">
            <h1 className="text-xl font-bold text-[#0f1b3d] dark:text-white">We couldn&apos;t load your account</h1>
            <p className="mt-2 text-sm text-slate-500">Please check your connection and try again.</p>
            <button
              onClick={() => {
                setStatus("checking");
                load();
              }}
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#c4237f] px-6 text-sm font-semibold text-white hover:bg-[#a51d6a]"
            >
              <RefreshCw className="h-4 w-4" /> Try again
            </button>
          </div>
        )}

        {status === "ready" && (
          <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
            <Sidebar tab={tab} onChange={changeTab} profile={profile} counts={counts} onLogout={logout} />
            <main className="min-w-0">
              {tab === "overview" && <OverviewPanel profile={profile} orders={orders} onNavigate={changeTab} onViewOrder={setReceipt} />}
              {tab === "orders" && <OrdersPanel orders={orders} onViewOrder={setReceipt} />}
              {tab === "services" && <ServicesPanel orders={orders} />}
              {tab === "billing" && <BillingPanel orders={orders} />}
              {tab === "profile" && <ProfilePanel profile={profile} onProfileSaved={setProfile} onLogout={logout} />}
              {tab === "support" && <SupportPanel />}
            </main>
          </div>
        )}
      </div>

      {receipt && <ReceiptModal order={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}

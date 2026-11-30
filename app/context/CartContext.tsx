"use client";

import { createContext, useContext, useEffect, useState } from "react";

// ─── Shared types (exported so /api/BritishTelecom/* and the checkout page
//     can share the same shape) ──────────────────────────────────────────────

export type FormattedAddress = {
  id: string;                   // Openreach NAD id, e.g. "A15113070302"
  display: string;
  streetNr: string;
  streetName: string;
  city: string;
  postcode: string;
  districtCode: string;
  uprn: string;
  exchangeGroupCode: string;
  qualifier: string;            // "Gold" | "Silver" | …
};

export type ProductCharacteristic = {
  name: string;
  value: string;
};

/** Place reference inside a POQ item — Openreach NAD address pointer. */
export type POQPlace = {
  id: string;                       // "A15113070302"
  role?: string;                    // "install address"
  "@referredType"?: string;         // "btNADLocationReference"
  districtId?: string;
};

/**
 * BT productOfferingQualificationItem — the exact shape returned by
 * /api/BritishTelecom/get-products under each row's wrapper.
 *
 * NOTE: this is the *canonical* BT shape — without the Zoiko-side
 * `zoikoPlan` / `bt_plan_id` fields that the get-products route adds at the
 * same level. Those Zoiko-side fields live separately on the Plan.
 */
export type BTProductOfferingQualificationItem = {
  id: string;                       // "5"
  "@type"?: string;                 // "btProductOfferingQualificationItem"
  product: {
    "@type"?: string;
    productOffering: { id: string; name?: string };
    productCharacteristic?: ProductCharacteristic[];
    place?: POQPlace[];
  };
  eligibilityUnavailabilityReason?: { cause: string }[];
};

export type ZoikoCategory = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  is_active?: boolean;
  sort_order?: number;
};

export type ZoikoVariation = {
  id: number;
  label: string;
  duration_value: number;
  duration_unit: string;            // "month" | "year" | …
  duration_display: string;         // "24 Month(s)"
  price: string;
  sale_price: string | null;
  bt_plan_id: string;
  effective_bt_plan_id: string;
  is_default: boolean;
  is_active: boolean;
  sort_order: number;
};

export type ZoikoPlan = {
  id: number;
  name: string;
  slug: string;
  category?: ZoikoCategory;
  bt_plan_id: string;               // "E0000429"
  bt_plan_name: string;             // "SOGEA 0.5_0.5M"
  description?: string;
  is_active: boolean;
  is_featured?: boolean;
  sort_order?: number;
  variations: ZoikoVariation[];
};

// ─── The cart item ────────────────────────────────────────────────────────────

/**
 * Cart item stored in localStorage and shared with /api/BritishTelecom/process-order.
 *
 * Everything the BT route needs to build searchTimeSlot / bookAppointment /
 * productOrder payloads should be derivable from this object alone — no
 * string sniffing on `name`.
 *
 * Fields kept from the legacy Plan (so existing JSX keeps working):
 *   id, name, price, speed, variation, validity, description, bt_plan_id, address
 *
 * New required fields:
 *   productOfferingQualificationItem  ← full BT POQ row
 *   zoikoPlan                         ← matched Zoiko plan (category + all variations)
 *   zoikoVariation                    ← variation the user actually picked
 */
export type Plan = {
   // — display fields (legacy, still used) —
  id: number;
  name: string;
  price: number;
  speed?: string;           // ✅ optional
  variation?: string;
  validity?: string;
  description?: string;
  bt_plan_id?: string | null;
  address?: FormattedAddress | null;

  // — BT / Zoiko enrichment (optional for non-BT products) —
  productOfferingQualificationItem?: BTProductOfferingQualificationItem;  // ✅ optional
  zoikoPlan?: ZoikoPlan;                                                   // ✅ optional
  zoikoVariation?: ZoikoVariation | null;                                  // ✅ optional

  // — Generic cart fields —
  slug: string;
  image: string;
  category: string;
  quantity: number;
};

// ─── Context ──────────────────────────────────────────────────────────────────

// type CartContextType = {
//   cart: Plan[];
//   addToCart: (plan: Plan) => void;
//   removeFromCart: (id: string) => void;
//   clearCart: () => void;
// };
export type CartItem = {
  id: number;
  name: string;
  slug: string;
  image: string;
  category: string;

  quantity: number;

  selectedVariant?: {
    id: number;
    duration?: string;
    duration_display?: string;
    regular_price?: string;
    sale_price?: string;
  };

  price: number;
};

type CartContextType = {
  cart: Plan[];
  addToCart: (plan: Plan) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  // const [cart, setCart] = useState<Plan[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  // localStorage "cart" is the single source of truth: most pages (product,
  // accessories, EE mobile, landlines…) write to it directly. Every change made
  // here therefore starts from the latest stored cart. Previously this provider
  // wrote back its own copy loaded at page load, which wiped items added
  // elsewhere since then (e.g. a product added before a broadband plan).
  const readStoredCart = (): CartItem[] => {
    try {
      const stored = JSON.parse(localStorage.getItem("cart") ?? "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  };

  const saveCart = (next: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(next));
    setCart(next);
    window.dispatchEvent(new Event("cart-updated"));
  };

  // Keep this copy in sync with changes made elsewhere (other pages, other tabs).
  useEffect(() => {
    const sync = () => setCart(readStoredCart());
    sync();
    window.addEventListener("cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const addToCart = (newItem: CartItem) => {
    const prev = readStoredCart();
    const sameItem = (item: CartItem) =>
      item.id === newItem.id &&
      item.selectedVariant?.id === newItem.selectedVariant?.id;

    const next = prev.some(sameItem)
      ? prev.map((item) =>
          sameItem(item) ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item,
        )
      : [...prev, newItem];
    saveCart(next);
  };

  const removeFromCart = (id: number) => {
    saveCart(readStoredCart().filter((item) => item.id !== id));
  };

  const clearCart = () => {
    saveCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
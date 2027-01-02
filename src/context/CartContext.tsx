"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ProductKey, SkinKey } from "@/lib/assets";
import { KIT_BUNDLES, PRODUCT_MAP, isSkinKey } from "@/data/products";

const STORAGE_KEY = "unskip_kit_bag";

export interface CartItem {
  productKey: ProductKey;
  skin: SkinKey;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  mrpSubtotal: number;
  bundleSavings: number;
  netTotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productKey: ProductKey, skin: SkinKey, qty?: number) => void;
  addKit: (itemsToAdd: Array<{ productKey: ProductKey; skin: SkinKey }>) => void;
  updateQty: (productKey: ProductKey, skin: SkinKey, delta: number) => void;
  removeItem: (productKey: ProductKey, skin: SkinKey) => void;
  clearBag: () => void;
}

const CartContext = createContext<CartContextValue>({
  items: [],
  totalCount: 0,
  mrpSubtotal: 0,
  bundleSavings: 0,
  netTotal: 0,
  isDrawerOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
  addItem: () => {},
  addKit: () => {},
  updateQty: () => {},
  removeItem: () => {},
  clearBag: () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item): item is CartItem =>
                Boolean(item) &&
                typeof item.productKey === "string" &&
                item.productKey in PRODUCT_MAP &&
                typeof item.skin === "string" &&
                isSkinKey(item.skin) &&
                typeof item.qty === "number" &&
                item.qty > 0
            )
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (next: CartItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const addItem = (productKey: ProductKey, skin: SkinKey, qty = 1) => {
    const existing = items.find(
      (i) => i.productKey === productKey && i.skin === skin
    );
    const next = existing
      ? items.map((i) =>
          i.productKey === productKey && i.skin === skin
            ? { ...i, qty: Math.min(9, i.qty + qty) }
            : i
        )
      : [...items, { productKey, skin, qty }];
    persist(next);
    setIsDrawerOpen(true);
  };

  const addKit = (
    itemsToAdd: Array<{ productKey: ProductKey; skin: SkinKey }>
  ) => {
    const next = [...items];
    for (const entry of itemsToAdd) {
      const idx = next.findIndex(
        (i) => i.productKey === entry.productKey && i.skin === entry.skin
      );
      if (idx >= 0) {
        next[idx] = { ...next[idx], qty: Math.min(9, next[idx].qty + 1) };
      } else {
        next.push({ productKey: entry.productKey, skin: entry.skin, qty: 1 });
      }
    }
    persist(next);
    setIsDrawerOpen(true);
  };

  const updateQty = (productKey: ProductKey, skin: SkinKey, delta: number) => {
    const next = items
      .map((i) =>
        i.productKey === productKey && i.skin === skin
          ? { ...i, qty: i.qty + delta }
          : i
      )
      .filter((i) => i.qty > 0);
    persist(next);
  };

  const removeItem = (productKey: ProductKey, skin: SkinKey) => {
    persist(
      items.filter((i) => !(i.productKey === productKey && i.skin === skin))
    );
  };

  const clearBag = () => {
    persist([]);
  };

  const pricing = useMemo(() => {
    let totalCount = 0;
    let mrpSubtotal = 0;
    const distinctKeys = new Set<ProductKey>();

    for (const item of items) {
      totalCount += item.qty;
      const product = PRODUCT_MAP[item.productKey];
      mrpSubtotal += product.mrpInr * item.qty;
      distinctKeys.add(item.productKey);
    }

    const hasFull6 = KIT_BUNDLES["complete-6-system"].includedKeys.every((k) =>
      distinctKeys.has(k)
    );
    const hasStarter3 =
      (distinctKeys.has("facewash") || distinctKeys.has("cleanser")) &&
      distinctKeys.has("moisturizer") &&
      distinctKeys.has("sunscreen");

    const bundleSavings = hasFull6 ? 345 : hasStarter3 ? 148 : 0;
    const netTotal = Math.max(0, mrpSubtotal - bundleSavings);
    return { totalCount, mrpSubtotal, bundleSavings, netTotal };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...pricing,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        addKit,
        updateQty,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

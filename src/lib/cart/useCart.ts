"use client";

import { useMemo, useSyncExternalStore } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types";
import {
  addToCart,
  clearCart,
  getServerSnapshot,
  getSnapshot,
  removeFromCart,
  setQty,
  subscribe,
} from "./store";

export interface DetailedLine {
  product: Product;
  qty: number;
  lineTotal: number;
}

/** Cart with product details, item count and exact subtotal (whole rupees). */
export function useCart() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const detailed = useMemo<DetailedLine[]>(
    () =>
      raw.flatMap((l) => {
        const product = products.find((p) => p.slug === l.slug);
        return product
          ? [{ product, qty: l.qty, lineTotal: product.price * l.qty }]
          : [];
      }),
    [raw],
  );
  const count = detailed.reduce((n, l) => n + l.qty, 0);
  const subtotal = detailed.reduce((n, l) => n + l.lineTotal, 0);
  return {
    lines: detailed,
    count,
    subtotal,
    add: addToCart,
    setQty,
    remove: removeFromCart,
    clear: clearCart,
  };
}

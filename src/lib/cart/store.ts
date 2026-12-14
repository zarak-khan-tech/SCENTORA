"use client";

/**
 * Tiny cart store saved in the browser (localStorage), shared by every
 * component through useSyncExternalStore. No backend needed: this is what
 * makes the cart work on a free, static university-project site.
 */
export interface CartLine {
  slug: string;
  qty: number;
}

const KEY = "scentora-cart-v1";
const EMPTY: CartLine[] = [];
export const MAX_QTY = 10;

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed
      .filter(
        (l): l is CartLine =>
          typeof l?.slug === "string" && Number.isInteger(l?.qty) && l.qty > 0,
      )
      .map((l) => ({ slug: l.slug, qty: Math.min(l.qty, MAX_QTY) }));
  } catch {
    return EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next.length ? next : EMPTY;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* private mode / storage full: cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

export function getSnapshot(): CartLine[] {
  if (!loaded) {
    lines = read();
    loaded = true;
  }
  return lines;
}

export function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

export function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      lines = read();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToCart(slug: string, qty = 1) {
  const current = getSnapshot();
  const existing = current.find((l) => l.slug === slug);
  commit(
    existing
      ? current.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(l.qty + qty, MAX_QTY) } : l,
        )
      : [...current, { slug, qty: Math.min(qty, MAX_QTY) }],
  );
}

export function setQty(slug: string, qty: number) {
  const current = getSnapshot();
  if (qty <= 0) return commit(current.filter((l) => l.slug !== slug));
  commit(current.map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, MAX_QTY) } : l)));
}

export function removeFromCart(slug: string) {
  commit(getSnapshot().filter((l) => l.slug !== slug));
}

export function clearCart() {
  commit(EMPTY);
}

import { useSyncExternalStore } from "react";
import type { Product } from "./groceries";

export interface CartLine {
  product: Product;
  qty: number;
}

type State = { items: Record<string, CartLine> };

let state: State = { items: {} };
const listeners = new Set<() => void>();

function emit() { listeners.forEach((l) => l()); }

export const cart = {
  add(product: Product) {
    const cur = state.items[product.id];
    state = { items: { ...state.items, [product.id]: { product, qty: (cur?.qty ?? 0) + 1 } } };
    emit();
  },
  remove(id: string) {
    const cur = state.items[id];
    if (!cur) return;
    const next = { ...state.items };
    if (cur.qty <= 1) delete next[id];
    else next[id] = { ...cur, qty: cur.qty - 1 };
    state = { items: next };
    emit();
  },
  clear(id: string) {
    const next = { ...state.items };
    delete next[id];
    state = { items: next };
    emit();
  },
  reset() { state = { items: {} }; emit(); },
  subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn); },
  get() { return state; },
};

export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, cart.get);
}

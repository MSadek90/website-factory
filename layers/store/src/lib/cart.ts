"use client";
import { useSyncExternalStore } from "react";
import type { Product } from "./product-types";

export type CartLine = { slug: string; options: Record<string, string>; quantity: number };
export const MAX_QUANTITY = 99;

const KEY = "cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: CartLine[] = EMPTY;

function isLine(value: unknown): value is CartLine {
  const line = value as CartLine | null;
  return !!line && typeof line.slug === "string" && !!line.options && typeof line.options === "object" && Number.isInteger(line.quantity) && line.quantity > 0;
}

function read(): CartLine[] {
  const raw = localStorage.getItem(KEY);
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    cached = Array.isArray(value) ? value.filter(isLine) : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export const lineKey = (line: Pick<CartLine, "slug" | "options">) =>
  JSON.stringify([line.slug, ...Object.entries(line.options).sort(([a], [b]) => (a < b ? -1 : 1))]);

export function addToCart(line: CartLine) {
  const lines = read();
  const existing = lines.find((l) => lineKey(l) === lineKey(line));
  if (existing) setQuantity(lineKey(line), existing.quantity + line.quantity);
  else write([...lines, line]);
}

export function setQuantity(key: string, quantity: number) {
  write(
    read().flatMap((l) => (lineKey(l) !== key ? [l] : quantity > 0 ? [{ ...l, quantity: Math.min(quantity, MAX_QUANTITY) }] : [])),
  );
}

export const clearCart = () => write([]);

/** null until the browser has loaded, because the server cannot see the cart. */
export function useCart(): CartLine[] | null {
  return useSyncExternalStore<CartLine[] | null>(subscribe, read, () => null);
}

export type CartItem = CartLine & { key: string; product: Product };

/** Joins the cart with today's products, dropping anything that no longer exists. */
export function joinCart(lines: CartLine[], products: Product[]): CartItem[] {
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  return lines.flatMap((line) => {
    const product = bySlug.get(line.slug);
    const valid = product && product.options.every((o) => o.values.includes(line.options[o.name]));
    return valid ? [{ ...line, key: lineKey(line), product }] : [];
  });
}

import type { ProductId } from "../data";
import type { AdviceItem, Bought } from "./types";

type Purchase = { advice: { items: AdviceItem[] }; bought: Partial<Record<ProductId, Bought>> };

/** Matched only when every advised item was bought in full. */
export function isMatched(r: Purchase): boolean {
  return r.advice.items.every((i) => r.bought[i.product] === "full");
}

/** Advised items the clerk has not marked yet. */
export function missingPurchases(
  items: AdviceItem[],
  bought: Partial<Record<ProductId, Bought>>,
): ProductId[] {
  return items.filter((i) => !bought[i.product]).map((i) => i.product);
}

/** A reason is required when lime was advised but not fully bought. */
export function needsReason(bought: Partial<Record<ProductId, Bought>>): boolean {
  return bought.lime === "part" || bought.lime === "none";
}

/** Quintals of lime bought. "Some" counts as half the advised amount (prototype rule, SAMPLE). */
export function limeBoughtQt(r: Purchase): number {
  const it = r.advice.items.find((i) => i.product === "lime");
  if (!it) return 0;
  const b = r.bought.lime;
  return b === "full" ? it.qty : b === "part" ? it.qty / 2 : 0;
}

export function limeAdvisedQt(r: Purchase): number {
  return r.advice.items.find((i) => i.product === "lime")?.qty ?? 0;
}

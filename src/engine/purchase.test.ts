import { describe, expect, it } from "vitest";
import { isMatched, limeBoughtQt, missingPurchases, needsReason } from "./purchase";
import type { ProductId } from "../data";
import type { AdviceItem, Bought } from "./types";

const items: AdviceItem[] = [
  { product: "lime", qty: 10, perHa: 20, inStock: true },
  { product: "nps", qty: 2, rateKgHa: 100, inStock: true },
  { product: "urea", qty: 2, rateKgHa: 100, inStock: true },
];
const rec = (bought: Partial<Record<ProductId, Bought>>) => ({ advice: { items }, bought });

describe("purchase matching", () => {
  it("is matched when every advised item is bought in full", () => {
    expect(isMatched(rec({ lime: "full", nps: "full", urea: "full" }))).toBe(true);
  });

  it("is not matched when one item is only partly bought", () => {
    expect(isMatched(rec({ lime: "part", nps: "full", urea: "full" }))).toBe(false);
  });

  it("is not matched when one item is not bought", () => {
    expect(isMatched(rec({ lime: "full", nps: "full", urea: "none" }))).toBe(false);
  });

  it("is not matched when an item is not recorded", () => {
    expect(isMatched(rec({ lime: "full", nps: "full" }))).toBe(false);
  });

  it("lists items still to be marked", () => {
    expect(missingPurchases(items, { lime: "full" })).toEqual(["nps", "urea"]);
  });

  it("needs a reason only when lime was not fully bought", () => {
    expect(needsReason({ lime: "full" })).toBe(false);
    expect(needsReason({ lime: "part" })).toBe(true);
    expect(needsReason({ lime: "none" })).toBe(true);
    expect(needsReason({ nps: "none" })).toBe(false);
  });

  it("counts partly bought lime as half the advised amount", () => {
    expect(limeBoughtQt(rec({ lime: "full" }))).toBe(10);
    expect(limeBoughtQt(rec({ lime: "part" }))).toBe(5);
    expect(limeBoughtQt(rec({ lime: "none" }))).toBe(0);
    expect(limeBoughtQt({ advice: { items: items.slice(1) }, bought: {} })).toBe(0);
  });
});

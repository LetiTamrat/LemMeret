// Rows and file name for the printed advice card (A4, also saved as PDF).
import type { ProductId } from "../data";
import { limeCostBirr, type SoilRecord } from "../engine";

export interface PrintRow {
  product: ProductId;
  qty: number;
  /** Quintals per hectare for lime, kg per hectare for fertiliser. */
  rate: number;
  rateUnit: "qt" | "kg";
  /** Estimated cost in birr, or null when there is no price (fertiliser prices are not set yet). */
  cost: number | null;
  inStock: boolean;
}

export function printRows(r: SoilRecord, limePriceBirr: number | null): PrintRow[] {
  return r.advice.items.map((it) =>
    it.product === "lime"
      ? {
          product: it.product,
          qty: it.qty,
          rate: Math.round(it.perHa * 10) / 10,
          rateUnit: "qt",
          cost: limeCostBirr(it.qty, limePriceBirr),
          inStock: it.inStock,
        }
      : {
          product: it.product,
          qty: it.qty,
          rate: it.rateKgHa,
          rateUnit: "kg",
          cost: null,
          inStock: it.inStock,
        },
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** The default file name when the clerk chooses "Save as PDF". */
export function pdfTitle(r: SoilRecord): string {
  const d = new Date(r.createdAt);
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const farmer = r.farmer
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `LemMeret advice ${farmer} ${date}`;
}

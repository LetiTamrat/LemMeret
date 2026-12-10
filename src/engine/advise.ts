import { cropById, type FertiliserId } from "../data";
import { bagsForPlot } from "./fertiliser";
import { needsLab } from "./lab";
import { limeForPlot } from "./lime";
import { toHectares } from "./plot";
import type { Advice, AdviceItem, EngineSettings, TestInput } from "./types";

const FERTILISERS: FertiliserId[] = ["nps", "urea"];

/** Full advice for one test. testNumber counts from 1 and drives the lab sampling rule. */
export function advise(t: TestInput, s: EngineSettings, testNumber: number): Advice {
  const crop = cropById(t.crop);
  if (!crop) throw new Error(`Unknown crop: ${t.crop}`);
  const ha = toHectares(t.size, t.unit, s.timadToHa);
  const lime = limeForPlot(t.ph, ha, s);
  const items: AdviceItem[] = [];
  if (lime.qty > 0) {
    items.push({ product: "lime", qty: lime.qty, perHa: lime.perHa, inStock: s.stock.lime });
  }
  for (const f of FERTILISERS) {
    const rate = crop.rates[f] ?? 0;
    const qty = bagsForPlot(rate, ha, s.bagKg);
    if (qty > 0) items.push({ product: f, qty, rateKgHa: rate, inStock: s.stock[f] });
  }
  return {
    ha,
    status: lime.status,
    calcPh: lime.calcPh,
    referral: lime.referral,
    items,
    lab: needsLab(testNumber, t.ph, s),
  };
}

/** Rough lime cost for the farmer, or null when there is no price. */
export function limeCostBirr(qty: number, priceBirr: number | null): number | null {
  return priceBirr == null ? null : Math.round(qty * priceBirr);
}

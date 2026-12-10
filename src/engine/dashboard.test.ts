import { describe, expect, it } from "vitest";
import { computeDashboard } from "./dashboard";
import type { Advice, AdviceItem, Bought, SoilRecord, SoilStatus } from "./types";
import type { ProductId } from "../data";

let n = 0;
function rec(
  kebele: string,
  status: SoilStatus,
  limeQty: number,
  bought: Partial<Record<ProductId, Bought>>,
  opts: { reason?: string; lab?: boolean; fert?: ("nps" | "urea")[]; sample?: boolean } = {},
): SoilRecord {
  const items: AdviceItem[] = [];
  if (limeQty > 0) items.push({ product: "lime", qty: limeQty, perHa: limeQty, inStock: true });
  for (const f of opts.fert ?? ["nps", "urea"])
    items.push({ product: f, qty: 2, rateKgHa: 100, inStock: true });
  const advice: Advice = {
    ha: 1,
    status,
    calcPh: status === "acid" ? 5 : null,
    referral: null,
    items,
    lab: opts.lab ?? false,
  };
  n += 1;
  return {
    id: String(n),
    createdAt: "2026-12-10T08:00:00.000Z",
    farmer: `Farmer ${n}`,
    phone: "",
    kebele,
    crop: "wheat",
    size: 1,
    unit: "ha",
    ph: status === "acid" ? 5 : status === "alk" ? 8 : 6.2,
    advice,
    bought,
    reason: opts.reason ?? "",
    sample: opts.sample,
  };
}

// Fixed set of records. Expected numbers are worked out by hand below.
const records: SoilRecord[] = [
  rec("Kebele A", "acid", 10, { lime: "full", nps: "full", urea: "full" }, { lab: true }),
  rec("Kebele A", "acid", 4, { lime: "part", nps: "full", urea: "full" }, { reason: "Price" }),
  rec("Kebele B", "acid", 6, { lime: "none", nps: "full", urea: "part" }, { reason: "Price" }),
  rec("Kebele B", "ok", 0, { nps: "full", urea: "full" }, { lab: true }),
  rec("Kebele C", "alk", 0, { nps: "full" }, { fert: ["nps"] }),
  rec("Kebele E", "acid", 2, { lime: "none", nps: "none", urea: "full" }, { reason: "Transport" }),
];
const kebeles = ["Kebele A", "Kebele B", "Kebele C", "Kebele D"];

describe("dashboard numbers from a fixed set of records", () => {
  const d = computeDashboard(records, kebeles);

  it("counts plots tested and acidic plots", () => {
    expect(d.tests).toBe(6);
    expect(d.acidic).toBe(4);
    expect(d.acidicShare).toBeCloseTo(4 / 6, 9);
  });

  it("counts purchases that matched the advice", () => {
    expect(d.matched).toBe(3); // records 1, 4 and 5
    expect(d.matchedShare).toBe(0.5);
  });

  it("counts acidic plots that got some lime", () => {
    expect(d.acidicWithLime).toBe(2); // records 1 (full) and 2 (part)
    expect(d.limeUptakeShare).toBe(0.5);
  });

  it("adds up lime advised and bought, with partly bought counting as half", () => {
    expect(d.limeAdvisedQt).toBe(22); // 10 + 4 + 6 + 2
    expect(d.limeBoughtQt).toBe(12); // 10 + 4/2
  });

  it("counts samples for the laboratory", () => {
    expect(d.labSamples).toBe(2);
  });

  it("breaks lime down by kebele, keeping kebeles not in the list", () => {
    expect(d.byKebele).toEqual([
      { kebele: "Kebele A", advisedQt: 14, boughtQt: 12 },
      { kebele: "Kebele B", advisedQt: 6, boughtQt: 0 },
      { kebele: "Kebele C", advisedQt: 0, boughtQt: 0 },
      { kebele: "Kebele D", advisedQt: 0, boughtQt: 0 },
      { kebele: "Kebele E", advisedQt: 2, boughtQt: 0 },
    ]);
  });

  it("counts reasons lime was not bought, most common first", () => {
    expect(d.reasons).toEqual([
      { reason: "Price", count: 2 },
      { reason: "Transport", count: 1 },
    ]);
  });

  it("knows when sample records are included", () => {
    expect(d.includesSample).toBe(false);
    expect(
      computeDashboard([rec("Kebele A", "ok", 0, {}, { sample: true })], kebeles).includesSample,
    ).toBe(true);
  });

  it("returns empty shares, not zero, when there are no records", () => {
    const e = computeDashboard([], kebeles);
    expect(e.tests).toBe(0);
    expect(e.acidicShare).toBeNull();
    expect(e.matchedShare).toBeNull();
    expect(e.limeUptakeShare).toBeNull();
    expect(e.reasons).toEqual([]);
  });
});

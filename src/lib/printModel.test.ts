import { describe, expect, it } from "vitest";
import { advise, defaultSettings, type SoilRecord } from "../engine";
import { pdfTitle, printRows } from "./printModel";

const S = defaultSettings();
function rec(ph: number, extra: Partial<SoilRecord> = {}): SoilRecord {
  const input = {
    farmer: "Chaltu Gemechu",
    phone: "",
    kebele: "Kebele A",
    crop: "wheat",
    size: 4,
    unit: "timad" as const,
    ph,
  };
  return {
    id: "1765380012345",
    createdAt: "2026-12-12T09:30:00",
    ...input,
    advice: advise(input, S, 1),
    bought: {},
    reason: "",
    ...extra,
  };
}

describe("printed card rows", () => {
  it("shows amount, rate per hectare, cost and stock for each product", () => {
    const rows = printRows(rec(4.5), 120);
    expect(rows[0]).toEqual({
      product: "lime",
      qty: 27,
      rate: 26.7,
      rateUnit: "qt",
      cost: 3240,
      inStock: true,
    });
    expect(rows[1]).toMatchObject({
      product: "nps",
      qty: 2,
      rate: 100,
      rateUnit: "kg",
      cost: null,
    });
  });

  it("has no cost when the lime price is not set", () => {
    expect(printRows(rec(4.5), null)[0].cost).toBeNull();
  });

  it("shows products that are out of stock", () => {
    const r = rec(4.5);
    r.advice.items[0].inStock = false;
    expect(printRows(r, 120)[0].inStock).toBe(false);
  });

  it("has no lime row when the soil is not acidic", () => {
    expect(printRows(rec(6.2), 120).map((x) => x.product)).toEqual(["nps", "urea"]);
  });
});

describe("PDF file name", () => {
  it("uses the farmer and the date", () => {
    expect(pdfTitle(rec(4.5))).toBe("LemMeret advice Chaltu Gemechu 2026-12-12");
  });

  it("removes characters that file names cannot contain", () => {
    expect(pdfTitle(rec(4.5, { farmer: 'A/B: "C"' }))).toBe("LemMeret advice A B C 2026-12-12");
  });
});

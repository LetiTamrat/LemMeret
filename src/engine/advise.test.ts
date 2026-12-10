import { describe, expect, it } from "vitest";
import { advise } from "./advise";
import { defaultSettings } from "./settings";
import type { TestInput } from "./types";

const S = defaultSettings();
const base: TestInput = {
  farmer: "Test farmer",
  phone: "",
  kebele: "Kebele A",
  crop: "wheat",
  size: 1,
  unit: "ha",
  ph: 4.5,
};

describe("full advice", () => {
  it("gives lime, NPS and urea for acidic wheat on 1 ha (sample rates)", () => {
    const a = advise(base, S, 1);
    expect(a.status).toBe("acid");
    expect(a.ha).toBe(1);
    expect(a.items.map((i) => [i.product, i.qty])).toEqual([
      ["lime", 27],
      ["nps", 2],
      ["urea", 2],
    ]);
  });

  it("gives only fertiliser when the soil is not acidic", () => {
    const a = advise({ ...base, ph: 6.2 }, S, 1);
    expect(a.status).toBe("ok");
    expect(a.items.map((i) => i.product)).toEqual(["nps", "urea"]);
  });

  it("leaves out fertilisers with a zero rate (faba bean urea)", () => {
    const a = advise({ ...base, crop: "faba", ph: 6.2 }, S, 1);
    expect(a.items.map((i) => i.product)).toEqual(["nps"]);
  });

  it("converts timad before calculating", () => {
    const a = advise({ ...base, size: 4, unit: "timad" }, S, 1);
    expect(a.ha).toBe(1);
    expect(a.items[0]).toMatchObject({ product: "lime", qty: 27 });
  });

  it("marks products that are not in stock at this counter", () => {
    const a = advise(base, { ...S, stock: { lime: false, nps: true, urea: true } }, 1);
    expect(a.items.find((i) => i.product === "lime")?.inStock).toBe(false);
    expect(a.items.find((i) => i.product === "nps")?.inStock).toBe(true);
  });

  it("carries the referral and lab flag", () => {
    const a = advise({ ...base, ph: 3.8 }, S, 2);
    expect(a.referral).toBe("advisor");
    expect(a.calcPh).toBe(4.0);
    expect(a.lab).toBe(true);
  });

  it("throws on an unknown crop", () => {
    expect(() => advise({ ...base, crop: "maize" }, S, 1)).toThrow();
  });
});

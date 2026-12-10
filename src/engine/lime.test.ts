import { describe, expect, it } from "vitest";
import { limeForPlot, limeQtPerHa, roundUpTo } from "./lime";
import { defaultSettings } from "./settings";

const S = defaultSettings();

describe("lime requirement equation (EIAR, Holetta)", () => {
  it("gives 26.7 quintals per hectare at pH 4.5", () => {
    expect(limeQtPerHa(4.5, S.equation)).toBeCloseTo(26.675, 6);
    expect(limeQtPerHa(4.5, S.equation).toFixed(1)).toBe("26.7");
  });

  it("is about 2.67 tonnes per hectare at pH 4.5", () => {
    expect((limeQtPerHa(4.5, S.equation) * 100) / 1000).toBeCloseTo(2.67, 2);
  });

  it("gives 27 quintals for 1 ha at pH 4.5, rounded up to 0.5 qt", () => {
    const r = limeForPlot(4.5, 1, S);
    expect(r.status).toBe("acid");
    expect(r.qty).toBe(27);
    expect(r.referral).toBeNull();
  });
});

describe("pH cut-off", () => {
  it("gives no lime at exactly the cut-off, pH 5.5", () => {
    const r = limeForPlot(5.5, 1, S);
    expect(r.status).toBe("ok");
    expect(r.qty).toBe(0);
    expect(r.perHa).toBe(0);
  });

  it.each([5.6, 6.0, 6.2, 6.8, 7.0, 7.4])("gives no lime at pH %s", (ph) => {
    const r = limeForPlot(ph, 1, S);
    expect(r.status).toBe("ok");
    expect(r.qty).toBe(0);
  });

  it("does not use the rising part of the curve above the cut-off", () => {
    // The raw equation gives a positive value at pH 7, which must be ignored.
    expect(limeQtPerHa(7, S.equation)).toBeGreaterThan(0);
    expect(limeForPlot(7, 1, S).qty).toBe(0);
  });

  it("gives lime just below the cut-off", () => {
    const r = limeForPlot(5.4, 1, S);
    expect(r.status).toBe("acid");
    expect(r.qty).toBeGreaterThan(0);
  });

  it("follows a cut-off changed in Settings", () => {
    const r = limeForPlot(5.4, 1, { ...S, cutoffPh: 5.0 });
    expect(r.status).toBe("ok");
    expect(r.qty).toBe(0);
  });
});

describe("below the tested range", () => {
  it("calculates pH 3.8 at the lower limit 4.0 and refers to the EIAR advisor", () => {
    const r = limeForPlot(3.8, 1, S);
    expect(r.status).toBe("acid");
    expect(r.calcPh).toBe(4.0);
    expect(r.perHa).toBeCloseTo(limeQtPerHa(4.0, S.equation), 9);
    expect(r.referral).toBe("advisor");
  });

  it("does not refer a plot exactly at the lower limit", () => {
    const r = limeForPlot(4.0, 1, S);
    expect(r.calcPh).toBe(4.0);
    expect(r.referral).toBeNull();
  });
});

describe("alkaline soil", () => {
  it.each([7.5, 8.2, 10])("at pH %s gives no lime and refers to the development agent", (ph) => {
    const r = limeForPlot(ph, 1, S);
    expect(r.status).toBe("alk");
    expect(r.qty).toBe(0);
    expect(r.referral).toBe("agent");
  });
});

describe("rounding up to 0.5 quintal", () => {
  it.each([
    [26.675, 27],
    [26.4, 26.5],
    [26.5, 26.5],
    [0.1, 0.5],
    [0, 0],
    [27.000000000000004, 27],
  ])("rounds %s up to %s", (x, want) => {
    expect(roundUpTo(x, 0.5)).toBe(want);
  });

  it("does not round up floating point noise: pH 5.0 on 7.5 ha is exactly 96 qt", () => {
    // 12.8 qt/ha x 7.5 ha = 96. In floating point this is 96.0000000000001,
    // which the prototype wrongly rounded up to 96.5.
    expect(limeQtPerHa(5.0, S.equation)).toBeCloseTo(12.8, 9);
    expect(limeForPlot(5.0, 7.5, S).qty).toBe(96);
  });

  it("rounds the plot amount, not the per hectare rate", () => {
    // pH 4.5 on 0.25 ha: 26.675 x 0.25 = 6.67 qt, rounded up to 7.
    const r = limeForPlot(4.5, 0.25, S);
    expect(r.perHa).toBeCloseTo(26.675, 6);
    expect(r.qty).toBe(7);
  });
});

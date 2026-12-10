import { describe, expect, it } from "vitest";
import { bagsForPlot } from "./fertiliser";

describe("fertiliser bags for a plot", () => {
  it("turns 100 kg/ha on 1 ha into 2 bags of 50 kg", () => {
    expect(bagsForPlot(100, 1, 50)).toBe(2);
  });

  it("turns 100 kg/ha on 3 ha into 6 bags", () => {
    expect(bagsForPlot(100, 3, 50)).toBe(6);
  });

  it("rounds to the nearest bag", () => {
    expect(bagsForPlot(100, 0.375, 50)).toBe(1); // 0.75 bags
    expect(bagsForPlot(100, 0.625, 50)).toBe(1); // 1.25 bags
    expect(bagsForPlot(100, 0.875, 50)).toBe(2); // 1.75 bags
  });

  it("gives at least 1 bag when the rate is above zero", () => {
    expect(bagsForPlot(50, 0.125, 50)).toBe(1); // 0.125 bags
  });

  it("gives no bags when the rate is zero", () => {
    expect(bagsForPlot(0, 2, 50)).toBe(0);
  });
});

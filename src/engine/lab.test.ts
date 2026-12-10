import { describe, expect, it } from "vitest";
import { labCode, needsLab } from "./lab";

const rule = { labEveryNth: 5, labBelowPh: 5.0 };

describe("laboratory sampling rule", () => {
  it("sends every 5th test to the lab", () => {
    const flagged = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => needsLab(n, 6.0, rule));
    expect(flagged).toEqual([5, 10]);
  });

  it("sends any sample below pH 5.0 to the lab", () => {
    expect(needsLab(1, 4.9, rule)).toBe(true);
    expect(needsLab(1, 5.0, rule)).toBe(false);
  });

  it("sends every test when N is 1", () => {
    expect(needsLab(3, 6.0, { ...rule, labEveryNth: 1 })).toBe(true);
  });

  it("makes a short label from the record id", () => {
    expect(labCode("1765380000123")).toBe("LM-00123");
  });
});

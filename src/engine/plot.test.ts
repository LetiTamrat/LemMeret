import { describe, expect, it } from "vitest";
import { toHectares } from "./plot";

describe("plot size", () => {
  it("keeps hectares as hectares", () => {
    expect(toHectares(1, "ha", 0.25)).toBe(1);
    expect(toHectares(2.5, "ha", 0.25)).toBe(2.5);
  });

  it("converts timad with the default 0.25 ha per timad", () => {
    expect(toHectares(1, "timad", 0.25)).toBe(0.25);
    expect(toHectares(4, "timad", 0.25)).toBe(1);
    expect(toHectares(1.5, "timad", 0.25)).toBe(0.375);
  });

  it("uses a different timad factor when Settings change it", () => {
    expect(toHectares(2, "timad", 0.3)).toBeCloseTo(0.6, 9);
  });
});

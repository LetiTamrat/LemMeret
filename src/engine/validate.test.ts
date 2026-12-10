import { describe, expect, it } from "vitest";
import { validateTest } from "./validate";
import type { TestInput } from "./types";

const ok: TestInput = {
  farmer: "Abebe",
  phone: "",
  kebele: "Kebele A",
  crop: "wheat",
  size: 1,
  unit: "timad",
  ph: 5.2,
};

describe("test input checks", () => {
  it("accepts a good entry", () => {
    expect(validateTest(ok)).toEqual([]);
  });

  it("needs a farmer name", () => {
    expect(validateTest({ ...ok, farmer: "  " })).toContain("farmer");
  });

  it.each([0, 0.01, 51, NaN])("rejects plot size %s", (size) => {
    expect(validateTest({ ...ok, size })).toContain("size");
  });

  it.each([2.9, 10.1, NaN])("rejects pH %s", (ph) => {
    expect(validateTest({ ...ok, ph })).toContain("ph");
  });

  it.each([3, 10, 0.05, 50])("accepts edge values (%s)", (v) => {
    const input = v <= 10 && v >= 3 ? { ...ok, ph: v } : { ...ok, size: v };
    expect(validateTest(input)).toEqual([]);
  });
});

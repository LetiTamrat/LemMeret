import { describe, expect, it } from "vitest";
import { defaultSettings, isMatched } from "../engine";
import { makeSampleDay } from "./sampleDay";

describe("sample day", () => {
  const day = makeSampleDay(defaultSettings(), 0, new Date("2026-12-10T12:00:00"), 1000);

  it("makes 12 records, all marked sample", () => {
    expect(day).toHaveLength(12);
    expect(day.every((r) => r.sample === true)).toBe(true);
  });

  it("is the same every time", () => {
    const again = makeSampleDay(defaultSettings(), 0, new Date("2026-12-10T12:00:00"), 1000);
    expect(again).toEqual(day);
  });

  it("gives a reason whenever lime was not fully bought", () => {
    for (const r of day) {
      if (r.bought.lime && r.bought.lime !== "full") expect(r.reason).not.toBe("");
      else expect(r.reason).toBe("");
    }
  });

  it("has a mix of acidic plots and matched purchases", () => {
    expect(day.some((r) => r.advice.status === "acid")).toBe(true);
    expect(day.some((r) => r.advice.status === "ok")).toBe(true);
    expect(day.some(isMatched)).toBe(true);
    expect(day.some((r) => !isMatched(r))).toBe(true);
  });
});

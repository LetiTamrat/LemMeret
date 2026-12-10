import { describe, expect, it } from "vitest";
import { crops, dataIsSample, defaults, lime, pilotKebeles, productById, products } from "./index";

describe("data files", () => {
  it("keeps the EIAR lime equation coefficients unchanged", () => {
    expect(lime.equation).toMatchObject({ a: 11.1, b: -133.2, c: 401.3 });
    expect(lime.cutoffPh.value).toBe(5.5);
    expect(lime.lowerLimitPh.value).toBe(4.0);
    expect(lime.alkalinePh.value).toBe(7.5);
    expect(lime.roundUpToQuintals.value).toBe(0.5);
  });

  it("marks every file as sample until EIAR and EABC confirm the values", () => {
    expect(Object.values(dataIsSample).every(Boolean)).toBe(true);
  });

  it("gives every crop and product names in English, Amharic and Afaan Oromo", () => {
    for (const item of [...crops, ...products]) {
      expect(item.names.en).toBeTruthy();
      expect(item.names.am).toBeTruthy();
      expect(item.names.om).toBeTruthy();
    }
  });

  it("has a fertiliser rate for every product used by every crop", () => {
    for (const c of crops) {
      for (const id of Object.keys(c.rates)) {
        expect(() => productById(id as "nps" | "urea")).not.toThrow();
      }
    }
  });

  it("sells fertiliser in 50 kg bags and lime by the quintal", () => {
    expect(productById("nps").packKg).toBe(50);
    expect(productById("urea").packKg).toBe(50);
    expect(productById("lime").unit).toBe("quintal");
  });

  it("has pilot kebeles and sensible defaults", () => {
    expect(pilotKebeles.length).toBeGreaterThan(0);
    expect(defaults.timadToHa).toBe(0.25);
    expect(defaults.labEveryNth).toBeGreaterThanOrEqual(1);
  });
});

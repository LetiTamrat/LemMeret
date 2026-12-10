import { describe, expect, it } from "vitest";
import { crops, products } from "../data";
import { en, type StringKey } from "./en";
import { makeT, tables } from "./index";

// The em dash character, built from its code so this file never contains one.
const EM_DASH = String.fromCharCode(0x2014);

const keys = Object.keys(en) as StringKey[];
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe.each(["am", "om"] as const)("%s translation", (lang) => {
  const table = tables[lang];

  it("has every English key, and no extra keys", () => {
    expect(Object.keys(table).sort()).toEqual([...keys].sort());
  });

  it("has no empty strings", () => {
    for (const k of keys) expect(table[k].trim(), k).not.toBe("");
  });

  it("uses the same {placeholders} as English", () => {
    for (const k of keys) expect(placeholders(table[k]), k).toEqual(placeholders(en[k]));
  });
});

describe("all interface text", () => {
  it("never uses an em dash", () => {
    for (const table of Object.values(tables))
      for (const v of Object.values(table)) expect(v).not.toContain(EM_DASH);
    for (const x of [...crops, ...products])
      for (const v of Object.values(x.names)) expect(v).not.toContain(EM_DASH);
  });

  it("fills in placeholders", () => {
    expect(makeT("en")("adviceFor", { farmer: "Abebe" })).toBe("Advice for Abebe");
    expect(makeT("am")("quintals", { n: 27 })).toBe("27 ኩንታል");
    expect(makeT("om")("quintals", { n: 27 })).toBe("kuntaala 27");
  });
});

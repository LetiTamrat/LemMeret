import { describe, expect, it } from "vitest";
import { advise, defaultSettings, type SoilRecord } from "../engine";
import { makeT } from "../i18n";
import { DOT_COLS, posterModel } from "./poster";

const S = defaultSettings();
function rec(ph: number, testNumber = 1): SoilRecord {
  const input = {
    farmer: "Chaltu",
    phone: "",
    kebele: "Kebele A",
    crop: "wheat",
    size: 4,
    unit: "timad" as const,
    ph,
  };
  return {
    id: "1765380012345",
    createdAt: "2026-12-12T08:00:00Z",
    ...input,
    advice: advise(input, S, testNumber),
    bought: {},
    reason: "",
  };
}

describe("share poster", () => {
  it("shows status, pH and big quantities", () => {
    const m = posterModel(rec(5.2));
    expect(m.statusKey).toBe("posterAcid");
    expect(m.items.map((i) => [i.code, i.qty])).toEqual([
      ["LIME", 9], // 8.8 qt/ha at pH 5.2 on 1 ha, rounded up
      ["NPS", 2],
      ["UREA", 2],
    ]);
  });

  it("always says the rates are sample values", () => {
    for (const ph of [3.8, 5.2, 6.2, 8]) {
      expect(posterModel(rec(ph)).notes.at(-1)?.key).toBe("posterSample");
    }
  });

  it("adds the referral and lab label only when they apply", () => {
    expect(posterModel(rec(6.2)).notes.map((n) => n.key)).toEqual(["posterSample"]);
    expect(posterModel(rec(3.8)).notes.map((n) => n.key)).toEqual([
      "posterAdvisor",
      "posterLab",
      "posterSample",
    ]);
    expect(posterModel(rec(8)).notes[0].key).toBe("posterAgent");
    expect(posterModel(rec(6.2, 5)).notes[0]).toEqual({
      key: "posterLab",
      vars: { code: "LM-12345" },
    });
  });

  it("keeps the words to a minimum", () => {
    const t = makeT("en");
    const m = posterModel(rec(3.8));
    const words = [
      t(m.statusKey),
      ...m.items.map((i) => `${i.code} ${t(i.unitKey)}`),
      ...m.notes.map((n) => t(n.key, n.vars)),
    ]
      .join(" ")
      .split(/\s+/).length;
    expect(words).toBeLessThanOrEqual(30);
  });

  it("covers the whole pH scale in dot columns", () => {
    expect(DOT_COLS[0]).toBe(3);
    expect(DOT_COLS.at(-1)).toBe(10);
  });
});

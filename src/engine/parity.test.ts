// Checks the engine against the reference prototype's advise() logic, copied from
// reference/prototype.html, across a grid of pH readings, plot sizes, units and crops.
import { describe, expect, it } from "vitest";
import { crops } from "../data";
import { advise } from "./advise";
import { defaultSettings } from "./settings";
import type { PlotUnit } from "./types";

const DEF = { cut: 5.5, low: 4.0, lab: 5 };
const TIMAD = 0.25;
// The prototype used Math.ceil(x * 2) / 2, which rounds floating point noise up
// (for example 96.0000000000001 became 96.5). The engine ignores that noise, so the
// reference here does the same. The agronomy is unchanged.
const r05 = (x: number) => Math.ceil(x * 2 - 1e-9) / 2;
const limeQtPerHa = (ph: number) => 11.1 * ph * ph - 133.2 * ph + 401.3;

function prototypeAdvise(
  t: { size: number; unit: PlotUnit; ph: number; crop: string },
  recsLength: number,
) {
  const c = crops.find((x) => x.id === t.crop)!.rates;
  const ha = t.unit === "ha" ? t.size : t.size * TIMAD;
  const items: [string, number][] = [];
  let status = "ok";
  if (t.ph < DEF.cut) {
    status = "acid";
    const perHa = Math.max(0, limeQtPerHa(Math.max(t.ph, DEF.low)));
    items.push(["lime", r05(perHa * ha)]);
  } else if (t.ph >= 7.5) status = "alk";
  if (c.nps) items.push(["nps", Math.max(1, Math.round((c.nps * ha) / 50))]);
  if (c.urea) items.push(["urea", Math.max(1, Math.round((c.urea * ha) / 50))]);
  const lab = (recsLength + 1) % DEF.lab === 0 || t.ph < 5.0;
  return { ha, status, items, lab };
}

describe("parity with the reference prototype", () => {
  const S = defaultSettings();
  const phs = Array.from({ length: 71 }, (_, i) => Math.round((3 + i * 0.1) * 10) / 10);
  const sizes = [0.05, 0.25, 0.5, 1, 1.5, 2, 3, 7.5, 50];

  it("gives the same advice for every case in the grid", () => {
    let cases = 0;
    for (const crop of crops.map((c) => c.id))
      for (const unit of ["ha", "timad"] as PlotUnit[])
        for (const size of sizes)
          for (const ph of phs) {
            const n = cases % 7;
            const mine = advise(
              { farmer: "x", phone: "", kebele: "k", crop, size, unit, ph },
              S,
              n + 1,
            );
            const ref = prototypeAdvise({ crop, size, unit, ph }, n);
            // The prototype keeps a lime line of 0 qt; the engine drops empty lines.
            const refItems = ref.items.filter(([, q]) => q > 0);
            expect(mine.items.map((i) => [i.product, i.qty])).toEqual(refItems);
            expect(mine.status).toBe(ref.status);
            expect(mine.ha).toBeCloseTo(ref.ha, 12);
            expect(mine.lab).toBe(ref.lab);
            cases++;
          }
    expect(cases).toBe(crops.length * 2 * sizes.length * phs.length);
  });
});

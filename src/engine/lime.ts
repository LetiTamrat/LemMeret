// Lime advice. The equation, cut-off and limits come from EIAR via src/data/lime.json.
// Do not change them here. The cut-off and lower limit are defaults until EIAR confirms them.
import type { EngineSettings, LimeEquation, LimeResult } from "./types";

/**
 * EIAR lime requirement equation (Holetta research), quintals per hectare.
 * Only valid below the cut-off: the curve bottoms out near pH 6.0 and rises again,
 * so callers must use limeForPlot, which applies the cut-off.
 */
export function limeQtPerHa(ph: number, eq: LimeEquation): number {
  return eq.a * ph * ph + eq.b * ph + eq.c;
}

/** Round up to the next multiple of step, ignoring floating point noise. */
export function roundUpTo(x: number, step: number): number {
  if (x <= 0) return 0;
  const units = Math.ceil(x / step - 1e-9);
  return Math.round(units * step * 1e6) / 1e6;
}

type LimeRules = Pick<
  EngineSettings,
  "equation" | "cutoffPh" | "lowerLimitPh" | "alkalinePh" | "limeRoundStep"
>;

/** Lime for a plot of `ha` hectares at the given pH reading. */
export function limeForPlot(ph: number, ha: number, s: LimeRules): LimeResult {
  if (ph >= s.alkalinePh) {
    return { status: "alk", calcPh: null, perHa: 0, qty: 0, referral: "agent" };
  }
  if (ph >= s.cutoffPh) {
    return { status: "ok", calcPh: null, perHa: 0, qty: 0, referral: null };
  }
  const belowRange = ph < s.lowerLimitPh;
  const calcPh = belowRange ? s.lowerLimitPh : ph;
  const perHa = Math.max(0, limeQtPerHa(calcPh, s.equation));
  return {
    status: "acid",
    calcPh,
    perHa,
    qty: roundUpTo(perHa * ha, s.limeRoundStep),
    referral: belowRange ? "advisor" : null,
  };
}

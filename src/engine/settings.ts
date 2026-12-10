import { defaults, lime, productById } from "../data";
import type { EngineSettings } from "./types";

/** Default engine settings, read from the JSON files in src/data. */
export function defaultSettings(): EngineSettings {
  return {
    equation: { a: lime.equation.a, b: lime.equation.b, c: lime.equation.c },
    cutoffPh: lime.cutoffPh.value,
    lowerLimitPh: lime.lowerLimitPh.value,
    alkalinePh: lime.alkalinePh.value,
    limeRoundStep: lime.roundUpToQuintals.value,
    timadToHa: defaults.timadToHa,
    bagKg: productById("nps").packKg,
    labEveryNth: defaults.labEveryNth,
    labBelowPh: defaults.labBelowPh,
    limePriceBirr: productById("lime").pricePerUnitBirr,
    stock: { ...defaults.stock },
  };
}

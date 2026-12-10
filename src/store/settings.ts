import { defaults, type Lang, type ProductId } from "../data";
import { defaultSettings, type EngineSettings } from "../engine";

export interface AppSettings extends EngineSettings {
  counterName: string;
  lang: Lang;
}

/**
 * Only the values the clerk changed are stored. Everything else comes from src/data,
 * so when EIAR or EABC data is updated, phones pick it up unless the clerk changed that value.
 */
export interface Overrides {
  counterName?: string;
  lang?: Lang;
  cutoffPh?: number;
  lowerLimitPh?: number;
  limePriceBirr?: number;
  labEveryNth?: number;
  timadToHa?: number;
  stock?: Partial<Record<ProductId, boolean>>;
}

export const RANGES = {
  cutoffPh: { min: 4.5, max: 6.5 },
  lowerLimitPh: { min: 3, max: 5 },
  limePriceBirr: { min: 0, max: 100000 },
  labEveryNth: { min: 1, max: 50 },
  timadToHa: { min: 0.05, max: 1 },
} as const;

type NumKey = keyof typeof RANGES;

const inRange = (k: NumKey, v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= RANGES[k].min && v <= RANGES[k].max;

export function baseSettings(): AppSettings {
  return { ...defaultSettings(), counterName: defaults.counterName, lang: "en" };
}

/** Defaults with valid overrides applied. Invalid stored values are ignored. */
export function mergeSettings(o: Overrides): AppSettings {
  const s = baseSettings();
  if (typeof o.counterName === "string" && o.counterName.trim()) s.counterName = o.counterName;
  if (o.lang === "en" || o.lang === "am" || o.lang === "om") s.lang = o.lang;
  for (const k of Object.keys(RANGES) as NumKey[]) {
    const v = o[k];
    if (inRange(k, v)) s[k] = k === "labEveryNth" ? Math.round(v) : v;
  }
  if (s.lowerLimitPh >= s.cutoffPh) {
    const b = baseSettings();
    s.lowerLimitPh = Math.min(b.lowerLimitPh, s.cutoffPh - 0.1);
  }
  if (o.stock) {
    for (const [k, v] of Object.entries(o.stock)) {
      if (k in s.stock && typeof v === "boolean") s.stock[k as ProductId] = v;
    }
  }
  return s;
}

/** Checks one numeric setting before it is stored. Returns an error string key or null. */
export function checkSetting(
  k: NumKey,
  v: number,
  current: AppSettings,
): "errRange" | "errLowAboveCut" | null {
  if (!inRange(k, v)) return "errRange";
  if (k === "lowerLimitPh" && v >= current.cutoffPh) return "errLowAboveCut";
  if (k === "cutoffPh" && current.lowerLimitPh >= v) return "errLowAboveCut";
  return null;
}

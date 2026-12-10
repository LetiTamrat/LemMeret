// Typed access to the agronomy and business data in src/data.
// Values marked "sample" are placeholders until EIAR and EABC confirm them.
import limeJson from "./lime.json";
import recommendationsJson from "./recommendations.json";
import productsJson from "./products.json";
import kebelesJson from "./kebeles.json";
import settingsJson from "./settings.json";

export type Lang = "en" | "am" | "om";
export type Names = Record<Lang, string>;
export type ProductId = "lime" | "nps" | "urea";
export type FertiliserId = Exclude<ProductId, "lime">;

export interface LimeConfig {
  sample: boolean;
  source: string;
  equation: { a: number; b: number; c: number; unit: string; confirmed: boolean };
  cutoffPh: { value: number; confirmed: boolean };
  lowerLimitPh: { value: number; confirmed: boolean };
  alkalinePh: { value: number; confirmed: boolean };
  roundUpToQuintals: { value: number; confirmed: boolean };
}

export interface Crop {
  id: string;
  names: Names;
  /** kg per hectare, keyed by fertiliser product id */
  rates: Record<FertiliserId, number>;
  sample: boolean;
}

export interface Product {
  id: ProductId;
  names: Names;
  unit: "quintal" | "bag";
  packKg: number;
  pricePerUnitBirr: number | null;
  sample: boolean;
}

export interface Woreda {
  name: string;
  role: "pilot" | "comparison";
  kebeles: string[];
  sample: boolean;
}

export const lime = limeJson as LimeConfig;
export const crops = recommendationsJson.crops as Crop[];
export const products = productsJson.products as Product[];
export const woredas = kebelesJson.woredas as Woreda[];
export const pilotKebeles: string[] = woredas
  .filter((w) => w.role === "pilot")
  .flatMap((w) => w.kebeles);

export const defaults = {
  counterName: settingsJson.counterName.value,
  labEveryNth: settingsJson.labEveryNth.value,
  labBelowPh: settingsJson.labBelowPh.value,
  timadToHa: settingsJson.timadToHa.value,
  stock: settingsJson.defaultStock.value as Record<ProductId, boolean>,
};

export const dataIsSample = {
  lime: limeJson.sample,
  recommendations: recommendationsJson.sample,
  products: productsJson.sample,
  kebeles: kebelesJson.sample,
  settings: settingsJson.sample,
};

export const productById = (id: ProductId): Product => {
  const p = products.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
};

export const cropById = (id: string): Crop | undefined => crops.find((c) => c.id === id);

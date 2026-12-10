import type { FertiliserId, ProductId } from "../data";

export type PlotUnit = "ha" | "timad";
export type SoilStatus = "acid" | "ok" | "alk";
export type Bought = "full" | "part" | "none";
export type Referral = "advisor" | "agent";

/** What the clerk enters at the counter. */
export interface TestInput {
  farmer: string;
  phone: string;
  kebele: string;
  crop: string;
  size: number;
  unit: PlotUnit;
  ph: number;
}

export interface LimeEquation {
  a: number;
  b: number;
  c: number;
}

/** Everything the engine needs. Built from src/data, then edited in Settings. */
export interface EngineSettings {
  equation: LimeEquation;
  cutoffPh: number;
  lowerLimitPh: number;
  alkalinePh: number;
  limeRoundStep: number;
  timadToHa: number;
  bagKg: number;
  labEveryNth: number;
  labBelowPh: number;
  limePriceBirr: number | null;
  stock: Record<ProductId, boolean>;
}

export interface LimeResult {
  status: SoilStatus;
  /** pH used in the equation (the reading, or the lower limit when below it). */
  calcPh: number | null;
  /** Quintals per hectare, before rounding. 0 when no lime. */
  perHa: number;
  /** Quintals for the plot, rounded up. 0 when no lime. */
  qty: number;
  referral: Referral | null;
}

export type AdviceItem =
  | { product: "lime"; qty: number; perHa: number; inStock: boolean }
  | { product: FertiliserId; qty: number; rateKgHa: number; inStock: boolean };

export interface Advice {
  ha: number;
  status: SoilStatus;
  calcPh: number | null;
  referral: Referral | null;
  items: AdviceItem[];
  lab: boolean;
}

/** A saved test with its advice and what the farmer bought. */
export interface SoilRecord extends TestInput {
  id: string;
  createdAt: string;
  advice: Advice;
  bought: Partial<Record<ProductId, Bought>>;
  reason: string;
  sample?: boolean;
}

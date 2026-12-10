import type { PlotUnit } from "./types";

/** Plot size in hectares. timadToHa is approximate (default 0.25) and set in Settings. */
export function toHectares(size: number, unit: PlotUnit, timadToHa: number): number {
  return unit === "ha" ? size : size * timadToHa;
}

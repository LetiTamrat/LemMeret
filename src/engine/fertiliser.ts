/**
 * Fertiliser bags for a plot from a kg/ha rate.
 * Rounds to the nearest bag, at least 1 bag when the rate is above zero.
 * This rounding rule comes from the prototype and is SAMPLE until EIAR and EABC confirm it.
 */
export function bagsForPlot(rateKgHa: number, ha: number, bagKg: number): number {
  if (rateKgHa <= 0 || ha <= 0) return 0;
  return Math.max(1, Math.round((rateKgHa * ha) / bagKg));
}

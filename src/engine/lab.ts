import type { EngineSettings } from "./types";

/**
 * Should this sample go to the EIAR laboratory for pH and exchangeable aluminium?
 * Rule from the prototype (SAMPLE): every Nth test of the day, and any sample below labBelowPh.
 * testNumber counts from 1.
 */
export function needsLab(
  testNumber: number,
  ph: number,
  s: Pick<EngineSettings, "labEveryNth" | "labBelowPh">,
): boolean {
  const nth = Math.max(1, Math.round(s.labEveryNth));
  return testNumber % nth === 0 || ph < s.labBelowPh;
}

/** Short label the clerk writes on the sample bag. */
export function labCode(id: string): string {
  return `LM-${id.slice(-5).padStart(5, "0")}`;
}

import type { TestInput } from "./types";

export type TestError = "farmer" | "size" | "ph";

export const LIMITS = { sizeMin: 0.05, sizeMax: 50, phMin: 3, phMax: 10 } as const;

/** Returns the fields that need fixing. Empty means the entry is fine. */
export function validateTest(t: TestInput): TestError[] {
  const errs: TestError[] = [];
  if (!t.farmer.trim()) errs.push("farmer");
  if (!(t.size >= LIMITS.sizeMin && t.size <= LIMITS.sizeMax)) errs.push("size");
  if (!(t.ph >= LIMITS.phMin && t.ph <= LIMITS.phMax)) errs.push("ph");
  return errs;
}

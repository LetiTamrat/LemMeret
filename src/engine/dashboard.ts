import { isMatched, limeAdvisedQt, limeBoughtQt } from "./purchase";
import type { SoilRecord } from "./types";

export interface KebeleLime {
  kebele: string;
  advisedQt: number;
  boughtQt: number;
}

export interface Dashboard {
  tests: number;
  acidic: number;
  acidicShare: number | null;
  matched: number;
  matchedShare: number | null;
  acidicWithLime: number;
  limeUptakeShare: number | null;
  limeAdvisedQt: number;
  limeBoughtQt: number;
  labSamples: number;
  byKebele: KebeleLime[];
  reasons: { reason: string; count: number }[];
  includesSample: boolean;
}

const share = (a: number, b: number): number | null => (b ? a / b : null);

/** Dashboard numbers. Kebeles in the list come first, then any others found in the records. */
export function computeDashboard(records: SoilRecord[], kebeles: string[]): Dashboard {
  const acid = records.filter((r) => r.advice.status === "acid");
  const withLime = acid.filter((r) => r.bought.lime === "full" || r.bought.lime === "part");
  const matched = records.filter(isMatched).length;

  const names = [...kebeles];
  for (const r of records) if (!names.includes(r.kebele)) names.push(r.kebele);
  const byKebele = names.map((kebele) => {
    const rs = acid.filter((r) => r.kebele === kebele);
    return {
      kebele,
      advisedQt: sum(rs.map(limeAdvisedQt)),
      boughtQt: sum(rs.map(limeBoughtQt)),
    };
  });

  const counts = new Map<string, number>();
  for (const r of records) if (r.reason) counts.set(r.reason, (counts.get(r.reason) ?? 0) + 1);
  const reasons = [...counts]
    .map(([reason, count]) => ({ reason, count }))
    .sort((a, b) => b.count - a.count);

  return {
    tests: records.length,
    acidic: acid.length,
    acidicShare: share(acid.length, records.length),
    matched,
    matchedShare: share(matched, records.length),
    acidicWithLime: withLime.length,
    limeUptakeShare: share(withLime.length, acid.length),
    limeAdvisedQt: sum(acid.map(limeAdvisedQt)),
    limeBoughtQt: sum(acid.map(limeBoughtQt)),
    labSamples: records.filter((r) => r.advice.lab).length,
    byKebele,
    reasons,
    includesSample: records.some((r) => r.sample),
  };
}

function sum(xs: number[]): number {
  return Math.round(xs.reduce((a, b) => a + b, 0) * 1e6) / 1e6;
}

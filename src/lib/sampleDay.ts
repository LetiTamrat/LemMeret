// "Load sample day" demo records, ported from the prototype. Always marked sample: true.
import { pilotKebeles, type ProductId } from "../data";
import {
  advise,
  type Bought,
  type EngineSettings,
  type SoilRecord,
  type TestInput,
} from "../engine";

const NAMES = [
  "Abebe K.",
  "Chaltu G.",
  "Tolera D.",
  "Meseret A.",
  "Gemechu B.",
  "Almaz T.",
  "Lemma F.",
  "Hawi N.",
  "Kebede M.",
  "Sintayehu R.",
  "Dinknesh O.",
  "Fayisa H.",
];
const REASONS = ["price", "stock", "doubt", "transport", "later"];
const CROPS = ["wheat", "barley", "teff", "wheat"];
const SIZES = [1, 2, 0.5, 3, 1.5, 2];

/** A deterministic sample day. existing is the number of records already saved. */
export function makeSampleDay(
  s: EngineSettings,
  existing: number,
  now: Date = new Date(),
  idBase: number = Date.now(),
): SoilRecord[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  return NAMES.map((farmer, i) => {
    const t: TestInput = {
      farmer,
      phone: "",
      kebele: pilotKebeles[i % pilotKebeles.length],
      crop: CROPS[i % 4],
      size: SIZES[i % 6],
      unit: "timad",
      ph: Math.round((4.3 + rnd() * 2.2) * 10) / 10,
    };
    const advice = advise(t, s, existing + i + 1);
    const bought: Partial<Record<ProductId, Bought>> = {};
    for (const it of advice.items) {
      bought[it.product] =
        it.product === "lime"
          ? rnd() < 0.6
            ? "full"
            : rnd() < 0.5
              ? "part"
              : "none"
          : rnd() < 0.85
            ? "full"
            : "part";
    }
    const at = new Date(now);
    at.setHours(8 + Math.floor(i / 2), i % 2 ? 30 : 5, 0, 0);
    return {
      id: String(idBase + i),
      createdAt: at.toISOString(),
      ...t,
      advice,
      bought,
      reason: bought.lime && bought.lime !== "full" ? REASONS[i % 5] : "",
      sample: true,
    };
  });
}

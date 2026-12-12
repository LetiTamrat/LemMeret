// What goes on the shareable poster. Deliberately short: big numbers, few words.
// The printed card and the text share keep the full details.
import type { ProductId } from "../data";
import { labCode, type SoilRecord, type SoilStatus } from "../engine";
import type { StringKey } from "../i18n/en";

export interface PosterItem {
  product: ProductId;
  code: string;
  qty: number;
  unitKey: StringKey;
}

export interface PosterNote {
  key: StringKey;
  vars?: Record<string, string>;
}

export interface PosterModel {
  status: SoilStatus;
  statusKey: StringKey;
  ph: number;
  items: PosterItem[];
  notes: PosterNote[];
}

const CODE: Record<ProductId, string> = { lime: "LIME", nps: "NPS", urea: "UREA" };
const STATUS_KEY: Record<SoilStatus, StringKey> = {
  acid: "posterAcid",
  ok: "posterOk",
  alk: "posterAlk",
};

export function posterModel(r: SoilRecord): PosterModel {
  const a = r.advice;
  const notes: PosterNote[] = [];
  if (a.referral === "advisor") notes.push({ key: "posterAdvisor" });
  if (a.referral === "agent") notes.push({ key: "posterAgent" });
  if (a.lab) notes.push({ key: "posterLab", vars: { code: labCode(r.id) } });
  // Always last and always present: the rates are sample values until EIAR confirms them.
  notes.push({ key: "posterSample" });
  return {
    status: a.status,
    statusKey: STATUS_KEY[a.status],
    ph: r.ph,
    items: a.items.map((it) => ({
      product: it.product,
      code: CODE[it.product],
      qty: it.qty,
      unitKey:
        it.product === "lime" ? "posterQuintals" : it.qty === 1 ? "posterBagOne" : "posterBagOther",
    })),
    notes,
  };
}

/** The pH scale as dot columns from pH 3.0 to 10.0 in steps of 0.2. */
export const DOT_COLS = Array.from({ length: 36 }, (_, i) => Math.round((3 + i * 0.2) * 10) / 10);

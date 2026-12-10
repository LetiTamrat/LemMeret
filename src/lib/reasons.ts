import type { StringKey } from "../i18n/en";

/** Why lime was not fully bought. Stored as codes, shown in the clerk's language. */
export const REASONS = ["price", "stock", "transport", "doubt", "later", "other"] as const;
export type ReasonCode = (typeof REASONS)[number];

export const REASON_KEY: Record<ReasonCode, StringKey> = {
  price: "reasonPrice",
  stock: "reasonStock",
  transport: "reasonTransport",
  doubt: "reasonDoubt",
  later: "reasonLater",
  other: "reasonOther",
};

export const isReason = (x: string): x is ReasonCode => (REASONS as readonly string[]).includes(x);

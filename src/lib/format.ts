export const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const fmtNum = (n: number, digits = 0) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Quantity without a needless ".0": 27 stays 27, 6.5 stays 6.5. */
export const fmtQty = (n: number) => n.toLocaleString("en-GB", { maximumFractionDigits: 2 });

export const fmtPct = (share: number | null, na: string) =>
  share == null ? na : `${Math.round(share * 100)}%`;

export const fmtPh = (ph: number) => ph.toFixed(1);

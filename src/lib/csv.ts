// Records as CSV, for EABC. Values are in English codes so files from every counter match.
import { labCode, isMatched, type SoilRecord } from "../engine";

const COLUMNS = [
  "id",
  "date",
  "time",
  "farmer",
  "phone",
  "kebele",
  "crop",
  "plot_size",
  "plot_unit",
  "plot_ha",
  "ph",
  "soil_status",
  "referral",
  "lime_qt",
  "lime_qt_per_ha",
  "lime_calc_ph",
  "nps_bags",
  "urea_bags",
  "lime_bought",
  "nps_bought",
  "urea_bought",
  "lime_reason",
  "matched",
  "lab_sample",
  "lab_code",
  "sample_record",
] as const;

/** Quote a cell, and stop spreadsheet formulas in typed text (e.g. a name starting with "="). */
export function csvCell(v: string | number | boolean | null | undefined): string {
  let s = v == null ? "" : String(v);
  if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function recordsToCsv(records: SoilRecord[]): string {
  const rows = records.map((r) => {
    const d = new Date(r.createdAt);
    const item = (p: string) => r.advice.items.find((i) => i.product === p);
    const lime = item("lime");
    const cells: (string | number | boolean | null | undefined)[] = [
      r.id,
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      `${pad(d.getHours())}:${pad(d.getMinutes())}`,
      r.farmer,
      r.phone,
      r.kebele,
      r.crop,
      r.size,
      r.unit,
      Math.round(r.advice.ha * 10000) / 10000,
      r.ph,
      r.advice.status,
      r.advice.referral ?? "",
      lime?.qty ?? 0,
      lime && lime.product === "lime" ? Math.round(lime.perHa * 100) / 100 : "",
      r.advice.calcPh ?? "",
      item("nps")?.qty ?? 0,
      item("urea")?.qty ?? 0,
      r.bought.lime ?? "",
      r.bought.nps ?? "",
      r.bought.urea ?? "",
      r.reason,
      isMatched(r) ? "yes" : "no",
      r.advice.lab ? "yes" : "no",
      r.advice.lab ? labCode(r.id) : "",
      r.sample ? "yes" : "no",
    ];
    return cells.map(csvCell).join(",");
  });
  // The byte order mark lets Excel read Amharic and Afaan Oromo names correctly.
  return "﻿" + [COLUMNS.join(","), ...rows].join("\r\n") + "\r\n";
}

export const csvFileName = (now: Date = new Date()) =>
  `lemmeret-records-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.csv`;

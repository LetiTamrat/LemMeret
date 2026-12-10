// Plain text versions of the advice card and the dashboard, for SMS, Telegram or reports.
import { cropById, productById, type Names } from "../data";
import { labCode, type Dashboard, type SoilRecord } from "../engine";
import type { TFn } from "../i18n";
import { fmtDate, fmtNum, fmtPct, fmtPh, fmtQty } from "./format";
import { REASON_KEY, isReason } from "./reasons";

type NameFn = (n: Names) => string;

export function adviceText(r: SoilRecord, t: TFn, name: NameFn): string {
  const a = r.advice;
  const crop = cropById(r.crop);
  const ph = fmtPh(r.ph);
  const unit = t(r.unit === "ha" ? "unitHa" : "unitTimad");
  const lines = [
    t("cardTitle"),
    `${r.farmer}, ${r.kebele}, ${crop ? name(crop.names) : r.crop}, ${fmtQty(r.size)} ${unit} (${a.ha.toFixed(2)} ha), ${fmtDate(r.createdAt)}`,
    t(a.status === "acid" ? "verdictAcid" : a.status === "alk" ? "verdictAlk" : "verdictOk", {
      ph,
    }),
  ];
  for (const it of a.items) {
    const q =
      it.product === "lime"
        ? t("quintals", { n: fmtQty(it.qty) })
        : t(it.qty === 1 ? "bagsOne" : "bagsOther", { n: it.qty });
    lines.push(`- ${name(productById(it.product).names)}: ${q}`);
  }
  if (a.items.some((i) => i.product === "lime")) lines.push(t("limeHow"));
  if (a.referral === "advisor" && a.calcPh != null)
    lines.push(t("referAdvisor", { ph, calc: fmtPh(a.calcPh) }));
  if (a.referral === "agent") lines.push(t("referAgent"));
  if (a.lab) lines.push(`${t("labTitle")} ${labCode(r.id)}`);
  lines.push(t("shareSample"));
  return lines.join("\n");
}

export function dashboardText(
  d: Dashboard,
  t: TFn,
  counter: string,
  now: Date = new Date(),
): string {
  const na = t("notAvailable");
  const lines = [
    t("summaryHeading", { counter, date: fmtDate(now.toISOString()) }),
    `${d.tests} ${t("kpiTested")}`,
    `${fmtPct(d.acidicShare, na)} ${t("kpiAcidic")}`,
    `${fmtPct(d.matchedShare, na)} ${t("kpiMatched")}`,
    `${fmtPct(d.limeUptakeShare, na)} ${t("kpiLimeUptake")}`,
    `${fmtNum(d.limeAdvisedQt, 1)} ${t("kpiLimeAdvised")}`,
    `${d.labSamples} ${t("kpiLab")}`,
    "",
    `${t("limeByKebele")}:`,
    ...d.byKebele
      .filter((k) => k.advisedQt > 0 || k.boughtQt > 0)
      .map((k) =>
        t("summaryKebeleLine", {
          kebele: k.kebele,
          advised: fmtNum(k.advisedQt, 1),
          bought: fmtNum(k.boughtQt, 1),
        }),
      ),
  ];
  if (d.reasons.length) {
    lines.push("", `${t("reasonsTitle")}:`);
    for (const r of d.reasons)
      lines.push(`${isReason(r.reason) ? t(REASON_KEY[r.reason]) : r.reason}: ${r.count}`);
  }
  if (d.includesSample) lines.push("", t("summarySample"));
  return lines.join("\n");
}

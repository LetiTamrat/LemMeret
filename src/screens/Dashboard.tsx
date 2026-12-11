import { CheckCircle, Copy } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { pilotKebeles } from "../data";
import { computeDashboard } from "../engine";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import { fmtNum, fmtPct } from "../lib/format";
import { REASON_KEY, isReason } from "../lib/reasons";
import { copyText } from "../lib/browser";
import { dashboardText } from "../lib/shareText";
import { useApp } from "../store/AppState";
import { ScreenTitle } from "./ScreenTitle";

function Bar({
  label,
  value,
  max,
  color,
  digits = 1,
  wide = false,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
  digits?: number;
  wide?: boolean;
}) {
  return (
    <div className={`hrow${wide ? " wide" : ""}`} title={`${label}: ${fmtNum(value, digits)}`}>
      <span>{label}</span>
      <div className="t">
        <i style={{ width: `${(value / max) * 100}%`, background: color }} />
      </div>
      <span className="v">{fmtNum(value, digits)}</span>
    </div>
  );
}

export function Dashboard() {
  const { t } = useI18n();
  const { records, settings } = useApp();
  const [msg, setMsg] = useState("");
  const d = useMemo(() => computeDashboard(records, pilotKebeles), [records]);
  const na = t("notAvailable");

  const kpis: [string, string][] = [
    [String(d.tests), t("kpiTested")],
    [fmtPct(d.acidicShare, na), t("kpiAcidic")],
    [fmtPct(d.matchedShare, na), t("kpiMatched")],
    [fmtPct(d.limeUptakeShare, na), t("kpiLimeUptake")],
    [fmtNum(d.limeAdvisedQt, 1), t("kpiLimeAdvised")],
    [String(d.labSamples), t("kpiLab")],
  ];
  const maxQt = Math.max(1, ...d.byKebele.map((k) => k.advisedQt));
  const maxReason = Math.max(1, ...d.reasons.map((r) => r.count));
  const reasonLabel = (code: string) => (isReason(code) ? t(REASON_KEY[code]) : code);
  const copySummary = async () => {
    const ok = await copyText(dashboardText(d, t, settings.counterName));
    setMsg(t(ok ? "summaryCopied" : "copyFailed"));
  };

  return (
    <>
      <ScreenTitle>{t("dashTitle")}</ScreenTitle>
      <p className="subhead">
        {d.tests
          ? t(d.includesSample ? "dashNoteSample" : "dashNote", { n: d.tests })
          : t("dashEmpty")}{" "}
        {d.includesSample && <SampleTag />}
      </p>
      <div className="kpis">
        {kpis.map(([v, l]) => (
          <div className="kpi" key={l}>
            <div className="n">{v}</div>
            <div className="l">{l}</div>
          </div>
        ))}
      </div>

      <section className="hb" aria-labelledby="kb-h">
        <h3 id="kb-h">
          {t("limeByKebele")} <SampleTag />
        </h3>
        <p className="legend">
          <span style={{ ["--sw" as string]: "var(--bar-advised)" }}>{t("advised")}</span>
          <span style={{ ["--sw" as string]: "var(--bar-bought)" }}>{t("bought")}</span>
        </p>
        {d.byKebele.map((k) => (
          <div className="kgroup" key={k.kebele}>
            <b>{k.kebele}</b>
            <Bar label={t("advised")} value={k.advisedQt} max={maxQt} color="var(--bar-advised)" />
            <Bar label={t("bought")} value={k.boughtQt} max={maxQt} color="var(--bar-bought)" />
          </div>
        ))}
      </section>

      <section className="hb" aria-labelledby="rs-h">
        <h3 id="rs-h">{t("reasonsTitle")}</h3>
        {d.reasons.length ? (
          d.reasons.map((r) => (
            <Bar
              key={r.reason}
              label={reasonLabel(r.reason)}
              value={r.count}
              max={maxReason}
              color="var(--bar-reason)"
              digits={0}
              wide
            />
          ))
        ) : (
          <p className="small">{t("reasonsEmpty")}</p>
        )}
      </section>
      <button className="btn" type="button" disabled={!d.tests} onClick={copySummary}>
        <Copy size={18} aria-hidden="true" />
        {t("copySummary")}
      </button>
      <p className="ok-msg" aria-live="polite">
        {msg && <CheckCircle size={16} weight="fill" aria-hidden="true" className="ico" />}
        {msg}
      </p>
    </>
  );
}

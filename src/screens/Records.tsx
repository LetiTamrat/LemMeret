import { useState } from "react";
import { cropById } from "../data";
import { isMatched } from "../engine";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import { fmtDate, fmtPh, fmtTime } from "../lib/format";
import { downloadBlob } from "../lib/browser";
import { csvFileName, recordsToCsv } from "../lib/csv";
import { useApp } from "../store/AppState";
import { ScreenTitle } from "./ScreenTitle";

export function Records() {
  const { t, name } = useI18n();
  const { records, loadSampleDay, clearRecords } = useApp();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const n = records.length;

  const run = async (f: () => Promise<void>) => {
    setBusy(true);
    try {
      await f();
    } finally {
      setBusy(false);
    }
  };

  const exportCsv = () => {
    downloadBlob(
      new Blob([recordsToCsv(records)], { type: "text/csv;charset=utf-8" }),
      csvFileName(),
    );
    setMsg(t("csvDone"));
  };

  const clear = () => {
    if (n && window.confirm(t("confirmClear", { n }))) void run(clearRecords);
  };

  return (
    <>
      <ScreenTitle>{t("recordsTitle")}</ScreenTitle>
      <p className="small" aria-live="polite">
        {n ? t(n === 1 ? "recordsOne" : "recordsOther", { n }) : t("recordsEmpty")}{" "}
        {t("recordsPrivacy")}
      </p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {records.map((r) => {
          const crop = cropById(r.crop);
          const m = isMatched(r);
          return (
            <li key={r.id}>
              <a
                className="rec"
                href={`#record/${encodeURIComponent(r.id)}`}
                aria-label={t("openRecord", { farmer: r.farmer })}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                <div>
                  <b>{r.farmer}</b> {r.sample && <SampleTag label={t("sampleRecord")} />}
                  <div className="small">
                    {r.kebele} · {crop ? name(crop.names) : r.crop} · pH {fmtPh(r.ph)} ·{" "}
                    {fmtDate(r.createdAt)} {fmtTime(r.createdAt)}
                  </div>
                </div>
                <span className={`pill ${m ? "ok" : "m"}`}>
                  {m ? `✓ ${t("matched")}` : t("notMatched")}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <button className="btn" type="button" disabled={!n} onClick={exportCsv}>
        {t("exportCsv")}
      </button>
      <p className="ok-msg" aria-live="polite">
        {msg}
      </p>
      <div className="btns2">
        <button
          className="btn alt"
          type="button"
          disabled={busy}
          onClick={() => run(loadSampleDay)}
        >
          {t("loadSample")}
        </button>
        <button className="btn alt" type="button" disabled={busy || !n} onClick={clear}>
          {t("clearRecords")}
        </button>
      </div>
    </>
  );
}

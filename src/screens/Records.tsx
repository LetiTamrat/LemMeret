import { Check, CheckCircle, DownloadSimple, Sparkle, Trash, Tray } from "@phosphor-icons/react";
import { useState } from "react";
import { cropById } from "../data";
import { isMatched } from "../engine";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import { downloadBlob } from "../lib/browser";
import { csvFileName, recordsToCsv } from "../lib/csv";
import { fmtDate, fmtPh, fmtTime } from "../lib/format";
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
      <p className="subhead" aria-live="polite">
        {n ? t(n === 1 ? "recordsOne" : "recordsOther", { n }) : null} {t("recordsPrivacy")}
      </p>
      {n === 0 ? (
        <div className="empty">
          <Tray size={28} aria-hidden="true" />
          <p>{t("recordsEmpty")}</p>
        </div>
      ) : (
        <ul className="reclist">
          {records.map((r) => {
            const crop = cropById(r.crop);
            const m = isMatched(r);
            return (
              <li key={r.id}>
                <a
                  className="rec"
                  href={`#record/${encodeURIComponent(r.id)}`}
                  aria-label={t("openRecord", { farmer: r.farmer })}
                >
                  <div>
                    <div className="name">
                      {r.farmer}
                      {r.sample && <SampleTag label={t("sampleRecord")} />}
                    </div>
                    <div className="meta">
                      {r.kebele} · {crop ? name(crop.names) : r.crop} · pH {fmtPh(r.ph)}
                      <br />
                      {fmtDate(r.createdAt)}, {fmtTime(r.createdAt)}
                    </div>
                  </div>
                  {m ? (
                    <span className="badge ok">
                      <Check size={14} weight="bold" aria-hidden="true" />
                      {t("matched")}
                    </span>
                  ) : (
                    <span className="badge">{t("notMatched")}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      )}
      <button className="btn" type="button" disabled={!n} onClick={exportCsv}>
        <DownloadSimple size={18} aria-hidden="true" />
        {t("exportCsv")}
      </button>
      <p className="ok-msg" aria-live="polite">
        {msg && <CheckCircle size={16} weight="fill" aria-hidden="true" className="ico" />}
        {msg}
      </p>
      <div className="btns2">
        <button
          className="btn alt"
          type="button"
          disabled={busy}
          onClick={() => run(loadSampleDay)}
        >
          <Sparkle size={18} aria-hidden="true" />
          {t("loadSample")}
        </button>
        <button className="btn alt" type="button" disabled={busy || !n} onClick={clear}>
          <Trash size={18} aria-hidden="true" />
          {t("clearRecords")}
        </button>
      </div>
    </>
  );
}

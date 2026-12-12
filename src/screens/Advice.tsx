import { ArrowLeft, Check, CheckCircle, Plus, WarningCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { productById, type ProductId } from "../data";
import { missingPurchases, needsReason, type Bought, type SoilRecord } from "../engine";
import { useI18n } from "../i18n";
import { REASONS, REASON_KEY } from "../lib/reasons";
import { useApp } from "../store/AppState";
import { AdviceCard } from "./AdviceCard";
import { CardActions } from "./CardActions";
import { PrintCard } from "../components/PrintCard";
import { ScreenTitle } from "./ScreenTitle";

const CHOICES: { v: Bought; key: "boughtFull" | "boughtPart" | "boughtNone" }[] = [
  { v: "full", key: "boughtFull" },
  { v: "part", key: "boughtPart" },
  { v: "none", key: "boughtNone" },
];

export function Advice({
  record,
  isSaved,
  onSaved,
  onNew,
  onBack,
}: {
  record: SoilRecord | null;
  isSaved: boolean;
  onSaved: (r: SoilRecord) => void;
  onNew?: () => void;
  onBack?: () => void;
}) {
  const { t, name } = useI18n();
  const { saveRecord } = useApp();
  const [bought, setBought] = useState<Partial<Record<ProductId, Bought>>>(record?.bought ?? {});
  const [reason, setReason] = useState(record?.reason ?? "");
  const [err, setErr] = useState("");
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!record) {
    return (
      <>
        <ScreenTitle>{t("newTestTitle")}</ScreenTitle>
        <p>{t("noTestYet")}</p>
        <a className="btn" href="#test">
          {t("newTest")}
        </a>
      </>
    );
  }

  const mark = (k: ProductId, v: Bought) => {
    setBought({ ...bought, [k]: v });
    setDirty(true);
    setErr("");
  };

  const showReason = needsReason(bought);

  const save = async () => {
    if (missingPurchases(record.advice.items, bought).length) return setErr(t("errMarkAll"));
    if (showReason && !reason) return setErr(t("errReason"));
    setErr("");
    setBusy(true);
    const next: SoilRecord = { ...record, bought, reason: showReason ? reason : "" };
    try {
      await saveRecord(next);
      setDirty(false);
      onSaved(next);
    } finally {
      setBusy(false);
    }
  };

  const savedNow = isSaved && !dirty;

  return (
    <>
      <ScreenTitle>{t("adviceFor", { farmer: record.farmer })}</ScreenTitle>
      <AdviceCard r={record} />
      <CardActions record={record} />
      <PrintCard r={record} bought={bought} reason={showReason ? reason : ""} />
      <section className="buy" aria-labelledby="buy-h">
        <h3 id="buy-h">{t("whatBought")}</h3>
        {record.advice.items.map((it) => {
          const pn = name(productById(it.product).names);
          return (
            <div className="brow" key={it.product}>
              <span>{pn}</span>
              <div className="segment" role="group" aria-label={t("boughtGroup", { product: pn })}>
                {CHOICES.map((c) => (
                  <button
                    key={c.v}
                    type="button"
                    aria-pressed={bought[it.product] === c.v}
                    onClick={() => mark(it.product, c.v)}
                  >
                    {bought[it.product] === c.v && (
                      <Check size={16} weight="bold" aria-hidden="true" className="ico" />
                    )}
                    {t(c.key)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        {showReason && (
          <div className="field">
            <label className="f" htmlFor="reason">
              {t("reasonLabel")}
            </label>
            <select
              id="reason"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setDirty(true);
                setErr("");
              }}
            >
              <option value="">{t("reasonChoose")}</option>
              {REASONS.map((code) => (
                <option key={code} value={code}>
                  {t(REASON_KEY[code])}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="err" role="alert">
          {err && <WarningCircle size={16} weight="fill" aria-hidden="true" className="ico" />}
          {err}
        </div>
        <div aria-live="polite">
          {savedNow && (
            <p className="ok-msg">
              <CheckCircle size={16} weight="fill" aria-hidden="true" className="ico" />
              {t("savedNote")}
            </p>
          )}
        </div>
        <button className="btn" type="button" onClick={save} disabled={busy || savedNow}>
          {savedNow && <Check size={18} weight="bold" aria-hidden="true" />}
          {savedNow ? t("saved") : isSaved ? t("saveChanges") : t("saveRecord")}
        </button>
        {onNew && (
          <button className="btn alt" type="button" onClick={onNew}>
            <Plus size={18} aria-hidden="true" />
            {t("newTest")}
          </button>
        )}
        {onBack && (
          <button className="btn alt" type="button" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" />
            {t("backToRecords")}
          </button>
        )}
      </section>
    </>
  );
}

import { ArrowCounterClockwise, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { products, type ProductId } from "../data";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import type { StringKey } from "../i18n/en";
import { useApp } from "../store/AppState";
import { RANGES, checkSetting, type AppSettings } from "../store/settings";
import { ScreenTitle } from "./ScreenTitle";

type NumKey = keyof typeof RANGES;

function NumField({
  k,
  label,
  step,
  tag,
}: {
  k: NumKey;
  label: StringKey;
  step: number;
  tag: "sample" | "confirm";
}) {
  const { t } = useI18n();
  const { settings, setOverride } = useApp();
  const current = settings[k] as number | null;
  const [text, setText] = useState(current == null ? "" : String(current));
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  const r = RANGES[k];

  const commit = () => {
    const v = Number(text.replace(",", "."));
    if (text.trim() === "" || String(current) === text) return;
    const e = checkSetting(k, v, settings as AppSettings);
    if (e) {
      setErr(t(e, { min: r.min, max: r.max }));
      setOk(false);
      return;
    }
    setErr("");
    setOk(true);
    void setOverride({ [k]: k === "labEveryNth" ? Math.round(v) : v });
  };

  return (
    <div className="field">
      <label className="f" htmlFor={`s-${k}`}>
        {t(label)} {tag === "sample" ? <SampleTag /> : <SampleTag label={t("toConfirm")} />}
      </label>
      <input
        type="number"
        id={`s-${k}`}
        step={step}
        min={r.min}
        max={r.max}
        inputMode="decimal"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setOk(false);
        }}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `s-${k}-err` : undefined}
      />
      <div aria-live="polite">
        {err && (
          <div className="err" id={`s-${k}-err`}>
            <WarningCircle size={16} weight="fill" aria-hidden="true" className="ico" />
            {err}
          </div>
        )}
        {ok && (
          <div className="ok-msg">
            <CheckCircle size={16} weight="fill" aria-hidden="true" className="ico" />
            {t("settingSaved")}
          </div>
        )}
      </div>
    </div>
  );
}

export function Settings() {
  const { t, name } = useI18n();
  const { settings, setOverride, resetSettings } = useApp();
  const [counter, setCounter] = useState(settings.counterName);
  const [version, setVersion] = useState(0);

  const restore = async () => {
    if (!window.confirm(t("confirmRestore"))) return;
    await resetSettings();
    setVersion((v) => v + 1);
  };

  return (
    <>
      <ScreenTitle>{t("settingsTitle")}</ScreenTitle>
      <p className="subhead">{t("settingsLead")}</p>
      {/* key forces the fields to re-read their values after Restore defaults */}
      <div key={version}>
        <section className="group" aria-labelledby="g-lime">
          <h3 id="g-lime">{t("settingsGroupLime")}</h3>
          <NumField k="cutoffPh" label="setCutoff" step={0.1} tag="confirm" />
          <NumField k="lowerLimitPh" label="setLowerLimit" step={0.1} tag="confirm" />
          <NumField k="timadToHa" label="setTimad" step={0.01} tag="confirm" />
          <p className="eqnote">{t("equationNote")}</p>
        </section>
        <section className="group" aria-labelledby="g-counter">
          <h3 id="g-counter">{t("settingsGroupCounter")}</h3>
          <div className="field">
            <label className="f" htmlFor="s-counter">
              {t("counterName")}
            </label>
            <input
              type="text"
              id="s-counter"
              value={counter}
              onChange={(e) => setCounter(e.target.value)}
              onBlur={() => counter.trim() && void setOverride({ counterName: counter.trim() })}
            />
          </div>
          <NumField k="limePriceBirr" label="setLimePrice" step={10} tag="sample" />
          <NumField k="labEveryNth" label="setLabNth" step={1} tag="sample" />
          <fieldset>
            <legend className="f">
              {t("inStock")} <SampleTag />
            </legend>
            {products.map((p) => (
              <label className="check" key={p.id}>
                <input
                  type="checkbox"
                  checked={settings.stock[p.id]}
                  onChange={(e) =>
                    void setOverride({ stock: { [p.id as ProductId]: e.target.checked } })
                  }
                />
                {name(p.names)}
              </label>
            ))}
          </fieldset>
        </section>
      </div>
      <button className="btn alt" type="button" onClick={restore}>
        <ArrowCounterClockwise size={18} aria-hidden="true" />
        {t("restoreDefaults")}
      </button>
    </>
  );
}

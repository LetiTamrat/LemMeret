import { ArrowRight, WarningCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { crops, pilotKebeles } from "../data";
import { num, type FormState } from "../lib/form";
import { LIMITS, validateTest, type PlotUnit, type TestError, type TestInput } from "../engine";
import { PhScale } from "../components/PhScale";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import { useApp } from "../store/AppState";
import { ScreenTitle } from "./ScreenTitle";

export function NewTest({
  form,
  setForm,
  onSubmit,
}: {
  form: FormState;
  setForm: (f: FormState) => void;
  onSubmit: (t: TestInput) => void;
}) {
  const { t, name } = useI18n();
  const { settings } = useApp();
  const [errs, setErrs] = useState<TestError[]>([]);
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm({ ...form, [k]: v });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const input: TestInput = {
      farmer: form.farmer.trim(),
      phone: form.phone.trim(),
      kebele: form.kebele,
      crop: form.crop,
      size: num(form.size),
      unit: form.unit,
      ph: Math.round(num(form.ph) * 10) / 10,
    };
    const found = validateTest(input);
    setErrs(found);
    if (found.length) {
      document.getElementById(found[0])?.focus();
      return;
    }
    onSubmit(input);
  };

  const msg: Record<TestError, string> = {
    farmer: t("errFarmer"),
    size: t("errSize", { min: LIMITS.sizeMin, max: LIMITS.sizeMax }),
    ph: t("errPh"),
  };
  const phValue = num(form.ph);

  const errLine = (k: TestError) =>
    errs.includes(k) ? (
      <div className="err" id={`${k}-err`}>
        <WarningCircle size={16} weight="fill" aria-hidden="true" className="ico" />
        {msg[k]}
      </div>
    ) : null;
  const invalid = (k: TestError) => ({
    "aria-invalid": errs.includes(k) || undefined,
    "aria-describedby": errs.includes(k) ? `${k}-err` : undefined,
  });

  return (
    <>
      <ScreenTitle>{t("newTestTitle")}</ScreenTitle>
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label className="f" htmlFor="farmer">
            {t("farmerName")}
          </label>
          <input
            type="text"
            id="farmer"
            autoComplete="off"
            required
            value={form.farmer}
            onChange={(e) => set("farmer", e.target.value)}
            {...invalid("farmer")}
          />
          {errLine("farmer")}
        </div>
        <div className="row2 field">
          <div>
            <label className="f" htmlFor="phone">
              {t("phoneOptional")}
            </label>
            <input
              type="tel"
              id="phone"
              inputMode="tel"
              autoComplete="off"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </div>
          <div>
            <label className="f" htmlFor="kebele">
              {t("kebele")} <SampleTag />
            </label>
            <select id="kebele" value={form.kebele} onChange={(e) => set("kebele", e.target.value)}>
              {pilotKebeles.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="row2 field">
          <div>
            <label className="f" htmlFor="crop">
              {t("crop")}
            </label>
            <select id="crop" value={form.crop} onChange={(e) => set("crop", e.target.value)}>
              {crops.map((c) => (
                <option key={c.id} value={c.id}>
                  {name(c.names)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="f" htmlFor="size">
              {t("plotSize")}
            </label>
            <div className="sizebox">
              <input
                type="number"
                id="size"
                min={LIMITS.sizeMin}
                max={LIMITS.sizeMax}
                step="0.05"
                inputMode="decimal"
                value={form.size}
                onChange={(e) => set("size", e.target.value)}
                {...invalid("size")}
              />
              <select
                aria-label={t("plotUnit")}
                value={form.unit}
                onChange={(e) => set("unit", e.target.value as PlotUnit)}
              >
                <option value="timad">{t("unitTimad")}</option>
                <option value="ha">{t("unitHa")}</option>
              </select>
            </div>
          </div>
        </div>
        {errLine("size")}
        <div className="field">
          <label className="f" htmlFor="ph">
            {t("phReading")}
          </label>
          <input
            type="number"
            id="ph"
            min="3"
            max="10"
            step="0.1"
            inputMode="decimal"
            placeholder={t("phPlaceholder")}
            required
            value={form.ph}
            onChange={(e) => set("ph", e.target.value)}
            aria-invalid={errs.includes("ph") || undefined}
            aria-describedby={errs.includes("ph") ? "ph-err ph-help" : "ph-help"}
          />
          {errLine("ph")}
        </div>
        <div className="scale-wrap">
          <PhScale ph={Number.isFinite(phValue) ? phValue : null} cutoff={settings.cutoffPh} />
          <div className="ticks" aria-hidden="true">
            <span>{t("scaleVeryAcid")}</span>
            <span>{t("scaleNeutral")}</span>
            <span>10</span>
          </div>
        </div>
        <p className="small" id="ph-help" style={{ marginTop: 10 }}>
          {t("scaleCutoff", { cut: settings.cutoffPh.toFixed(1) })}. {t("calibrate")}
        </p>
        <button className="btn" type="submit" style={{ marginTop: 20 }}>
          {t("getAdvice")}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </form>
    </>
  );
}

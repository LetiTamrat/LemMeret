import {
  ArrowRight,
  Calculator,
  ChartBar,
  CheckCircle,
  ClipboardText,
  IdentificationCard,
  Info,
  LockSimple,
  Storefront,
  TestTube,
  Translate,
  WifiSlash,
} from "@phosphor-icons/react";
import { Mark } from "../components/Chrome";
import { useI18n } from "../i18n";
import { go } from "../router";
import { useApp } from "../store/AppState";

/** The page beside the app on wide screens, below it on phones. Hidden in the installed app. */
export function Pitch() {
  const { t } = useI18n();
  const { settings } = useApp();

  const startTest = () => {
    go("#test");
    const el = document.getElementById("farmer");
    el?.scrollIntoView({ block: "center" });
    el?.focus({ preventScroll: true });
  };

  const steps = [
    { Icon: TestTube, title: t("introStep1"), text: t("introStep1Text") },
    { Icon: Calculator, title: t("introStep2"), text: t("introStep2Text") },
    { Icon: Storefront, title: t("introStep3"), text: t("introStep3Text") },
    { Icon: ClipboardText, title: t("introStep4"), text: t("introStep4Text") },
  ];
  const feats = [
    { Icon: WifiSlash, title: t("featOffline"), text: t("featOfflineText") },
    { Icon: Translate, title: t("featLang"), text: t("featLangText") },
    { Icon: LockSimple, title: t("featPrivacy"), text: t("featPrivacyText") },
    { Icon: IdentificationCard, title: t("featCard"), text: t("featCardText") },
  ];

  return (
    <aside className="pitch" aria-labelledby="pitch-h">
      <div className="brandrow">
        <Mark size={32} />
        LemMeret <span className="et">ለም መሬት</span>
      </div>

      <section className="hero">
        <span className="eyebrow">{t("introTag")}</span>
        <h1 id="pitch-h">{t("introTitle")}</h1>
        <p className="lead">{t("introLead")}</p>
        <div className="ctas">
          <button className="btn" type="button" onClick={startTest}>
            {t("ctaStart")}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <a className="btn alt" href="#dash">
            <ChartBar size={18} aria-hidden="true" />
            {t("ctaDash")}
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <h2 id="how-h">{t("howTitle")}</h2>
        <ol className="steps">
          {steps.map(({ Icon, title, text }) => (
            <li key={title}>
              <span className="si">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="trace-h">
        <h2 id="trace-h">{t("traceTitle")}</h2>
        <p className="lead">{t("traceLead")}</p>
        <div className="trace">
          <div className="eq">
            <small>{t("traceEqLabel")}</small>
            11.1 × pH² − 133.2 × pH + 401.3
          </div>
          <ul>
            <li>
              <CheckCircle size={18} weight="fill" aria-hidden="true" className="ico" />
              {t("traceCut", { cut: settings.cutoffPh.toFixed(1) })}
            </li>
            <li>
              <CheckCircle size={18} weight="fill" aria-hidden="true" className="ico" />
              {t("traceCheck")}
            </li>
            <li>
              <CheckCircle size={18} weight="fill" aria-hidden="true" className="ico" />
              {t("traceRefer", { low: settings.lowerLimitPh.toFixed(1) })}
            </li>
            <li>
              <CheckCircle size={18} weight="fill" aria-hidden="true" className="ico" />
              {t("traceLab", { n: settings.labEveryNth })}
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="feat-h">
        <h2 id="feat-h">{t("counterTitle")}</h2>
        <div className="feats">
          {feats.map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon size={22} aria-hidden="true" />
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="callout">
          <Info size={18} aria-hidden="true" className="ico" />
          <span>{t("introNote")}</span>
        </p>
      </section>

      <footer>{t("aboutProgramme")}</footer>
    </aside>
  );
}

import { Info } from "@phosphor-icons/react";
import { useI18n } from "../i18n";
import { ScreenTitle } from "./ScreenTitle";

export function About() {
  const { t } = useI18n();
  return (
    <div className="about">
      <ScreenTitle>{t("aboutTitle")}</ScreenTitle>
      <p style={{ marginTop: 10 }}>{t("aboutLead")}</p>
      <h3>{t("aboutHowTitle")}</h3>
      <ol>
        <li>{t("aboutHow1")}</li>
        <li>{t("aboutHow2")}</li>
        <li>{t("aboutHow3")}</li>
        <li>{t("aboutHow4")}</li>
        <li>{t("aboutHow5")}</li>
      </ol>
      <h3>{t("aboutSampleTitle")}</h3>
      <p className="callout">
        <Info size={18} aria-hidden="true" className="ico" />
        <span>{t("aboutSampleText")}</span>
      </p>
      <h3>{t("aboutPartnerTitle")}</h3>
      <p>{t("aboutPartnerText")}</p>
      <h3>{t("aboutMeterTitle")}</h3>
      <p>{t("aboutMeterText")}</p>
      <h3>{t("aboutPrivacyTitle")}</h3>
      <p>{t("aboutPrivacyText")}</p>
      <p className="small" style={{ marginTop: 24 }}>
        {t("aboutProgramme")} {t("version", { v: __APP_VERSION__ })}
      </p>
    </div>
  );
}

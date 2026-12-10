import { useI18n } from "../i18n";

/** Small dashed tag that marks a sample value. */
export function SampleTag({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <span className="stag" title={t("sampleTitle")}>
      {label ?? t("sample")}
    </span>
  );
}

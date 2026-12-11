import { useI18n } from "../i18n";

/** Badge that marks a sample value. */
export function SampleTag({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <span className="badge sample" title={t("sampleTitle")}>
      {label ?? t("sample")}
    </span>
  );
}

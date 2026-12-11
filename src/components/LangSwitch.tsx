import type { Lang } from "../data";
import { LANG_NAMES, useI18n } from "../i18n";
import { useApp } from "../store/AppState";

const ORDER: Lang[] = ["en", "am", "om"];

/** English / Amharic / Afaan Oromo switch, remembered on this phone. */
export function LangSwitch() {
  const { t, lang } = useI18n();
  const { setOverride } = useApp();
  return (
    <div className="langbar">
      <div className="segment" role="group" aria-label={t("language")}>
        {ORDER.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            className={l === "am" ? "et" : undefined}
            aria-pressed={lang === l}
            onClick={() => void setOverride({ lang: l })}
          >
            {LANG_NAMES[l]}
          </button>
        ))}
      </div>
    </div>
  );
}

import { defaults } from "../data";
import { useI18n } from "../i18n";
import { useApp } from "../store/AppState";
import type { Route } from "../router";
import { LangSwitch } from "./LangSwitch";
import { SampleTag } from "./SampleTag";

export function TopBar({ route }: { route: Route }) {
  const { t } = useI18n();
  const { settings } = useApp();
  const isSampleName = settings.counterName === defaults.counterName;
  return (
    <header className="top">
      <div className="bar">
        <div className="brand">
          <b>{t("appName")}</b>
          <br />
          <small className="et">ለም መሬት · {t("appTagline")}</small>
        </div>
        <div className="right">
          <small className="counter">
            <span>{settings.counterName}</span>
            {isSampleName && <SampleTag />}
          </small>
          <a
            className="iconbtn"
            href="#about"
            aria-current={route.name === "about" ? "page" : undefined}
          >
            {t("about")}
          </a>
        </div>
      </div>
      <LangSwitch />
    </header>
  );
}

const TABS = [
  { name: "test", key: "tabTest" },
  { name: "records", key: "tabRecords" },
  { name: "dash", key: "tabDash" },
  { name: "set", key: "tabSettings" },
] as const;

export function Tabs({ route }: { route: Route }) {
  const { t } = useI18n();
  const activeTab =
    route.name === "advice" ? "test" : route.name === "record" ? "records" : route.name;
  return (
    <nav className="tabs" aria-label={t("navLabel")}>
      {TABS.map((tab) => (
        <a
          key={tab.name}
          href={`#${tab.name}`}
          aria-current={activeTab === tab.name ? "page" : undefined}
        >
          {t(tab.key)}
        </a>
      ))}
    </nav>
  );
}

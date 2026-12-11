import { ChartBar, GearSix, Info, ListBullets, Plant, TestTube } from "@phosphor-icons/react";
import { defaults } from "../data";
import { useI18n } from "../i18n";
import { useApp } from "../store/AppState";
import type { Route } from "../router";
import { LangSwitch } from "./LangSwitch";
import { SampleTag } from "./SampleTag";

/** LemMeret mark: the Phosphor plant glyph on the brand green. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
      <Plant weight="fill" size={Math.round(size * 0.62)} />
    </span>
  );
}

export function TopBar({ route }: { route: Route }) {
  const { t } = useI18n();
  const { settings } = useApp();
  const isSampleName = settings.counterName === defaults.counterName;
  return (
    <header className="top">
      <div className="bar">
        <div className="brand">
          <Mark />
          <div>
            <b>{t("appName")}</b>
            <small className="et">ለም መሬት</small>
          </div>
        </div>
        <div className="right">
          <span className="counter">
            <span>{settings.counterName}</span>
            {isSampleName && <SampleTag />}
          </span>
          <a
            className="iconbtn"
            href="#about"
            aria-label={t("about")}
            title={t("about")}
            aria-current={route.name === "about" ? "page" : undefined}
          >
            <Info size={22} />
          </a>
        </div>
      </div>
      <LangSwitch />
    </header>
  );
}

const TABS = [
  { name: "test", key: "tabTest", Icon: TestTube },
  { name: "records", key: "tabRecords", Icon: ListBullets },
  { name: "dash", key: "tabDash", Icon: ChartBar },
  { name: "set", key: "tabSettings", Icon: GearSix },
] as const;

export function Tabs({ route }: { route: Route }) {
  const { t } = useI18n();
  const activeTab =
    route.name === "advice" ? "test" : route.name === "record" ? "records" : route.name;
  return (
    <nav className="tabs" aria-label={t("navLabel")}>
      {TABS.map(({ name, key, Icon }) => {
        const active = activeTab === name;
        return (
          <a key={name} href={`#${name}`} aria-current={active ? "page" : undefined}>
            <Icon size={22} weight={active ? "fill" : "regular"} aria-hidden="true" />
            {t(key)}
          </a>
        );
      })}
    </nav>
  );
}

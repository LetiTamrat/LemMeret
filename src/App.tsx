import { useEffect, useState } from "react";
import { advise, type SoilRecord, type TestInput } from "./engine";
import { TopBar, Tabs } from "./components/Chrome";
import { I18nProvider, useI18n } from "./i18n";
import { go, useRoute, type Route } from "./router";
import { About } from "./screens/About";
import { Advice } from "./screens/Advice";
import { Dashboard } from "./screens/Dashboard";
import { emptyForm, type FormState } from "./lib/form";
import { NewTest } from "./screens/NewTest";
import { Records } from "./screens/Records";
import { Settings } from "./screens/Settings";
import { AppStateProvider, useApp } from "./store/AppState";

function Intro() {
  const { t } = useI18n();
  return (
    <section className="intro">
      <span className="tag">{t("introTag")}</span>
      <h1>{t("introTitle")}</h1>
      <p>{t("introLead")}</p>
      <ol>
        <li>
          <b>{t("introStep1")}</b> {t("introStep1Text")}
        </li>
        <li>
          <b>{t("introStep2")}</b> {t("introStep2Text")}
        </li>
        <li>
          <b>{t("introStep3")}</b> {t("introStep3Text")}
        </li>
        <li>
          <b>{t("introStep4")}</b> {t("introStep4Text")}
        </li>
      </ol>
      <p className="note">{t("introNote")}</p>
    </section>
  );
}

function Screens({ route }: { route: Route }) {
  const { t } = useI18n();
  const { ready, records, settings } = useApp();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [draft, setDraft] = useState<SoilRecord | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);

  const submit = (input: TestInput) => {
    const now = new Date();
    setDraft({
      id: String(now.getTime()),
      createdAt: now.toISOString(),
      ...input,
      advice: advise(input, settings, records.length + 1),
      bought: {},
      reason: "",
    });
    setDraftSaved(false);
    go("#advice");
  };

  const startNew = () => {
    setDraft(null);
    setDraftSaved(false);
    setForm(emptyForm());
    go("#test");
  };

  if (!ready) return <p>{t("loading")}</p>;

  switch (route.name) {
    case "test":
      return <NewTest form={form} setForm={setForm} onSubmit={submit} />;
    case "advice":
      return (
        <Advice
          key={draft?.id ?? "none"}
          record={draft}
          isSaved={draftSaved}
          onSaved={(r) => {
            setDraft(r);
            setDraftSaved(true);
          }}
          onNew={startNew}
        />
      );
    case "record": {
      const r = records.find((x) => x.id === route.id) ?? null;
      return (
        <Advice
          key={route.id}
          record={r}
          isSaved
          onSaved={() => {}}
          onBack={() => go("#records")}
        />
      );
    }
    case "records":
      return <Records />;
    case "dash":
      return <Dashboard />;
    case "set":
      return <Settings />;
    case "about":
      return <About />;
  }
}

function Shell() {
  const route = useRoute();
  const { storageError, settings } = useApp();
  const { t } = useI18n();

  useEffect(() => {
    document.documentElement.lang = settings.lang;
    window.scrollTo(0, 0);
  }, [route, settings.lang]);

  return (
    <div className="wrap">
      <Intro />
      <div className="app" aria-label={t("appName")}>
        <TopBar route={route} />
        {storageError && (
          <p className="banner" role="alert">
            Storage is not available in this browser. Records cannot be saved.
          </p>
        )}
        <main className="view">
          <Screens route={route} />
        </main>
        <Tabs route={route} />
      </div>
    </div>
  );
}

function WithLang() {
  const { settings } = useApp();
  return (
    <I18nProvider lang={settings.lang}>
      <Shell />
    </I18nProvider>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <WithLang />
    </AppStateProvider>
  );
}

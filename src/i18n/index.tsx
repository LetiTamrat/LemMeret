import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Lang, Names } from "../data";
import { en, type StringKey, type Strings } from "./en";

const tables: Partial<Record<Lang, Partial<Strings>>> = { en };

export type Vars = Record<string, string | number>;
export type TFn = (key: StringKey, vars?: Vars) => string;

// eslint-disable-next-line react-refresh/only-export-components
export function makeT(lang: Lang): TFn {
  const table = tables[lang] ?? {};
  return (key, vars) => {
    const s = table[key] ?? en[key];
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
  };
}

interface I18n {
  lang: Lang;
  t: TFn;
  /** Pick the name in the current language from a { en, am, om } object. */
  name: (n: Names) => string;
}

const Ctx = createContext<I18n>({ lang: "en", t: makeT("en"), name: (n) => n.en });

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<I18n>(() => ({ lang, t: makeT(lang), name: (n) => n[lang] }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => useContext(Ctx);

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SoilRecord } from "../engine";
import { makeSampleDay } from "../lib/sampleDay";
import * as db from "./db";
import { mergeSettings, type AppSettings, type Overrides } from "./settings";

interface AppState {
  ready: boolean;
  storageError: boolean;
  records: SoilRecord[];
  settings: AppSettings;
  overrides: Overrides;
  saveRecord: (r: SoilRecord) => Promise<void>;
  loadSampleDay: () => Promise<void>;
  clearRecords: () => Promise<void>;
  setOverride: (patch: Overrides) => Promise<void>;
  resetSettings: () => Promise<void>;
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [records, setRecords] = useState<SoilRecord[]>([]);
  const [overrides, setOverrides] = useState<Overrides>({});
  const settings = useMemo(() => mergeSettings(overrides), [overrides]);

  useEffect(() => {
    let live = true;
    Promise.all([db.getRecords(), db.getOverrides()])
      .then(([rs, o]) => {
        if (!live) return;
        setRecords(rs);
        setOverrides(o);
      })
      .catch(() => live && setStorageError(true))
      .finally(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  const refresh = useCallback(async () => setRecords(await db.getRecords()), []);

  const saveRecord = useCallback(
    async (r: SoilRecord) => {
      await db.putRecord(r);
      await refresh();
    },
    [refresh],
  );

  const loadSampleDay = useCallback(async () => {
    await db.putRecords(makeSampleDay(settings, records.length));
    await refresh();
  }, [settings, records.length, refresh]);

  const clearRecords = useCallback(async () => {
    await db.clearRecords();
    await refresh();
  }, [refresh]);

  const setOverride = useCallback(
    async (patch: Overrides) => {
      const next: Overrides = {
        ...overrides,
        ...patch,
        stock: patch.stock ? { ...overrides.stock, ...patch.stock } : overrides.stock,
      };
      setOverrides(next);
      await db.saveOverrides(next);
    },
    [overrides],
  );

  const resetSettings = useCallback(async () => {
    const keep: Overrides = overrides.lang ? { lang: overrides.lang } : {};
    setOverrides(keep);
    await db.saveOverrides(keep);
  }, [overrides.lang]);

  const value = useMemo<AppState>(
    () => ({
      ready,
      storageError,
      records,
      settings,
      overrides,
      saveRecord,
      loadSampleDay,
      clearRecords,
      setOverride,
      resetSettings,
    }),
    [
      ready,
      storageError,
      records,
      settings,
      overrides,
      saveRecord,
      loadSampleDay,
      clearRecords,
      setOverride,
      resetSettings,
    ],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppStateProvider");
  return v;
}

// On-device storage in IndexedDB. Nothing here leaves the phone.
import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { SoilRecord } from "../engine";
import type { Overrides } from "./settings";

interface LemMeretDB extends DBSchema {
  records: { key: string; value: SoilRecord; indexes: { createdAt: string } };
  kv: { key: string; value: unknown };
}

const DB_NAME = "lemmeret";
const DB_VERSION = 1;
let dbp: Promise<IDBPDatabase<LemMeretDB>> | null = null;

function db() {
  dbp ??= openDB<LemMeretDB>(DB_NAME, DB_VERSION, {
    upgrade(d) {
      const rs = d.createObjectStore("records", { keyPath: "id" });
      rs.createIndex("createdAt", "createdAt");
      d.createObjectStore("kv");
    },
  });
  return dbp;
}

/** All records, newest first. */
export async function getRecords(): Promise<SoilRecord[]> {
  const all = await (await db()).getAllFromIndex("records", "createdAt");
  return all.reverse();
}

/** Insert or update one record (same id never makes a duplicate). */
export async function putRecord(r: SoilRecord): Promise<void> {
  await (await db()).put("records", r);
}

export async function putRecords(rs: SoilRecord[]): Promise<void> {
  const tx = (await db()).transaction("records", "readwrite");
  await Promise.all([...rs.map((r) => tx.store.put(r)), tx.done]);
}

export async function clearRecords(): Promise<void> {
  await (await db()).clear("records");
}

export async function getOverrides(): Promise<Overrides> {
  return ((await (await db()).get("kv", "settings")) as Overrides | undefined) ?? {};
}

export async function saveOverrides(o: Overrides): Promise<void> {
  await (await db()).put("kv", o, "settings");
}

/** For tests only. */
export async function _resetForTests(): Promise<void> {
  if (dbp) (await dbp).close();
  dbp = null;
  await new Promise<void>((res, rej) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = () => res();
    req.onerror = () => rej(req.error);
  });
}

import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import type { SoilRecord } from "../engine";
import {
  _resetForTests,
  clearRecords,
  getOverrides,
  getRecords,
  putRecord,
  putRecords,
  saveOverrides,
} from "./db";
import { checkSetting, mergeSettings } from "./settings";

const rec = (id: string, createdAt: string): SoilRecord => ({
  id,
  createdAt,
  farmer: "F",
  phone: "",
  kebele: "Kebele A",
  crop: "wheat",
  size: 1,
  unit: "ha",
  ph: 5,
  advice: { ha: 1, status: "acid", calcPh: 5, referral: null, items: [], lab: false },
  bought: {},
  reason: "",
});

describe("IndexedDB storage", () => {
  beforeEach(_resetForTests);

  it("saves and lists records newest first", async () => {
    await putRecord(rec("1", "2026-12-10T08:00:00Z"));
    await putRecord(rec("2", "2026-12-10T09:00:00Z"));
    expect((await getRecords()).map((r) => r.id)).toEqual(["2", "1"]);
  });

  it("updates a record instead of duplicating it", async () => {
    await putRecord(rec("1", "2026-12-10T08:00:00Z"));
    await putRecord({ ...rec("1", "2026-12-10T08:00:00Z"), reason: "Price" });
    const all = await getRecords();
    expect(all).toHaveLength(1);
    expect(all[0].reason).toBe("Price");
  });

  it("saves many and clears all", async () => {
    await putRecords([rec("a", "2026-12-10T08:00:00Z"), rec("b", "2026-12-10T08:30:00Z")]);
    expect(await getRecords()).toHaveLength(2);
    await clearRecords();
    expect(await getRecords()).toHaveLength(0);
  });

  it("stores settings overrides", async () => {
    expect(await getOverrides()).toEqual({});
    await saveOverrides({ cutoffPh: 5.2 });
    expect(await getOverrides()).toEqual({ cutoffPh: 5.2 });
  });
});

describe("settings", () => {
  it("uses the data file defaults when nothing is changed", () => {
    const s = mergeSettings({});
    expect(s.cutoffPh).toBe(5.5);
    expect(s.lowerLimitPh).toBe(4.0);
    expect(s.timadToHa).toBe(0.25);
    expect(s.limePriceBirr).toBe(120);
    expect(s.equation).toEqual({ a: 11.1, b: -133.2, c: 401.3 });
  });

  it("applies valid overrides and ignores invalid ones", () => {
    const s = mergeSettings({ cutoffPh: 5.2, labEveryNth: 0, timadToHa: Number.NaN });
    expect(s.cutoffPh).toBe(5.2);
    expect(s.labEveryNth).toBe(5);
    expect(s.timadToHa).toBe(0.25);
  });

  it("keeps the referral pH below the cut-off", () => {
    const s = mergeSettings({ cutoffPh: 4.5, lowerLimitPh: 4.8 });
    expect(s.lowerLimitPh).toBeLessThan(s.cutoffPh);
  });

  it("checks a value before saving it", () => {
    const s = mergeSettings({});
    expect(checkSetting("cutoffPh", 7, s)).toBe("errRange");
    expect(checkSetting("lowerLimitPh", 4.9, mergeSettings({ cutoffPh: 4.8 }))).toBe(
      "errLowAboveCut",
    );
    expect(checkSetting("cutoffPh", 5.0, s)).toBeNull();
  });

  it("merges stock changes", () => {
    const s = mergeSettings({ stock: { lime: false } });
    expect(s.stock).toEqual({ lime: false, nps: true, urea: true });
  });
});

import { describe, expect, it } from "vitest";
import { computeDashboard, defaultSettings } from "../engine";
import { makeT } from "../i18n";
import { csvCell, csvFileName, recordsToCsv } from "./csv";
import { makeSampleDay } from "./sampleDay";
import { adviceText, dashboardText } from "./shareText";
import { advise, type SoilRecord } from "../engine";

// The em dash character, built from its code so this file never contains one.
const EM_DASH = String.fromCharCode(0x2014);

const S = defaultSettings();
const t = makeT("en");
const name = (n: { en: string }) => n.en;

function record(ph: number, extra: Partial<SoilRecord> = {}): SoilRecord {
  const input = {
    farmer: "Abebe Kebede",
    phone: "",
    kebele: "Kebele A",
    crop: "wheat",
    size: 4,
    unit: "timad" as const,
    ph,
  };
  return {
    id: "1765380012345",
    createdAt: "2026-12-10T08:05:00.000Z",
    ...input,
    advice: advise(input, S, 5),
    bought: { lime: "part", nps: "full", urea: "full" },
    reason: "price",
    ...extra,
  };
}

describe("advice as text", () => {
  it("lists the verdict, products and quantities", () => {
    const s = adviceText(record(4.5), t, name);
    expect(s).toContain("LemMeret advice card");
    expect(s).toContain("Abebe Kebede, Kebele A, Wheat, 4 timad (1.00 ha)");
    expect(s).toContain("Acidic soil, pH 4.5: needs lime");
    expect(s).toContain("- Agricultural lime: 27 quintals");
    expect(s).toContain("- NPS fertiliser: 2 bags (50 kg)");
    expect(s).toContain("Laboratory check: LM-12345");
  });

  it("always says the values are sample", () => {
    expect(adviceText(record(6.2), t, name)).toContain("Sample values");
  });

  it("includes the advisor referral below the tested range", () => {
    expect(adviceText(record(3.8), t, name)).toContain("Refer this plot to the EIAR advisor");
  });

  it("works in Amharic", () => {
    const s = adviceText(record(4.5), makeT("am"), (n) => (n as { am: string }).am);
    expect(s).toContain("27 ኩንታል");
    expect(s).toContain("ስንዴ");
  });

  it("never contains an em dash", () => {
    expect(adviceText(record(3.8), t, name)).not.toContain(EM_DASH);
  });
});

describe("dashboard summary", () => {
  const day = makeSampleDay(S, 0, new Date("2026-12-10T12:00:00"), 1000);
  const s = dashboardText(
    computeDashboard(day, ["Kebele A", "Kebele B", "Kebele C", "Kebele D"]),
    t,
    "Sample counter",
    new Date("2026-12-10T12:00:00"),
  );

  it("has the heading and the headline numbers", () => {
    expect(s.split("\n")[0]).toBe("LemMeret summary, Sample counter, 10 Dec 2026");
    expect(s).toContain("12 plots tested");
    expect(s).toMatch(/\d+% of plots acidic/);
  });

  it("says when sample records are included", () => {
    expect(s).toContain("Includes sample records.");
  });
});

describe("CSV export", () => {
  it("has a header and one row per record, with a BOM for Excel", () => {
    const csv = recordsToCsv([record(4.5), record(6.2, { id: "2" })]);
    expect(csv.startsWith("﻿id,date,time,farmer")).toBe(true);
    expect(csv.trim().split("\r\n")).toHaveLength(3);
  });

  it("writes the advice and purchase", () => {
    const row = recordsToCsv([record(4.5)])
      .split("\r\n")[1]
      .split(",");
    const header = recordsToCsv([]).replace("﻿", "").trim().split(",");
    const get = (col: string) => row[header.indexOf(col)];
    expect(get("lime_qt")).toBe("27");
    expect(get("nps_bags")).toBe("2");
    expect(get("plot_ha")).toBe("1");
    expect(get("lime_bought")).toBe("part");
    expect(get("lime_reason")).toBe("price");
    expect(get("matched")).toBe("no");
    expect(get("lab_code")).toBe("LM-12345");
    expect(get("sample_record")).toBe("no");
  });

  it("marks sample records", () => {
    const csv = recordsToCsv([record(4.5, { sample: true })]);
    expect(csv.trim().split("\r\n")[1].endsWith(",yes")).toBe(true);
  });

  it("quotes commas and quotes, and blocks spreadsheet formulas", () => {
    expect(csvCell('Abebe, "Abe"')).toBe('"Abebe, ""Abe"""');
    expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvCell("+251911000000")).toBe("'+251911000000");
    expect(csvCell(-1)).toBe("-1");
    expect(csvCell(null)).toBe("");
  });

  it("names the file by date", () => {
    expect(csvFileName(new Date("2026-12-10T12:00:00"))).toBe("lemmeret-records-2026-12-10.csv");
  });
});

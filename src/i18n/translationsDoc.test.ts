import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";
import { buildTranslationsDoc } from "./translationsDoc";

// The em dash character, built from its code so this file never contains one.
const EM_DASH = String.fromCharCode(0x2014);

const FILE = resolve(__dirname, "../../docs/TRANSLATIONS.md");

it("docs/TRANSLATIONS.md lists every current string (run npm run docs:translations)", () => {
  const doc = buildTranslationsDoc();
  if (process.env.UPDATE_DOCS) writeFileSync(FILE, doc);
  expect(existsSync(FILE)).toBe(true);
  expect(readFileSync(FILE, "utf8")).toBe(doc);
  expect(doc).not.toContain(EM_DASH);
});

// Builds docs/TRANSLATIONS.md, the checklist for native speaker review.
// Regenerate with: npm run docs:translations
import { crops, products } from "../data";
import { am } from "./am";
import { en, type StringKey } from "./en";
import { om } from "./om";

const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function buildTranslationsDoc(): string {
  const keys = Object.keys(en) as StringKey[];
  const out: string[] = [
    "# Translations: native speaker review",
    "",
    "Every Amharic and Afaan Oromo string in LemMeret, next to the English.",
    "",
    "**Status: all Amharic and Afaan Oromo text is a DRAFT and needs review by native speakers before the pilot.**",
    "Ideally the reviewers know farming words used around Welmera and Ejere.",
    "",
    "This file is generated from `src/i18n/en.ts`, `src/i18n/am.ts`, `src/i18n/om.ts` and `src/data/*.json`.",
    "Do not edit it by hand. To fix a string, edit those files, then run `npm run docs:translations`.",
    "",
    "## How to review",
    "",
    "1. Read each row. Tick the box (`[x]`) when the text is right, or write the better wording in a comment.",
    "2. Keep anything in curly brackets exactly as it is, for example `{farmer}` or `{n}`. The app fills these in.",
    "3. Keep these in Latin letters: EIAR, EABC, HaFAS, KAMA, pH, CSV, LemMeret.",
    "4. Use short, plain words a counter clerk and a farmer would use.",
    "",
    "## Points to check first",
    "",
    '- **Timad in Afaan Oromo:** the draft uses "timaadii". What do farmers around Welmera call it?',
    '- **Lime:** Amharic "ኖራ", Afaan Oromo "nooraa". Are these the words farmers use for agricultural lime? (Question 18 for Mohammed Yimam.)',
    '- **Acidic soil:** Amharic "አሲዳማ አፈር", Afaan Oromo "biyyoo asiidii". Is there a local word farmers know?',
    '- **Development agent:** Amharic "ልማት ሰራተኛ", Afaan Oromo "hojjetaa misoomaa".',
    "- **Exchangeable aluminium** and **buffer solutions:** technical terms, check with EIAR staff.",
    '- **Sample** (demo data): Amharic "ናሙና", Afaan Oromo "Fakkeenya". The same word also means a soil sample. Is a clearer word needed?',
    '- **Bag:** Amharic "ከረጢት", Afaan Oromo "korojoo". Is "ጆንያ" or another word better for a 50 kg fertiliser bag?',
    '- **Gender:** some drafts refer to the farmer as "he" (for example Afaan Oromo "isaa"). Please suggest neutral wording where it reads naturally.',
    "",
    "## Crop and product names (`src/data`)",
    "",
    "| Item | English | Amharic | OK | Afaan Oromo | OK |",
    "| --- | --- | --- | --- | --- | --- |",
  ];
  for (const x of [...crops, ...products]) {
    out.push(
      `| \`${x.id}\` | ${cell(x.names.en)} | ${cell(x.names.am)} | [ ] | ${cell(x.names.om)} | [ ] |`,
    );
  }
  out.push(
    "",
    "## Interface text (`src/i18n`)",
    "",
    `${keys.length} strings.`,
    "",
    "| Key | English | Amharic | OK | Afaan Oromo | OK |",
    "| --- | --- | --- | --- | --- | --- |",
  );
  for (const k of keys) {
    out.push(`| \`${k}\` | ${cell(en[k])} | ${cell(am[k])} | [ ] | ${cell(om[k])} | [ ] |`);
  }
  out.push("");
  return out.join("\n");
}

# LemMeret (ለም መሬት): project brief for Claude Code

Read this whole file before doing anything. It is the brief, the rules and the facts for this project.

## What LemMeret is

LemMeret is a soil advice tool for the cooperative counters where Ethiopian farmers buy fertiliser supplied by the Ethiopian Agricultural Business Corporation (EABC). It is our application to the **KAMA 2026 Round 1** innovation programme, **Challenge EABC 02: "Advice for every farmer's own soil"**.

- **The challenge question:** how can every farmer know what their own plot needs, and buy the right input for it?
- **Scope set by EABC:** start from the national soil map, add a test of the farmer's own plot, and give advice at the moment of purchase.
- **EABC's three pilot measures:**
  1. Farmer plots tested, at a cost the farmer or cooperative can afford
  2. Purchases that match the plot's needs, including lime on acidic plots
  3. Yields of advised farmers, against a control group
- **Technical partner:** the Ethiopian Institute of Agricultural Research (EIAR), Debre Zeit Agricultural Research Center. Technical advisor: Mohammed Yimam.

### How it works at the counter

1. A farmer brings a soil sample from their plot.
2. The counter clerk tests it with a handheld pH meter and enters the pH, kebele, crop and plot size.
3. LemMeret calculates the advice: lime (only below the pH cut-off) and the fertiliser for the crop, mapped to products in EABC's catalogue and in stock at that counter.
4. The farmer gets a picture-based advice card (Afaan Oromo, Amharic, English).
5. The clerk records what the farmer bought, and if lime was not fully bought, why.
6. Some samples are flagged for laboratory validation at EIAR (pH and exchangeable aluminium).
7. EABC sees a dashboard of tests, matched purchases, lime uptake and lime demand by kebele.

The user is the **counter clerk**, not the farmer. Design for a busy clerk on an Android phone with weak network.

## Hard rules

1. **Do not change the agronomy.** The lime equation, pH cut-off and fertiliser rates come from EIAR. Never invent or "improve" them. Anything not yet confirmed by EIAR is clearly marked **sample** in the UI and in code comments.
2. **Sample data is always labelled.** Fertiliser rates, prices, stock, kebele names and demo records are sample values until replaced with real data from EIAR and EABC. Every screen that shows them says so.
3. **No official logos or branding.** Do not use EABC, EIAR, KAMA or government logos. LemMeret has its own brand.
4. **Privacy.** Store only what is needed: farmer name, optional phone, kebele, crop, plot size, pH, advice and purchase. No ID numbers. Records stay on the device in this version, and the UI says so.
5. **No secrets in git.** No API keys or tokens in code. Use environment variables if any are ever needed.
6. **Writing style:** British spelling, short plain sentences, and **never use em dashes** anywhere in the UI, docs or code comments.
7. **Ask before** adding a paid service, a backend, a database, user accounts, or anything that sends data off the device.

## Verified facts (source of truth)

### Lime requirement equation (EIAR, research from Holetta Agricultural Research Center)

```
lime (quintals per hectare) = 11.1 × pH² − 133.2 × pH + 401.3
```

- Check value: at pH 4.5 the result is 26.7 quintals per hectare, about 2.67 tonnes, which matches the Holetta research figure. Write a unit test for this.
- **Only apply below the cut-off.** The equation is a curve with its lowest point near pH 6.0, and it rises again above that, which would wrongly recommend lime for neutral soils. Default cut-off: **pH 5.5** (to be confirmed by the EIAR advisor). At or above the cut-off: no lime.
- **Below the tested range:** default lower limit pH 4.0 (to be confirmed). Below it, calculate at the lower limit and show "refer this plot to the EIAR advisor".
- pH 7.5 and above: alkaline, no lime, refer to the development agent.
- Round lime up to the nearest 0.5 quintal for the plot.
- A handheld pH meter is a **screening** tool (EIAR's view). Exchangeable aluminium needs laboratory validation, so a share of samples goes to the lab.

### Units

- 1 quintal = 100 kg. Fertiliser is sold in 50 kg bags.
- Plot sizes may be in hectares or **timad**. Default: 1 timad ≈ 0.25 ha (approximate, to be confirmed locally). Keep this configurable.

### Pilot plan

- Pilot woreda: **Welmera** (near Holetta). Comparison woreda: **Ejere**. Other options suggested by EIAR: Dendi, Bako Tibe, Gobu Sayo, Kersa, Omo Nada.
- Pilot crops: likely wheat and barley (to be confirmed).

### Prices (for sample data only)

- Lime has sold for roughly 80 to 170 birr per quintal in different years and places. Default sample: 120 birr per quintal.
- Fertiliser now costs farmers several thousand birr per quintal.

## The reference prototype

`reference/prototype.html` is a working single-file prototype with the full flow: new test, advice card, purchase record, records list, dashboard and settings. **Match its behaviour, flow and look**, then improve it. Its lime engine has been tested: pH 4.5 on 1 ha gives 27 quintals; pH 3.8 is calculated at pH 4.0 with an advisor referral; pH 6.2 gives no lime.

## What to build

A **Progressive Web App** that installs on Android phones, works fully offline, and deploys to **Vercel**.

- **Stack:** Vite + React + TypeScript, `vite-plugin-pwa` for offline and install, IndexedDB (via `idb` or Dexie) for records, Vitest for tests. No backend in this version.
- **Data as config:** put agronomy and business data in JSON files under `src/data/`, so the real numbers from EIAR and EABC can replace the samples without touching code:
  - `lime.json`: equation coefficients, cut-off pH, lower limit, rounding
  - `recommendations.json`: fertiliser rates per crop (and later per kebele), with a `source` field and a `sample: true` flag
  - `products.json`: EABC products, bag sizes, prices, names in three languages
  - `kebeles.json`: kebele list for the pilot woredas
  - `settings.json`: lab sampling rate, timad to hectare factor
- **Screens:** New test, Advice card, Purchase record, Records, Dashboard, Settings, About (what LemMeret is, the sample-data notice, the EIAR partnership).
- **Languages:** interface in English, Amharic and Afaan Oromo with a switch. Put all text in translation files. Mark Amharic and Afaan Oromo strings as **needing native speaker review** in a `docs/TRANSLATIONS.md` checklist.
- **Advice card:** printable (print stylesheet) and shareable as an image or text, for SMS later.
- **Export:** records as CSV download, and a "copy summary" button.
- **Demo mode:** a "Load sample day" button that fills records labelled as sample, so the dashboard can be demoed.
- **Accessibility:** 44 px tap targets, visible focus, works by keyboard, colour is never the only signal, text at least 14 px.
- **Look (updated 11 December 2026, decided by the team):** a full rebrand replaced the prototype's look. The design is calm and precise in the spirit of notion.com and stripe.com: neutral zinc surfaces, one green accent `#15803d`, status colours only for soil status and sample labels, Geist and Geist Mono with Noto Sans Ethiopic (all bundled, no Google Fonts), Phosphor icons. The tokens and shape rules are at the top of `src/styles.css`. The prototype still defines the behaviour and flow.
- **No AI (decided by the team):** amounts come only from the EIAR equation and fixed rates. The pitch presents this as advice that traces back to research.

## Tests that must pass

- Lime: pH 4.5 → 26.7 qt/ha; pH 5.5 or above → no lime; pH 3.8 → calculated at 4.0 with referral; pH 7.5 or above → alkaline referral; plot-size conversion for ha and timad; rounding up to 0.5 qt.
- Fertiliser bags for a plot from the kg/ha rate.
- Purchase matching: matched only when every advised item is bought in full.
- Dashboard numbers from a fixed set of records.

## Deploying to Vercel

1. The user runs `npm i -g vercel` and `vercel login` themselves (never handle their password).
2. Build with `npm run build`, then `vercel --prod`.
3. Confirm the deployed site loads, installs as an app, and works offline (reload with network off).
4. Report the production URL.

## Working style

- Before each phase, show a short plan and wait for approval.
- Small commits with clear messages.
- When something about the agronomy or EABC's data is unclear, stop and ask. Do not guess.
- Keep `docs/DATA_STATUS.md` up to date: which numbers are real, which are sample, and who will confirm them.

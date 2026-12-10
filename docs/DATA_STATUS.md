# Data status

Which numbers in LemMeret are real, which are sample, and who will confirm them.
All data lives in `src/data/`. Change the JSON there, not the code.

Last updated: 10 December 2026 (Phase 4).

## Status key

- **Confirmed**: from EIAR or another named source, in the brief's verified facts.
- **Default**: in the brief, but marked "to be confirmed".
- **Sample**: placeholder for the demo, copied from the prototype.

## Lime (`src/data/lime.json`)

| Value                                                  | Current     | Status                    | Who confirms                               |
| ------------------------------------------------------ | ----------- | ------------------------- | ------------------------------------------ |
| Lime equation: 11.1 × pH² − 133.2 × pH + 401.3 (qt/ha) | as shown    | Confirmed (EIAR, Holetta) | Mohammed Yimam, valid range and soils (Q1) |
| Lime only below pH (cut-off)                           | 5.5         | Default                   | Mohammed Yimam (Q2)                        |
| Lower limit, refer to advisor below                    | 4.0         | Default                   | Mohammed Yimam (Q3)                        |
| Alkaline, refer to development agent at or above       | 7.5         | Confirmed (brief)         |                                            |
| Round lime up to                                       | 0.5 quintal | Confirmed (brief)         |                                            |
| Maximum lime per season, reapplication                 | not used    | Unknown                   | Mohammed Yimam (Q5)                        |

## Fertiliser (`src/data/recommendations.json`)

| Crop      | NPS kg/ha | Urea kg/ha | Status | Who confirms                       |
| --------- | --------- | ---------- | ------ | ---------------------------------- |
| Wheat     | 100       | 100        | Sample | Mohammed Yimam, EIAR or HaFAS (Q7) |
| Barley    | 100       | 50         | Sample | Mohammed Yimam (Q7)                |
| Teff      | 100       | 50         | Sample | Mohammed Yimam (Q7)                |
| Faba bean | 100       | 0          | Sample | Mohammed Yimam (Q7)                |

Whether the rate changes when lime is applied: unknown (Q8).

## Products and prices (`src/data/products.json`)

| Value                                    | Current              | Status                         | Who confirms                                |
| ---------------------------------------- | -------------------- | ------------------------------ | ------------------------------------------- |
| Products: lime, NPS, urea                | 3 products           | Sample                         | EABC blend catalogue                        |
| Fertiliser bag size                      | 50 kg                | Confirmed (brief)              |                                             |
| Lime sold per                            | quintal (100 kg)     | Confirmed (brief)              |                                             |
| Lime price                               | 120 birr per quintal | Sample (brief range 80 to 170) | EABC, Mohammed Yimam (Q17)                  |
| NPS and urea prices                      | not set              | Unknown                        | EABC catalogue                              |
| Product names in Amharic and Afaan Oromo | from prototype       | Needs native speaker review    | Native speakers, see `docs/TRANSLATIONS.md` |

## Kebeles (`src/data/kebeles.json`)

| Value             | Current           | Status            | Who confirms               |
| ----------------- | ----------------- | ----------------- | -------------------------- |
| Pilot woreda      | Welmera           | Confirmed (brief) |                            |
| Comparison woreda | Ejere             | Confirmed (brief) |                            |
| Pilot kebeles     | Kebele A, B, C, D | Sample            | Mohammed Yimam (Q13), EABC |

## Settings (`src/data/settings.json`)

| Value                          | Current                 | Status                  | Who confirms         |
| ------------------------------ | ----------------------- | ----------------------- | -------------------- |
| Hectares per timad             | 0.25                    | Default (approximate)   | Mohammed Yimam (Q16) |
| Send every Nth test to the lab | 5                       | Sample                  | Mohammed Yimam (Q11) |
| Also send to the lab below pH  | 5.0                     | Sample (from prototype) | Mohammed Yimam (Q11) |
| Fertiliser bag rounding        | nearest bag, at least 1 | Sample (from prototype) | Mohammed Yimam, EABC |
| Counter name                   | Sample counter          | Sample                  | EABC counter list    |
| Default stock                  | all in stock            | Sample                  | EABC stock data      |

## App rules taken from the prototype

These are not agronomy, but they shape the dashboard. Confirm them with EABC.

- A purchase is **matched** only when every advised item is bought in full.
- On the dashboard, lime marked **"Some"** counts as half the advised amount.
- Reasons for not buying lime: Price, Out of stock, Transport, Doubts the result, Will buy later, Other.

## Engine notes

- The engine in `src/engine/` gives the same advice as the prototype for every pH from 3.0 to 10.0, every crop, both units and plot sizes from 0.05 to 50 (checked by `src/engine/parity.test.ts`).
- One fix: the prototype rounded floating point noise up. For example, pH 5.0 on 7.5 ha needs exactly 96 qt (12.8 qt/ha), but the prototype showed 96.5. The engine shows 96. The equation, cut-off and rounding rule are unchanged.

## Demo records

The "Load sample day" records are always sample data and are labelled as such in the app.

## Translations

All Amharic and Afaan Oromo interface text is a draft written for the demo. It needs review by native speakers before the pilot. The checklist is `docs/TRANSLATIONS.md`.

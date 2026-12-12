// English interface text. Amharic and Afaan Oromo files follow the same keys (Phase 4).
// Use {name} for values filled in at run time. Never use em dashes.
export const en = {
  appName: "LemMeret",
  appTagline: "counter tool",
  sample: "Sample",
  sampleTitle: "Sample value for the demo, to be replaced with EIAR or EABC data",

  // Tabs and navigation
  tabTest: "New test",
  tabRecords: "Records",
  tabDash: "Dashboard",
  tabSettings: "Settings",
  about: "About",
  navLabel: "App sections",
  loading: "Loading...",

  // Intro beside the app on wide screens
  introTag: "KAMA 2026 · Challenge EABC 02",
  introTitle: "Soil advice at the cooperative counter",
  introLead:
    "A pH test, EIAR's lime equation and the right fertiliser, on a picture card the farmer keeps.",
  introStep1: "Test",
  introStep1Text: "Enter the pH reading, crop and plot size.",
  introStep2: "Advise",
  introStep2Text:
    "Lime from the EIAR lime requirement equation, used only below the pH cut-off, plus the fertiliser for the crop.",
  introStep3: "Sell",
  introStep3Text: "Products in stock at this counter, on a picture card the farmer keeps.",
  introStep4: "Record",
  introStep4Text: "What the farmer bought, and why not, for EABC's dashboard.",
  introNote:
    "Working pilot app. Fertiliser rates, prices, stock and kebele names are sample values for the demo, to be replaced with EIAR and HaFAS recommendations and EABC data in the pilot. The lime equation comes from EIAR. Records stay on this device only.",

  // New test
  newTestTitle: "New soil test",
  farmerName: "Farmer name",
  phoneOptional: "Phone (optional)",
  kebele: "Kebele",
  crop: "Crop",
  plotSize: "Plot size",
  unitTimad: "timad",
  unitHa: "ha",
  plotUnit: "Plot size unit",
  phReading: "pH reading from the meter",
  phPlaceholder: "e.g. 4.8",
  scaleVeryAcid: "3 · very acidic",
  scaleNeutral: "7 · neutral",
  scaleCutoff: "Dashed line: lime only below pH {cut}",
  calibrate: "Calibrate the meter with buffer solutions at the start of each day.",
  getAdvice: "Get advice",
  errFarmer: "Enter the farmer's name.",
  errSize: "Enter a plot size between {min} and {max}.",
  errPh:
    "Enter a pH reading between 3 and 10. If the meter shows something else, recalibrate and test again.",

  // Advice card
  adviceFor: "Advice for {farmer}",
  noTestYet: "No test yet. Start a new test.",
  cardTitle: "LemMeret advice card",
  verdictAcid: "Acidic soil, pH {ph}: needs lime",
  verdictOk: "pH {ph}: no lime needed",
  verdictAlk: "Alkaline soil, pH {ph}: no lime",
  quintals: "{n} quintals",
  bagsOne: "{n} bag (50 kg)",
  bagsOther: "{n} bags (50 kg)",
  limePerHa: "{rate} qt per hectare",
  limeCost: "about {cost} birr",
  limeHow: "spread and mix into the soil before planting",
  fertRate: "{rate} kg per hectare",
  notInStock: "Not in stock at this counter.",
  referAdvisor:
    "pH {ph} is below the tested range of the equation. Rate shown is for pH {calc}. Refer this plot to the EIAR advisor.",
  referAgent: "Alkaline soil: no lime. Refer to the development agent for advice.",
  labTitle: "Laboratory check:",
  labText:
    "keep half of this sample, label it {code} and send it to the EIAR laboratory for pH and exchangeable aluminium.",
  cardSampleNote:
    "Fertiliser rates and prices on this card are sample values for the demo, not yet confirmed by EIAR or EABC.",

  // Purchase
  whatBought: "What did the farmer buy?",
  boughtGroup: "{product} bought",
  boughtFull: "All",
  boughtPart: "Some",
  boughtNone: "None",
  reasonLabel: "Why was lime not fully bought?",
  reasonChoose: "Choose a reason",
  reasonPrice: "Price",
  reasonStock: "Out of stock",
  reasonTransport: "Transport",
  reasonDoubt: "Doubts the result",
  reasonLater: "Will buy later",
  reasonOther: "Other",
  errMarkAll: "Mark what the farmer bought for every item.",
  errReason: "Choose why lime was not fully bought.",
  saveRecord: "Save record",
  saveChanges: "Save changes",
  saved: "Saved",
  savedNote: "Saved on this device.",
  newTest: "New test",
  backToRecords: "Back to records",

  // Records
  recordsTitle: "Records",
  recordsOne: "{n} test saved on this device.",
  recordsOther: "{n} tests saved on this device.",
  recordsEmpty: "No records yet. Run a test, or load a sample day to see the dashboard.",
  recordsPrivacy: "Records stay on this phone. Nothing is sent anywhere.",
  matched: "Matched",
  notMatched: "Not matched",
  loadSample: "Load sample day",
  clearRecords: "Clear records",
  confirmClear: "Delete all {n} records from this device? This cannot be undone.",
  openRecord: "Open advice for {farmer}",
  sampleRecord: "sample record",

  // Dashboard
  dashTitle: "EABC dashboard",
  dashNote: "{n} tests. Partly bought lime counts as half the advised amount.",
  dashNoteSample:
    "{n} tests, including sample records. Partly bought lime counts as half the advised amount.",
  dashEmpty: "No records yet. Load a sample day from Records.",
  kpiTested: "plots tested",
  kpiAcidic: "of plots acidic",
  kpiMatched: "purchases matched advice",
  kpiLimeUptake: "acidic plots got lime",
  kpiLimeAdvised: "quintals of lime advised",
  kpiLab: "samples to the laboratory",
  limeByKebele: "Lime by kebele, in quintals",
  advised: "Advised",
  bought: "Bought",
  reasonsTitle: "Why lime was not fully bought",
  reasonsEmpty: "No reasons recorded yet.",
  notAvailable: "n/a",

  // Settings
  settingsTitle: "Settings",
  settingsLead: "Agreed with the EIAR advisor and EABC before the pilot.",
  counterName: "Counter name",
  setCutoff: "Lime only below pH",
  setLowerLimit: "Refer to advisor below pH (outside tested range)",
  setLimePrice: "Lime price per quintal (birr)",
  setLabNth: "Send every Nth test to the laboratory",
  setTimad: "Hectares per timad",
  inStock: "In stock at this counter",
  toConfirm: "To be confirmed by EIAR",
  equationNote:
    "Lime equation (EIAR, Holetta research): lime (quintals per hectare) = 11.1 × pH² − 133.2 × pH + 401.3. At pH 4.5 this gives 26.7 quintals, about 2.67 tonnes per hectare.",
  restoreDefaults: "Restore defaults",
  confirmRestore: "Restore all settings to their default values?",
  settingSaved: "Saved",
  errRange: "Enter a value between {min} and {max}.",
  errLowAboveCut: "The referral pH must be below the lime cut-off.",

  // About
  aboutTitle: "About LemMeret",
  aboutLead:
    "LemMeret (ለም መሬት, fertile land) gives soil advice at the cooperative counter where farmers buy fertiliser. It helps every farmer know what their own plot needs, and buy the right input for it.",
  aboutHowTitle: "How it works",
  aboutHow1: "The farmer brings a soil sample from their plot.",
  aboutHow2: "The clerk tests it with a handheld pH meter and enters the reading.",
  aboutHow3:
    "LemMeret advises lime (only below the pH cut-off) and the fertiliser for the crop, using products at this counter.",
  aboutHow4: "The farmer gets a picture advice card. The clerk records what was bought.",
  aboutHow5: "Some samples go to the EIAR laboratory to check the meter readings.",
  aboutSampleTitle: "Sample data",
  aboutSampleText:
    "Fertiliser rates, prices, stock, kebele names and demo records are sample values. They will be replaced with recommendations from EIAR and HaFAS, and data from EABC, before the pilot. Sample values are marked in the app.",
  aboutPartnerTitle: "Technical partner",
  aboutPartnerText:
    "The lime requirement equation comes from research at the Holetta Agricultural Research Center of the Ethiopian Institute of Agricultural Research (EIAR). EIAR's Debre Zeit Agricultural Research Center is the technical partner, with technical advisor Mohammed Yimam.",
  aboutMeterTitle: "A screening tool",
  aboutMeterText:
    "A handheld pH meter is a screening tool. Exchangeable aluminium needs a laboratory test, so a share of samples goes to the EIAR laboratory.",
  aboutPrivacyTitle: "Privacy",
  aboutPrivacyText:
    "LemMeret stores only the farmer's name, an optional phone number, kebele, crop, plot size, pH, the advice and the purchase. No ID numbers. Records stay on this device and are not sent anywhere.",
  aboutProgramme: "Built for KAMA 2026, Challenge EABC 02: advice for every farmer's own soil.",
  version: "Version {v}",

  // Language switch
  language: "Language",

  // Card actions
  cardActions: "Advice card actions",
  print: "Print",
  shareText: "Share text",
  shareImage: "Share picture",
  copiedText: "Advice copied. Paste it into an SMS or message.",
  imageSaved: "Picture saved to downloads.",
  shareFailed: "Could not share. Try again.",
  shareSample: "Sample values: fertiliser rates and prices are not yet confirmed by EIAR or EABC.",

  // Export and summary
  exportCsv: "Download CSV",
  csvDone: "CSV file downloaded.",
  copySummary: "Copy summary",
  summaryCopied: "Summary copied. Paste it into a message or report.",
  copyFailed: "Could not copy. Try again.",
  summaryHeading: "LemMeret summary, {counter}, {date}",
  summaryKebeleLine: "{kebele}: {advised} qt advised, {bought} qt bought",
  summarySample: "Includes sample records.",

  storageError: "Storage is not available in this browser. Records cannot be saved.",

  // Pitch page and settings groups
  ctaStart: "Start a test",
  ctaDash: "See the dashboard",
  howTitle: "From soil sample to the right input",
  traceTitle: "Every number traces back to research",
  traceLead:
    "LemMeret uses no AI to set amounts. Lime comes from the EIAR lime requirement equation, from Holetta research, used only where it was tested.",
  traceCut: "Lime only below pH {cut}",
  traceCheck: "Check value: pH 4.5 gives 26.7 quintals per hectare",
  traceRefer: "Below pH {low}, the plot is referred to the EIAR advisor",
  traceLab: "One in {n} samples is checked in the EIAR laboratory",
  counterTitle: "Made for a busy counter",
  featOffline: "Works offline",
  featOfflineText: "Installs on an Android phone and keeps working with no network.",
  featLang: "Three languages",
  featLangText: "English, Amharic and Afaan Oromo. Switch at any time.",
  featPrivacy: "Records stay on the phone",
  featPrivacyText: "Nothing is sent anywhere. Export a CSV when EABC needs it.",
  featCard: "Picture advice card",
  featCardText: "Print it, or share it as a picture or a text message.",
  settingsGroupLime: "Lime rules",
  settingsGroupCounter: "This counter",
  traceEqLabel: "Lime requirement, quintals per hectare (EIAR, Holetta)",

  // Share poster
  posterAcid: "Acidic soil",
  posterOk: "Good pH, no lime",
  posterAlk: "Alkaline soil",
  posterQuintals: "quintals",
  posterBagOne: "bag of 50 kg",
  posterBagOther: "bags of 50 kg",
  posterSample: "Sample rates, not yet confirmed",
  posterAdvisor: "Refer to the EIAR advisor",
  posterAgent: "Refer to the development agent",
  posterLab: "Lab sample {code}",
  posterCutoff: "Lime below {cut}",
  posterLimeLabel: "Lime",

  // Printed card and PDF
  printTitle: "Soil advice card",
  printRecordId: "Record {id}",
  printFarmer: "Farmer",
  printPhone: "Phone",
  printDate: "Date",
  printCounter: "Counter",
  printResult: "Soil test result",
  printReading: "pH reading",
  printAdvice: "What to buy",
  colProduct: "Product",
  colAmount: "For this plot",
  colRate: "Rate per hectare",
  colCost: "Estimated cost",
  colStock: "In stock",
  yes: "Yes",
  no: "No",
  printHowTitle: "How to apply lime",
  printPurchase: "Purchase record",
  printTick: "Tick one for each product.",
  printReason: "If lime was not fully bought, why?",
  printSignature: "Clerk signature",
  printLabTitle: "Laboratory sample label",
  printLabCut: "Cut along the dashed line and stick this label on the sample bag.",
  printEquation:
    "Lime rate from the EIAR lime requirement equation (Holetta research), used only below pH {cut}.",
  printBirr: "{n} birr",
};

export type StringKey = keyof typeof en;
export type Strings = Record<StringKey, string>;

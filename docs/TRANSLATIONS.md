# Translations: native speaker review

Every Amharic and Afaan Oromo string in LemMeret, next to the English.

**Status: all Amharic and Afaan Oromo text is a DRAFT and needs review by native speakers before the pilot.**
Ideally the reviewers know farming words used around Welmera and Ejere.

This file is generated from `src/i18n/en.ts`, `src/i18n/am.ts`, `src/i18n/om.ts` and `src/data/*.json`.
Do not edit it by hand. To fix a string, edit those files, then run `npm run docs:translations`.

## How to review

1. Read each row. Tick the box (`[x]`) when the text is right, or write the better wording in a comment.
2. Keep anything in curly brackets exactly as it is, for example `{farmer}` or `{n}`. The app fills these in.
3. Keep these in Latin letters: EIAR, EABC, HaFAS, KAMA, pH, CSV, LemMeret.
4. Use short, plain words a counter clerk and a farmer would use.

## Points to check first

- **Timad in Afaan Oromo:** the draft uses "timaadii". What do farmers around Welmera call it?
- **Lime:** Amharic "ኖራ", Afaan Oromo "nooraa". Are these the words farmers use for agricultural lime? (Question 18 for Mohammed Yimam.)
- **Acidic soil:** Amharic "አሲዳማ አፈር", Afaan Oromo "biyyoo asiidii". Is there a local word farmers know?
- **Development agent:** Amharic "ልማት ሰራተኛ", Afaan Oromo "hojjetaa misoomaa".
- **Exchangeable aluminium** and **buffer solutions:** technical terms, check with EIAR staff.
- **Sample** (demo data): Amharic "ናሙና", Afaan Oromo "Fakkeenya". The same word also means a soil sample. Is a clearer word needed?
- **Bag:** Amharic "ከረጢት", Afaan Oromo "korojoo". Is "ጆንያ" or another word better for a 50 kg fertiliser bag?
- **Gender:** some drafts refer to the farmer as "he" (for example Afaan Oromo "isaa"). Please suggest neutral wording where it reads naturally.

## Crop and product names (`src/data`)

| Item | English | Amharic | OK | Afaan Oromo | OK |
| --- | --- | --- | --- | --- | --- |
| `wheat` | Wheat | ስንዴ | [ ] | Qamadii | [ ] |
| `barley` | Barley | ገብስ | [ ] | Garbuu | [ ] |
| `teff` | Teff | ጤፍ | [ ] | Xaafii | [ ] |
| `faba` | Faba bean | ባቄላ | [ ] | Baaqelaa | [ ] |
| `lime` | Agricultural lime | የእርሻ ኖራ | [ ] | Nooraa | [ ] |
| `nps` | NPS fertiliser | ኤን.ፒ.ኤስ ማዳበሪያ | [ ] | Xaa'oo NPS | [ ] |
| `urea` | Urea fertiliser | ዩሪያ ማዳበሪያ | [ ] | Xaa'oo Yuuriyaa | [ ] |

## Interface text (`src/i18n`)

220 strings.

| Key | English | Amharic | OK | Afaan Oromo | OK |
| --- | --- | --- | --- | --- | --- |
| `appName` | LemMeret | LemMeret | [ ] | LemMeret | [ ] |
| `appTagline` | counter tool | የመሸጫ መሣሪያ | [ ] | meeshaa iddoo gurgurtaa | [ ] |
| `sample` | Sample | ናሙና | [ ] | Fakkeenya | [ ] |
| `sampleTitle` | Sample value for the demo, to be replaced with EIAR or EABC data | ለማሳያ የተቀመጠ ናሙና እሴት ነው። በEIAR ወይም በEABC መረጃ ይተካል። | [ ] | Gatii fakkeenyaa agarsiisaaf. Odeeffannoo EIAR ykn EABC tiin bakka buufama. | [ ] |
| `tabTest` | New test | አዲስ ምርመራ | [ ] | Qorannoo haaraa | [ ] |
| `tabRecords` | Records | መዝገቦች | [ ] | Galmee | [ ] |
| `tabDash` | Dashboard | ዳሽቦርድ | [ ] | Daashboordii | [ ] |
| `tabSettings` | Settings | ቅንብሮች | [ ] | Qindaa'ina | [ ] |
| `about` | About | መረጃ | [ ] | Waa'ee | [ ] |
| `navLabel` | App sections | የመተግበሪያው ክፍሎች | [ ] | Kutaalee appii | [ ] |
| `loading` | Loading... | በመጫን ላይ... | [ ] | Fe'aa jira... | [ ] |
| `introTag` | KAMA 2026 · Challenge EABC 02 | KAMA 2026 · ፈተና EABC 02 | [ ] | KAMA 2026 · Qormaata EABC 02 | [ ] |
| `introTitle` | Soil advice at the cooperative counter | በህብረት ሥራ ማኅበር መሸጫ ላይ የአፈር ምክር | [ ] | Gorsa biyyoo iddoo gurgurtaa waldaa hojii gamtaa irratti | [ ] |
| `introLead` | A pH test, EIAR's lime equation and the right fertiliser, on a picture card the farmer keeps. | የpH ምርመራ፣ የEIAR የኖራ ቀመር እና ትክክለኛው ማዳበሪያ፣ አርሶ አደሩ በሚይዘው የስዕል ካርድ ላይ። | [ ] | Qorannoo pH, foormulaa nooraa EIAR fi xaa'oo sirrii, kaardii fakkii qonnaan bulaan qabatu irratti. | [ ] |
| `introStep1` | Test | መመርመር | [ ] | Qoruu | [ ] |
| `introStep1Text` | Enter the pH reading, crop and plot size. | የpH ንባቡን፣ ሰብሉን እና የማሳውን ስፋት ያስገቡ። | [ ] | Dubbisa pH, midhaan fi bal'ina lafaa galchi. | [ ] |
| `introStep2` | Advise | መምከር | [ ] | Gorsuu | [ ] |
| `introStep2Text` | Lime from the EIAR lime requirement equation, used only below the pH cut-off, plus the fertiliser for the crop. | ኖራ ከEIAR የኖራ ፍላጎት ቀመር፣ ከpH ወሰኑ በታች ብቻ፣ እንዲሁም ለሰብሉ የሚሆን ማዳበሪያ። | [ ] | Nooraa foormulaa barbaachisummaa nooraa EIAR irraa, daangaa pH gadi qofa, akkasumas xaa'oo midhaanichaaf ta'u. | [ ] |
| `introStep3` | Sell | መሸጥ | [ ] | Gurguruu | [ ] |
| `introStep3Text` | Products in stock at this counter, on a picture card the farmer keeps. | በዚህ መሸጫ ያሉ ምርቶች፣ አርሶ አደሩ በሚይዘው የስዕል ካርድ ላይ። | [ ] | Oomishaalee iddoo gurgurtaa kana jiran, kaardii fakkii qonnaan bulaan qabatu irratti. | [ ] |
| `introStep4` | Record | መመዝገብ | [ ] | Galmeessuu | [ ] |
| `introStep4Text` | What the farmer bought, and why not, for EABC's dashboard. | አርሶ አደሩ የገዛውን እና ያልገዛበትን ምክንያት፣ ለEABC ዳሽቦርድ። | [ ] | Qonnaan bulaan maal akka bite fi maaliif akka hin bitin, daashboordii EABC'f. | [ ] |
| `introNote` | Working pilot app. Fertiliser rates, prices, stock and kebele names are sample values for the demo, to be replaced with EIAR and HaFAS recommendations and EABC data in the pilot. The lime equation comes from EIAR. Records stay on this device only. | በሙከራ ላይ ያለ መተግበሪያ። የማዳበሪያ መጠኖች፣ ዋጋዎች፣ ክምችት እና የቀበሌ ስሞች ለማሳያ የተቀመጡ ናሙናዎች ናቸው። በሙከራው ወቅት በEIAR እና HaFAS ምክሮች እና በEABC መረጃ ይተካሉ። የኖራ ቀመሩ ከEIAR የተገኘ ነው። መዝገቦች በዚህ መሣሪያ ላይ ብቻ ይቀመጣሉ። | [ ] | Appii yaalii irra jiru. Hammi xaa'oo, gatiin, kuusaan fi maqaan gandootaa fakkeenya agarsiisaaf. Yaalii keessatti gorsa EIAR fi HaFAS, akkasumas odeeffannoo EABC tiin bakka buufamu. Foormulaan nooraa EIAR irraa dhufe. Galmeen meeshaa kana irra qofa tura. | [ ] |
| `newTestTitle` | New soil test | አዲስ የአፈር ምርመራ | [ ] | Qorannoo biyyoo haaraa | [ ] |
| `farmerName` | Farmer name | የአርሶ አደሩ ስም | [ ] | Maqaa qonnaan bulaa | [ ] |
| `phoneOptional` | Phone (optional) | ስልክ (ካለ) | [ ] | Bilbila (yoo jiraate) | [ ] |
| `kebele` | Kebele | ቀበሌ | [ ] | Ganda | [ ] |
| `crop` | Crop | ሰብል | [ ] | Midhaan | [ ] |
| `plotSize` | Plot size | የማሳ ስፋት | [ ] | Bal'ina lafaa | [ ] |
| `unitTimad` | timad | ጥማድ | [ ] | timaadii | [ ] |
| `unitHa` | ha | ሄክታር | [ ] | heektaara | [ ] |
| `plotUnit` | Plot size unit | የማሳ ስፋት መለኪያ | [ ] | Safartuu bal'ina lafaa | [ ] |
| `phReading` | pH reading from the meter | ከመለኪያው የተገኘ የpH ንባብ | [ ] | Dubbisa pH safartuu irraa | [ ] |
| `phPlaceholder` | e.g. 4.8 | ለምሳሌ 4.8 | [ ] | fkn. 4.8 | [ ] |
| `scaleVeryAcid` | 3 · very acidic | 3 · በጣም አሲዳማ | [ ] | 3 · baay'ee asiidii | [ ] |
| `scaleNeutral` | 7 · neutral | 7 · ገለልተኛ | [ ] | 7 · giddu-galeessa | [ ] |
| `scaleCutoff` | Dashed line: lime only below pH {cut} | ነጠብጣብ መስመር: ኖራ ከpH {cut} በታች ብቻ | [ ] | Sarara tuqaa: nooraa pH {cut} gadi qofa | [ ] |
| `calibrate` | Calibrate the meter with buffer solutions at the start of each day. | በየቀኑ መጀመሪያ መለኪያውን በbuffer መፍትሄዎች ያስተካክሉ። | [ ] | Guyyaa hundaa jalqaba irratti safartuu furmaata buffer'tiin sirreessi. | [ ] |
| `getAdvice` | Get advice | ምክር አግኝ | [ ] | Gorsa argadhu | [ ] |
| `errFarmer` | Enter the farmer's name. | የአርሶ አደሩን ስም ያስገቡ። | [ ] | Maqaa qonnaan bulaa galchi. | [ ] |
| `errSize` | Enter a plot size between {min} and {max}. | ከ{min} እስከ {max} ያለ የማሳ ስፋት ያስገቡ። | [ ] | Bal'ina lafaa {min} fi {max} gidduu jiru galchi. | [ ] |
| `errPh` | Enter a pH reading between 3 and 10. If the meter shows something else, recalibrate and test again. | ከ3 እስከ 10 ያለ የpH ንባብ ያስገቡ። መለኪያው ሌላ ቁጥር ካሳየ፣ እንደገና አስተካክለው ይመርምሩ። | [ ] | Dubbisa pH 3 fi 10 gidduu jiru galchi. Safartuun lakkoofsa biraa yoo agarsiise, irra deebi'ii sirreessiitii qori. | [ ] |
| `adviceFor` | Advice for {farmer} | ምክር ለ{farmer} | [ ] | Gorsa {farmer}'f | [ ] |
| `noTestYet` | No test yet. Start a new test. | እስካሁን ምርመራ የለም። አዲስ ምርመራ ይጀምሩ። | [ ] | Ammaaf qorannoon hin jiru. Qorannoo haaraa jalqabi. | [ ] |
| `cardTitle` | LemMeret advice card | የLemMeret ምክር ካርድ | [ ] | Kaardii gorsa LemMeret | [ ] |
| `verdictAcid` | Acidic soil, pH {ph}: needs lime | አሲዳማ አፈር፣ pH {ph}: ኖራ ያስፈልገዋል | [ ] | Biyyoo asiidii, pH {ph}: nooraa barbaada | [ ] |
| `verdictOk` | pH {ph}: no lime needed | pH {ph}: ኖራ አያስፈልግም | [ ] | pH {ph}: nooraa hin barbaachisu | [ ] |
| `verdictAlk` | Alkaline soil, pH {ph}: no lime | አልካላይን አፈር፣ pH {ph}: ኖራ አያስፈልግም | [ ] | Biyyoo alkaalaayinii, pH {ph}: nooraa hin barbaachisu | [ ] |
| `quintals` | {n} quintals | {n} ኩንታል | [ ] | kuntaala {n} | [ ] |
| `bagsOne` | {n} bag (50 kg) | {n} ከረጢት (50 ኪ.ግ) | [ ] | korojoo {n} (kg 50) | [ ] |
| `bagsOther` | {n} bags (50 kg) | {n} ከረጢት (50 ኪ.ግ) | [ ] | korojoo {n} (kg 50) | [ ] |
| `limePerHa` | {rate} qt per hectare | በሄክታር {rate} ኩንታል | [ ] | heektaara tokkoof kuntaala {rate} | [ ] |
| `limeCost` | about {cost} birr | ወደ {cost} ብር ገደማ | [ ] | gara qarshii {cost} | [ ] |
| `limeHow` | spread and mix into the soil before planting | ከመዝራት በፊት በአፈሩ ላይ በትነው ከአፈሩ ጋር ያቀላቅሉ | [ ] | facaasuu dura biyyoo irratti bittinneessiitii biyyoo waliin maki | [ ] |
| `fertRate` | {rate} kg per hectare | በሄክታር {rate} ኪ.ግ | [ ] | heektaara tokkoof kg {rate} | [ ] |
| `notInStock` | Not in stock at this counter. | በዚህ መሸጫ ክምችት የለም። | [ ] | Iddoo gurgurtaa kanatti kuusaan hin jiru. | [ ] |
| `referAdvisor` | pH {ph} is below the tested range of the equation. Rate shown is for pH {calc}. Refer this plot to the EIAR advisor. | pH {ph} ቀመሩ ከተፈተነበት ክልል በታች ነው። የሚታየው መጠን ለpH {calc} ነው። ይህን ማሳ ወደ EIAR አማካሪ ይላኩ። | [ ] | pH {ph} hangaa foormulaan itti qorameen gadi. Hammi agarsiifame pH {calc}'f. Lafa kana gorsaa EIAR'tti ergi. | [ ] |
| `referAgent` | Alkaline soil: no lime. Refer to the development agent for advice. | አልካላይን አፈር: ኖራ አያስፈልግም። ለምክር ወደ ልማት ሰራተኛው ይላኩ። | [ ] | Biyyoo alkaalaayinii: nooraa hin barbaachisu. Gorsaaf hojjetaa misoomaatti ergi. | [ ] |
| `labTitle` | Laboratory check: | የላቦራቶሪ ማረጋገጫ: | [ ] | Mirkaneessa laaboraatorii: | [ ] |
| `labText` | keep half of this sample, label it {code} and send it to the EIAR laboratory for pH and exchangeable aluminium. | የዚህን ናሙና ግማሹን ያስቀምጡ፣ {code} ብለው ምልክት ያድርጉበት፣ ለpH እና ለሚለዋወጥ አሉሚኒየም ምርመራ ወደ EIAR ላቦራቶሪ ይላኩ። | [ ] | walakkaa fakkeenya kanaa olkaa'i, {code} jedhii mallattoo godhi, pH fi alumiiniyeemii jijjiiramaaf laaboraatorii EIAR'tti ergi. | [ ] |
| `cardSampleNote` | Fertiliser rates and prices on this card are sample values for the demo, not yet confirmed by EIAR or EABC. | በዚህ ካርድ ላይ ያሉ የማዳበሪያ መጠኖች እና ዋጋዎች ለማሳያ የተቀመጡ ናሙናዎች ናቸው። በEIAR ወይም በEABC ገና አልተረጋገጡም። | [ ] | Hammi xaa'oo fi gatiin kaardii kana irra jiru fakkeenya agarsiisaaf. Ammaaf EIAR ykn EABC'n hin mirkanoofne. | [ ] |
| `whatBought` | What did the farmer buy? | አርሶ አደሩ ምን ገዛ? | [ ] | Qonnaan bulaan maal bite? | [ ] |
| `boughtGroup` | {product} bought | የተገዛ {product} | [ ] | {product} bitame | [ ] |
| `boughtFull` | All | ሁሉንም | [ ] | Hunda | [ ] |
| `boughtPart` | Some | ከፊሉን | [ ] | Gartokkee | [ ] |
| `boughtNone` | None | ምንም | [ ] | Homaa | [ ] |
| `reasonLabel` | Why was lime not fully bought? | ኖራ ሙሉ በሙሉ ያልተገዛው ለምንድን ነው? | [ ] | Nooraan guutummaatti maaliif hin bitamne? | [ ] |
| `reasonChoose` | Choose a reason | ምክንያት ይምረጡ | [ ] | Sababa filadhu | [ ] |
| `reasonPrice` | Price | ዋጋ | [ ] | Gatii | [ ] |
| `reasonStock` | Out of stock | ክምችት የለም | [ ] | Kuusaan hin jiru | [ ] |
| `reasonTransport` | Transport | ትራንስፖርት | [ ] | Geejjiba | [ ] |
| `reasonDoubt` | Doubts the result | ውጤቱን ይጠራጠራል | [ ] | Bu'aa ni shakka | [ ] |
| `reasonLater` | Will buy later | በኋላ ይገዛል | [ ] | Booda ni bita | [ ] |
| `reasonOther` | Other | ሌላ | [ ] | Kan biraa | [ ] |
| `errMarkAll` | Mark what the farmer bought for every item. | ለእያንዳንዱ ምርት አርሶ አደሩ የገዛውን ምልክት ያድርጉ። | [ ] | Oomisha hundaaf qonnaan bulaan maal akka bite mallattoo godhi. | [ ] |
| `errReason` | Choose why lime was not fully bought. | ኖራ ሙሉ በሙሉ ያልተገዛበትን ምክንያት ይምረጡ። | [ ] | Nooraan guutummaatti maaliif akka hin bitamne filadhu. | [ ] |
| `saveRecord` | Save record | መዝገቡን አስቀምጥ | [ ] | Galmee olkaa'i | [ ] |
| `saveChanges` | Save changes | ለውጦቹን አስቀምጥ | [ ] | Jijjiirama olkaa'i | [ ] |
| `saved` | Saved | ተቀምጧል | [ ] | Olkaa'ameera | [ ] |
| `savedNote` | Saved on this device. | በዚህ መሣሪያ ላይ ተቀምጧል። | [ ] | Meeshaa kana irratti olkaa'ameera. | [ ] |
| `newTest` | New test | አዲስ ምርመራ | [ ] | Qorannoo haaraa | [ ] |
| `backToRecords` | Back to records | ወደ መዝገቦች ተመለስ | [ ] | Gara galmeetti deebi'i | [ ] |
| `recordsTitle` | Records | መዝገቦች | [ ] | Galmee | [ ] |
| `recordsOne` | {n} test saved on this device. | {n} ምርመራ በዚህ መሣሪያ ላይ ተቀምጧል። | [ ] | Qorannoon {n} meeshaa kana irratti olkaa'ameera. | [ ] |
| `recordsOther` | {n} tests saved on this device. | {n} ምርመራዎች በዚህ መሣሪያ ላይ ተቀምጠዋል። | [ ] | Qorannoowwan {n} meeshaa kana irratti olkaa'amaniiru. | [ ] |
| `recordsEmpty` | No records yet. Run a test, or load a sample day to see the dashboard. | እስካሁን መዝገብ የለም። ምርመራ ያድርጉ፣ ወይም ዳሽቦርዱን ለማየት የናሙና ቀን ይጫኑ። | [ ] | Ammaaf galmeen hin jiru. Qorannoo godhi, ykn daashboordii ilaaluuf guyyaa fakkeenyaa fe'i. | [ ] |
| `recordsPrivacy` | Records stay on this phone. Nothing is sent anywhere. | መዝገቦች በዚህ ስልክ ላይ ይቆያሉ። ምንም ነገር ወደ ሌላ ቦታ አይላክም። | [ ] | Galmeen bilbila kana irra tura. Wanti tokkollee bakka biraatti hin ergamu. | [ ] |
| `matched` | Matched | ተዛምዷል | [ ] | Wal simeera | [ ] |
| `notMatched` | Not matched | አልተዛመደም | [ ] | Wal hin simne | [ ] |
| `loadSample` | Load sample day | የናሙና ቀን ጫን | [ ] | Guyyaa fakkeenyaa fe'i | [ ] |
| `clearRecords` | Clear records | መዝገቦችን አጽዳ | [ ] | Galmee haqi | [ ] |
| `confirmClear` | Delete all {n} records from this device? This cannot be undone. | ሁሉም {n} መዝገቦች ከዚህ መሣሪያ ይሰረዙ? ይህ ሊመለስ አይችልም። | [ ] | Galmeewwan {n} hunda meeshaa kana irraa haquu? Kun deebi'uu hin danda'u. | [ ] |
| `openRecord` | Open advice for {farmer} | የ{farmer}ን ምክር ክፈት | [ ] | Gorsa {farmer} bani | [ ] |
| `sampleRecord` | sample record | የናሙና መዝገብ | [ ] | galmee fakkeenyaa | [ ] |
| `dashTitle` | EABC dashboard | የEABC ዳሽቦርድ | [ ] | Daashboordii EABC | [ ] |
| `dashNote` | {n} tests. Partly bought lime counts as half the advised amount. | {n} ምርመራዎች። በከፊል የተገዛ ኖራ ከተመከረው መጠን ግማሽ ሆኖ ይቆጠራል። | [ ] | Qorannoo {n}. Nooraan gartokkeen bitame walakkaa hamma gorfamee akka ta'etti lakkaa'ama. | [ ] |
| `dashNoteSample` | {n} tests, including sample records. Partly bought lime counts as half the advised amount. | {n} ምርመራዎች፣ የናሙና መዝገቦችን ጨምሮ። በከፊል የተገዛ ኖራ ከተመከረው መጠን ግማሽ ሆኖ ይቆጠራል። | [ ] | Qorannoo {n}, galmee fakkeenyaa dabalatee. Nooraan gartokkeen bitame walakkaa hamma gorfamee akka ta'etti lakkaa'ama. | [ ] |
| `dashEmpty` | No records yet. Load a sample day from Records. | እስካሁን መዝገብ የለም። ከመዝገቦች ገጽ የናሙና ቀን ይጫኑ። | [ ] | Ammaaf galmeen hin jiru. Galmee irraa guyyaa fakkeenyaa fe'i. | [ ] |
| `kpiTested` | plots tested | የተመረመሩ ማሳዎች | [ ] | lafa qorame | [ ] |
| `kpiAcidic` | of plots acidic | አሲዳማ ማሳዎች | [ ] | lafa asiidii | [ ] |
| `kpiMatched` | purchases matched advice | ከምክሩ ጋር የተዛመዱ ግዢዎች | [ ] | bittaa gorsa waliin wal simu | [ ] |
| `kpiLimeUptake` | acidic plots got lime | ኖራ ያገኙ አሲዳማ ማሳዎች | [ ] | lafa asiidii nooraa argate | [ ] |
| `kpiLimeAdvised` | quintals of lime advised | የተመከረ ኖራ በኩንታል | [ ] | kuntaala nooraa gorfame | [ ] |
| `kpiLab` | samples to the laboratory | ወደ ላቦራቶሪ የሚላኩ ናሙናዎች | [ ] | fakkeenya laaboraatoriitti ergamu | [ ] |
| `limeByKebele` | Lime by kebele, in quintals | ኖራ በቀበሌ፣ በኩንታል | [ ] | Nooraa gandaan, kuntaalaan | [ ] |
| `advised` | Advised | የተመከረ | [ ] | Gorfame | [ ] |
| `bought` | Bought | የተገዛ | [ ] | Bitame | [ ] |
| `reasonsTitle` | Why lime was not fully bought | ኖራ ሙሉ በሙሉ ያልተገዛበት ምክንያት | [ ] | Sababa nooraan guutummaatti hin bitamneef | [ ] |
| `reasonsEmpty` | No reasons recorded yet. | እስካሁን የተመዘገበ ምክንያት የለም። | [ ] | Ammaaf sababni galmaa'e hin jiru. | [ ] |
| `notAvailable` | n/a | የለም | [ ] | hin jiru | [ ] |
| `settingsTitle` | Settings | ቅንብሮች | [ ] | Qindaa'ina | [ ] |
| `settingsLead` | Agreed with the EIAR advisor and EABC before the pilot. | ከሙከራው በፊት ከEIAR አማካሪ እና ከEABC ጋር የተስማሙበት። | [ ] | Yaalii dura gorsaa EIAR fi EABC waliin kan irratti walii galame. | [ ] |
| `counterName` | Counter name | የመሸጫው ስም | [ ] | Maqaa iddoo gurgurtaa | [ ] |
| `setCutoff` | Lime only below pH | ኖራ ከዚህ pH በታች ብቻ | [ ] | Nooraa pH kanaa gadi qofa | [ ] |
| `setLowerLimit` | Refer to advisor below pH (outside tested range) | ከዚህ pH በታች ወደ አማካሪ ይላኩ (ከተፈተነው ክልል ውጭ) | [ ] | pH kanaa gadi gorsaatti ergi (hangaa qorameen ala) | [ ] |
| `setLimePrice` | Lime price per quintal (birr) | የኖራ ዋጋ በኩንታል (ብር) | [ ] | Gatii nooraa kuntaala tokkoof (qarshii) | [ ] |
| `setLabNth` | Send every Nth test to the laboratory | እያንዳንዱን Nኛ ምርመራ ወደ ላቦራቶሪ ይላኩ | [ ] | Qorannoo N-ffaa hunda laaboraatoriitti ergi | [ ] |
| `setTimad` | Hectares per timad | በአንድ ጥማድ ያለ ሄክታር | [ ] | Heektaara timaadii tokko keessa jiru | [ ] |
| `inStock` | In stock at this counter | በዚህ መሸጫ ያለ ክምችት | [ ] | Kuusaa iddoo gurgurtaa kanaa | [ ] |
| `toConfirm` | To be confirmed by EIAR | በEIAR መረጋገጥ አለበት | [ ] | EIAR'n mirkanaa'uu qaba | [ ] |
| `equationNote` | Lime equation (EIAR, Holetta research): lime (quintals per hectare) = 11.1 × pH² − 133.2 × pH + 401.3. At pH 4.5 this gives 26.7 quintals, about 2.67 tonnes per hectare. | የኖራ ቀመር (EIAR፣ የሆለታ ምርምር): ኖራ (ኩንታል በሄክታር) = 11.1 × pH² − 133.2 × pH + 401.3። በpH 4.5 ይህ 26.7 ኩንታል ይሰጣል፣ ማለትም በሄክታር 2.67 ቶን ገደማ። | [ ] | Foormulaa nooraa (EIAR, qorannoo Holotaa): nooraa (kuntaala heektaara tokkoof) = 11.1 × pH² − 133.2 × pH + 401.3. pH 4.5 irratti kun kuntaala 26.7 kenna, heektaara tokkoof gara tonii 2.67. | [ ] |
| `restoreDefaults` | Restore defaults | ነባሪዎቹን መልስ | [ ] | Gatii durtii deebisi | [ ] |
| `confirmRestore` | Restore all settings to their default values? | ሁሉም ቅንብሮች ወደ ነባሪ እሴቶቻቸው ይመለሱ? | [ ] | Qindaa'ina hunda gara gatii durtii isaaniitti deebisuu? | [ ] |
| `settingSaved` | Saved | ተቀምጧል | [ ] | Olkaa'ameera | [ ] |
| `errRange` | Enter a value between {min} and {max}. | ከ{min} እስከ {max} ያለ እሴት ያስገቡ። | [ ] | Gatii {min} fi {max} gidduu jiru galchi. | [ ] |
| `errLowAboveCut` | The referral pH must be below the lime cut-off. | ወደ አማካሪ የሚላክበት pH ከኖራ ወሰኑ በታች መሆን አለበት። | [ ] | pH gorsaatti itti ergamu daangaa nooraa gadi ta'uu qaba. | [ ] |
| `aboutTitle` | About LemMeret | ስለ LemMeret | [ ] | Waa'ee LemMeret | [ ] |
| `aboutLead` | LemMeret (ለም መሬት, fertile land) gives soil advice at the cooperative counter where farmers buy fertiliser. It helps every farmer know what their own plot needs, and buy the right input for it. | LemMeret (ለም መሬት) አርሶ አደሮች ማዳበሪያ በሚገዙበት የህብረት ሥራ ማኅበር መሸጫ ላይ የአፈር ምክር ይሰጣል። እያንዳንዱ አርሶ አደር ማሳው የሚፈልገውን እንዲያውቅ እና ትክክለኛውን ግብዓት እንዲገዛ ይረዳል። | [ ] | LemMeret (ለም መሬት, lafa gabbataa) iddoo gurgurtaa waldaa hojii gamtaa qonnaan bultoonni itti xaa'oo bitan irratti gorsa biyyoo kenna. Qonnaan bulaan hundi lafti isaa maal akka barbaadu akka beeku fi galtee sirrii akka bitu gargaara. | [ ] |
| `aboutHowTitle` | How it works | እንዴት ይሰራል | [ ] | Akkamitti hojjeta | [ ] |
| `aboutHow1` | The farmer brings a soil sample from their plot. | አርሶ አደሩ ከማሳው የአፈር ናሙና ያመጣል። | [ ] | Qonnaan bulaan lafa isaa irraa fakkeenya biyyoo fida. | [ ] |
| `aboutHow2` | The clerk tests it with a handheld pH meter and enters the reading. | ሰራተኛው በእጅ በሚያዝ የpH መለኪያ መርምሮ ንባቡን ያስገባል። | [ ] | Hojjetaan safartuu pH harkatti qabamuun qoratee dubbisa galcha. | [ ] |
| `aboutHow3` | LemMeret advises lime (only below the pH cut-off) and the fertiliser for the crop, using products at this counter. | LemMeret ኖራን (ከpH ወሰኑ በታች ብቻ) እና ለሰብሉ የሚሆን ማዳበሪያን በዚህ መሸጫ ካሉ ምርቶች ይመክራል። | [ ] | LemMeret nooraa (daangaa pH gadi qofa) fi xaa'oo midhaanichaaf ta'u, oomishaalee iddoo gurgurtaa kanaa irraa gorsa. | [ ] |
| `aboutHow4` | The farmer gets a picture advice card. The clerk records what was bought. | አርሶ አደሩ የስዕል ምክር ካርድ ያገኛል። ሰራተኛው የተገዛውን ይመዘግባል። | [ ] | Qonnaan bulaan kaardii gorsa fakkii argata. Hojjetaan waan bitame galmeessa. | [ ] |
| `aboutHow5` | Some samples go to the EIAR laboratory to check the meter readings. | የመለኪያውን ንባብ ለማረጋገጥ አንዳንድ ናሙናዎች ወደ EIAR ላቦራቶሪ ይላካሉ። | [ ] | Dubbisa safartuu mirkaneessuuf fakkeenyi muraasni laaboraatorii EIAR'tti ergama. | [ ] |
| `aboutSampleTitle` | Sample data | የናሙና መረጃ | [ ] | Odeeffannoo fakkeenyaa | [ ] |
| `aboutSampleText` | Fertiliser rates, prices, stock, kebele names and demo records are sample values. They will be replaced with recommendations from EIAR and HaFAS, and data from EABC, before the pilot. Sample values are marked in the app. | የማዳበሪያ መጠኖች፣ ዋጋዎች፣ ክምችት፣ የቀበሌ ስሞች እና የማሳያ መዝገቦች ናሙና እሴቶች ናቸው። ከሙከራው በፊት በEIAR እና HaFAS ምክሮች እና በEABC መረጃ ይተካሉ። የናሙና እሴቶች በመተግበሪያው ውስጥ ምልክት ተደርጎባቸዋል። | [ ] | Hammi xaa'oo, gatiin, kuusaan, maqaan gandootaa fi galmeen agarsiisaa gatii fakkeenyaa ti. Yaalii dura gorsa EIAR fi HaFAS, akkasumas odeeffannoo EABC tiin bakka buufamu. Gatiiwwan fakkeenyaa appii keessatti mallattoo qabu. | [ ] |
| `aboutPartnerTitle` | Technical partner | የቴክኒክ አጋር | [ ] | Michuu teeknikaa | [ ] |
| `aboutPartnerText` | The lime requirement equation comes from research at the Holetta Agricultural Research Center of the Ethiopian Institute of Agricultural Research (EIAR). EIAR's Debre Zeit Agricultural Research Center is the technical partner, with technical advisor Mohammed Yimam. | የኖራ ፍላጎት ቀመሩ የኢትዮጵያ ግብርና ምርምር ኢንስቲትዩት (EIAR) የሆለታ ግብርና ምርምር ማዕከል ካካሄደው ምርምር የተገኘ ነው። የEIAR የደብረ ዘይት ግብርና ምርምር ማዕከል የቴክኒክ አጋር ሲሆን፣ የቴክኒክ አማካሪው መሐመድ ይማም ናቸው። | [ ] | Foormulaan barbaachisummaa nooraa qorannoo Giddugala Qorannoo Qonnaa Holotaa kan Inistiitiyuutii Qorannoo Qonnaa Itoophiyaa (EIAR) irraa dhufe. Giddugalli Qorannoo Qonnaa Bishooftuu (Debre Zeit) kan EIAR michuu teeknikaa ti, gorsaan teeknikaa immoo Mohammed Yimam. | [ ] |
| `aboutMeterTitle` | A screening tool | የመጀመሪያ ደረጃ መለኪያ | [ ] | Meeshaa qorannoo jalqabaa | [ ] |
| `aboutMeterText` | A handheld pH meter is a screening tool. Exchangeable aluminium needs a laboratory test, so a share of samples goes to the EIAR laboratory. | በእጅ የሚያዝ የpH መለኪያ የመጀመሪያ ደረጃ መለኪያ ነው። የሚለዋወጥ አሉሚኒየም የላቦራቶሪ ምርመራ ያስፈልገዋል፤ ስለዚህ ከናሙናዎቹ የተወሰኑት ወደ EIAR ላቦራቶሪ ይላካሉ። | [ ] | Safartuun pH harkatti qabamu meeshaa qorannoo jalqabaa ti. Alumiiniyeemiin jijjiiramu qorannoo laaboraatorii barbaada, kanaafuu fakkeenya keessaa gartokkeen laaboraatorii EIAR'tti ergama. | [ ] |
| `aboutPrivacyTitle` | Privacy | ግላዊነት | [ ] | Iccitii | [ ] |
| `aboutPrivacyText` | LemMeret stores only the farmer's name, an optional phone number, kebele, crop, plot size, pH, the advice and the purchase. No ID numbers. Records stay on this device and are not sent anywhere. | LemMeret የሚያስቀምጠው የአርሶ አደሩን ስም፣ ካለ ስልክ ቁጥር፣ ቀበሌ፣ ሰብል፣ የማሳ ስፋት፣ pH፣ ምክሩን እና ግዢውን ብቻ ነው። የመታወቂያ ቁጥር አይቀመጥም። መዝገቦች በዚህ መሣሪያ ላይ ይቆያሉ፤ ወደ የትም አይላኩም። | [ ] | LemMeret maqaa qonnaan bulaa, lakkoofsa bilbilaa (yoo jiraate), ganda, midhaan, bal'ina lafaa, pH, gorsa fi bittaa qofa olkaa'a. Lakkoofsi eenyummaa hin olkaa'amu. Galmeen meeshaa kana irra tura, bakka kamittuu hin ergamu. | [ ] |
| `aboutProgramme` | Built for KAMA 2026, Challenge EABC 02: advice for every farmer's own soil. | ለKAMA 2026፣ ፈተና EABC 02 የተሰራ: ለእያንዳንዱ አርሶ አደር አፈር የሚሆን ምክር። | [ ] | KAMA 2026, Qormaata EABC 02'f kan hojjetame: gorsa biyyoo lafa qonnaan bulaa hundaaf. | [ ] |
| `version` | Version {v} | ስሪት {v} | [ ] | Fooyya'iinsa {v} | [ ] |
| `language` | Language | ቋንቋ | [ ] | Afaan | [ ] |
| `cardActions` | Advice card actions | የምክር ካርድ ተግባራት | [ ] | Hojiiwwan kaardii gorsaa | [ ] |
| `print` | Print | አትም | [ ] | Maxxansi | [ ] |
| `shareText` | Share text | በጽሑፍ አጋራ | [ ] | Barreeffamaan qoodi | [ ] |
| `shareImage` | Share picture | በስዕል አጋራ | [ ] | Fakkiin qoodi | [ ] |
| `copiedText` | Advice copied. Paste it into an SMS or message. | ምክሩ ተቀድቷል። በኤስኤምኤስ ወይም በመልዕክት ላይ ይለጥፉት። | [ ] | Gorsi garagalfameera. SMS ykn ergaa keessa maxxansi. | [ ] |
| `imageSaved` | Picture saved to downloads. | ስዕሉ ወደ ማውረጃዎች ተቀምጧል። | [ ] | Fakkiin buufataa keessatti olkaa'ameera. | [ ] |
| `shareFailed` | Could not share. Try again. | ማጋራት አልተቻለም። እንደገና ይሞክሩ። | [ ] | Qooduun hin danda'amne. Irra deebi'ii yaali. | [ ] |
| `shareSample` | Sample values: fertiliser rates and prices are not yet confirmed by EIAR or EABC. | የናሙና እሴቶች: የማዳበሪያ መጠኖች እና ዋጋዎች በEIAR ወይም በEABC ገና አልተረጋገጡም። | [ ] | Gatii fakkeenyaa: hammi xaa'oo fi gatiin ammaaf EIAR ykn EABC'n hin mirkanoofne. | [ ] |
| `exportCsv` | Download CSV | CSV አውርድ | [ ] | CSV buusi | [ ] |
| `csvDone` | CSV file downloaded. | የCSV ፋይሉ ወርዷል። | [ ] | Faayiliin CSV bu'eera. | [ ] |
| `copySummary` | Copy summary | ማጠቃለያውን ቅዳ | [ ] | Cuunfaa garagalchi | [ ] |
| `summaryCopied` | Summary copied. Paste it into a message or report. | ማጠቃለያው ተቀድቷል። በመልዕክት ወይም በሪፖርት ላይ ይለጥፉት። | [ ] | Cuunfaan garagalfameera. Ergaa ykn gabaasa keessa maxxansi. | [ ] |
| `copyFailed` | Could not copy. Try again. | መቅዳት አልተቻለም። እንደገና ይሞክሩ። | [ ] | Garagalchuun hin danda'amne. Irra deebi'ii yaali. | [ ] |
| `summaryHeading` | LemMeret summary, {counter}, {date} | የLemMeret ማጠቃለያ፣ {counter}፣ {date} | [ ] | Cuunfaa LemMeret, {counter}, {date} | [ ] |
| `summaryKebeleLine` | {kebele}: {advised} qt advised, {bought} qt bought | {kebele}: {advised} ኩንታል ተመክሯል፣ {bought} ኩንታል ተገዝቷል | [ ] | {kebele}: kuntaala {advised} gorfame, kuntaala {bought} bitame | [ ] |
| `summarySample` | Includes sample records. | የናሙና መዝገቦችን ያካትታል። | [ ] | Galmee fakkeenyaa ni dabalata. | [ ] |
| `storageError` | Storage is not available in this browser. Records cannot be saved. | በዚህ ብራውዘር ማከማቻ አይገኝም። መዝገቦች ሊቀመጡ አይችሉም። | [ ] | Biraawuzara kana keessatti kuusaan hin jiru. Galmeen olkaa'amuu hin danda'u. | [ ] |
| `ctaStart` | Start a test | ምርመራ ጀምር | [ ] | Qorannoo jalqabi | [ ] |
| `ctaDash` | See the dashboard | ዳሽቦርዱን እይ | [ ] | Daashboordii ilaali | [ ] |
| `howTitle` | From soil sample to the right input | ከአፈር ናሙና እስከ ትክክለኛው ግብዓት | [ ] | Fakkeenya biyyoo irraa hanga galtee sirriitti | [ ] |
| `traceTitle` | Every number traces back to research | እያንዳንዱ ቁጥር ከምርምር የተገኘ ነው | [ ] | Lakkoofsi hundi qorannoo irraa dhufa | [ ] |
| `traceLead` | LemMeret uses no AI to set amounts. Lime comes from the EIAR lime requirement equation, from Holetta research, used only where it was tested. | LemMeret መጠኖችን ለመወሰን AI አይጠቀምም። ኖራ የሚሰላው ከሆለታ ምርምር በተገኘው የEIAR የኖራ ፍላጎት ቀመር ነው፤ ቀመሩ በተፈተነበት ክልል ብቻ ይሰራበታል። | [ ] | LemMeret hamma murteessuuf AI hin fayyadamu. Nooraan foormulaa barbaachisummaa nooraa EIAR, qorannoo Holotaa irraa, hangaa itti qorame keessatti qofa fayyadama. | [ ] |
| `traceCut` | Lime only below pH {cut} | ኖራ ከpH {cut} በታች ብቻ | [ ] | Nooraa pH {cut} gadi qofa | [ ] |
| `traceCheck` | Check value: pH 4.5 gives 26.7 quintals per hectare | ማረጋገጫ: በpH 4.5 በሄክታር 26.7 ኩንታል | [ ] | Mirkaneessa: pH 4.5 heektaara tokkoof kuntaala 26.7 kenna | [ ] |
| `traceRefer` | Below pH {low}, the plot is referred to the EIAR advisor | ከpH {low} በታች ማሳው ወደ EIAR አማካሪ ይላካል | [ ] | pH {low} gadi, lafti gorsaa EIAR'tti ergama | [ ] |
| `traceLab` | One in {n} samples is checked in the EIAR laboratory | ከ{n} ናሙናዎች አንዱ በEIAR ላቦራቶሪ ይረጋገጣል | [ ] | Fakkeenya {n} keessaa tokko laaboraatorii EIAR keessatti mirkanaa'a | [ ] |
| `counterTitle` | Made for a busy counter | ለተጨናነቀ መሸጫ የተሰራ | [ ] | Iddoo gurgurtaa hojiin baay'atuuf kan hojjetame | [ ] |
| `featOffline` | Works offline | ያለ ኢንተርኔት ይሰራል | [ ] | Interneetii malee hojjeta | [ ] |
| `featOfflineText` | Installs on an Android phone and keeps working with no network. | በAndroid ስልክ ላይ ይጫናል፤ ኔትወርክ ባይኖርም መስራቱን ይቀጥላል። | [ ] | Bilbila Android irratti fe'ama, neetworkii malees hojjechuu itti fufa. | [ ] |
| `featLang` | Three languages | ሶስት ቋንቋዎች | [ ] | Afaanota sadii | [ ] |
| `featLangText` | English, Amharic and Afaan Oromo. Switch at any time. | እንግሊዝኛ፣ አማርኛ እና አፋን ኦሮሞ። በማንኛውም ጊዜ ይቀይሩ። | [ ] | Ingiliffaa, Amaariffaa fi Afaan Oromoo. Yeroo kamiyyuu jijjiiri. | [ ] |
| `featPrivacy` | Records stay on the phone | መዝገቦች በስልኩ ላይ ይቆያሉ | [ ] | Galmeen bilbila irra tura | [ ] |
| `featPrivacyText` | Nothing is sent anywhere. Export a CSV when EABC needs it. | ምንም ነገር ወደ ሌላ ቦታ አይላክም። EABC ሲፈልግ CSV ያውርዱ። | [ ] | Wanti tokkollee bakka biraatti hin ergamu. Yeroo EABC barbaadu CSV buusi. | [ ] |
| `featCard` | Picture advice card | የስዕል ምክር ካርድ | [ ] | Kaardii gorsa fakkii | [ ] |
| `featCardText` | Print it, or share it as a picture or a text message. | ያትሙት፣ ወይም በስዕል ወይም በጽሑፍ መልዕክት ያጋሩት። | [ ] | Maxxansi, ykn fakkii ykn ergaa barreeffamaatiin qoodi. | [ ] |
| `settingsGroupLime` | Lime rules | የኖራ ደንቦች | [ ] | Seerota nooraa | [ ] |
| `settingsGroupCounter` | This counter | ይህ መሸጫ | [ ] | Iddoo gurgurtaa kana | [ ] |
| `traceEqLabel` | Lime requirement, quintals per hectare (EIAR, Holetta) | የኖራ ፍላጎት፣ ኩንታል በሄክታር (EIAR፣ ሆለታ) | [ ] | Barbaachisummaa nooraa, kuntaala heektaara tokkoof (EIAR, Holotaa) | [ ] |
| `posterAcid` | Acidic soil | አሲዳማ አፈር | [ ] | Biyyoo asiidii | [ ] |
| `posterOk` | Good pH, no lime | ጥሩ pH፣ ኖራ አያስፈልግም | [ ] | pH gaarii, nooraa hin barbaachisu | [ ] |
| `posterAlk` | Alkaline soil | አልካላይን አፈር | [ ] | Biyyoo alkaalaayinii | [ ] |
| `posterQuintals` | quintals | ኩንታል | [ ] | kuntaala | [ ] |
| `posterBagOne` | bag of 50 kg | ከረጢት (50 ኪ.ግ) | [ ] | korojoo (kg 50) | [ ] |
| `posterBagOther` | bags of 50 kg | ከረጢት (50 ኪ.ግ) | [ ] | korojoo (kg 50) | [ ] |
| `posterSample` | Sample rates, not yet confirmed | ናሙና መጠኖች፣ ገና አልተረጋገጡም | [ ] | Hamma fakkeenyaa, ammaaf hin mirkanoofne | [ ] |
| `posterAdvisor` | Refer to the EIAR advisor | ወደ EIAR አማካሪ ይላኩ | [ ] | Gorsaa EIAR'tti ergi | [ ] |
| `posterAgent` | Refer to the development agent | ወደ ልማት ሰራተኛው ይላኩ | [ ] | Hojjetaa misoomaatti ergi | [ ] |
| `posterLab` | Lab sample {code} | የላቦራቶሪ ናሙና {code} | [ ] | Fakkeenya laaboraatorii {code} | [ ] |
| `posterCutoff` | Lime below {cut} | ኖራ ከ{cut} በታች | [ ] | Nooraa {cut} gadi | [ ] |
| `posterLimeLabel` | Lime | ኖራ | [ ] | Nooraa | [ ] |
| `printTitle` | Soil advice card | የአፈር ምክር ካርድ | [ ] | Kaardii gorsa biyyoo | [ ] |
| `printRecordId` | Record {id} | መዝገብ {id} | [ ] | Galmee {id} | [ ] |
| `printFarmer` | Farmer | አርሶ አደር | [ ] | Qonnaan bulaa | [ ] |
| `printPhone` | Phone | ስልክ | [ ] | Bilbila | [ ] |
| `printDate` | Date | ቀን | [ ] | Guyyaa | [ ] |
| `printCounter` | Counter | መሸጫ | [ ] | Iddoo gurgurtaa | [ ] |
| `printResult` | Soil test result | የአፈር ምርመራ ውጤት | [ ] | Bu'aa qorannoo biyyoo | [ ] |
| `printReading` | pH reading | የpH ንባብ | [ ] | Dubbisa pH | [ ] |
| `printAdvice` | What to buy | የሚገዙ ምርቶች | [ ] | Waan bitamu | [ ] |
| `colProduct` | Product | ምርት | [ ] | Oomisha | [ ] |
| `colAmount` | For this plot | ለዚህ ማሳ | [ ] | Lafa kanaaf | [ ] |
| `colRate` | Rate per hectare | በሄክታር መጠን | [ ] | Heektaara tokkoof | [ ] |
| `colCost` | Estimated cost | የተገመተ ዋጋ | [ ] | Gatii tilmaamame | [ ] |
| `colStock` | In stock | ክምችት አለ | [ ] | Kuusaa keessa jira | [ ] |
| `yes` | Yes | አዎ | [ ] | Eeyyee | [ ] |
| `no` | No | የለም | [ ] | Lakki | [ ] |
| `printHowTitle` | How to apply lime | ኖራ እንዴት እንደሚጨመር | [ ] | Nooraa akkamitti itti fayyadamu | [ ] |
| `printPurchase` | Purchase record | የግዢ መዝገብ | [ ] | Galmee bittaa | [ ] |
| `printTick` | Tick one for each product. | ለእያንዳንዱ ምርት አንዱን ምልክት ያድርጉ። | [ ] | Oomisha hundaaf tokko mallatteessi. | [ ] |
| `printReason` | If lime was not fully bought, why? | ኖራ ሙሉ በሙሉ ካልተገዛ፣ ለምን? | [ ] | Nooraan guutummaatti yoo hin bitamne, maaliif? | [ ] |
| `printSignature` | Clerk signature | የሰራተኛው ፊርማ | [ ] | Mallattoo hojjetaa | [ ] |
| `printLabTitle` | Laboratory sample label | የላቦራቶሪ ናሙና መለያ | [ ] | Mallattoo fakkeenya laaboraatorii | [ ] |
| `printLabCut` | Cut along the dashed line and stick this label on the sample bag. | በነጠብጣብ መስመሩ ቆርጠው ይህን መለያ በናሙናው ከረጢት ላይ ይለጥፉ። | [ ] | Sarara tuqaa irraa muriitii mallattoo kana korojoo fakkeenyaa irratti maxxansi. | [ ] |
| `printEquation` | Lime rate from the EIAR lime requirement equation (Holetta research), used only below pH {cut}. | የኖራ መጠን የተሰላው ከEIAR የኖራ ፍላጎት ቀመር (የሆለታ ምርምር) ሲሆን ከpH {cut} በታች ብቻ ይሰራበታል። | [ ] | Hammi nooraa foormulaa barbaachisummaa nooraa EIAR (qorannoo Holotaa) irraa, pH {cut} gadi qofa. | [ ] |
| `printBirr` | {n} birr | {n} ብር | [ ] | qarshii {n} | [ ] |

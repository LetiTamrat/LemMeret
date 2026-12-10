# Master prompt for Claude Code

How to use: put this folder on your computer, open a terminal in it, type `claude`, then copy everything inside the box below and paste it as your first message.

```
You are building LemMeret, a soil advice app for cooperative fertiliser counters in Ethiopia,
for our KAMA 2026 application (Challenge EABC 02). Read CLAUDE.md completely first: it has the
brief, hard rules, verified facts, the build spec and the tests. Then open
reference/prototype.html in full: it is a working prototype whose behaviour and look you must
match and then improve.

Work in these phases. At the start of each phase, show me a short plan and wait for my OK.
At the end of each phase, run all tests, commit, and tell me in plain words what works.

Phase 1. Set up: Vite + React + TypeScript, vite-plugin-pwa, IndexedDB, Vitest, ESLint,
Prettier, git. Create the src/data JSON files from CLAUDE.md using the sample values from the
prototype, each marked "sample": true. Create docs/DATA_STATUS.md.

Phase 2. The advice engine as pure, tested functions: lime equation with cut-off, lower limit
and rounding; plot size in ha and timad; fertiliser bags from kg/ha; lab sampling rule;
purchase matching; dashboard maths. Write every test listed in CLAUDE.md before the UI.

Phase 3. The screens: New test, Advice card, Purchase record, Records, Dashboard, Settings,
About. Match the prototype's flow and look. Mobile first at 390px, then check 1280px.
Offline storage in IndexedDB. Sample-data labels everywhere sample values appear.

Phase 4. Languages (English, Amharic, Afaan Oromo with a switch), printable and shareable
advice card, CSV export, copy summary, "Load sample day" demo mode, accessibility checks.
List every Amharic and Afaan Oromo string in docs/TRANSLATIONS.md for native speaker review.

Phase 5. PWA and deploy: make it installable and fully offline, then deploy to Vercel. I will
run "vercel login" myself when you ask. Build, deploy with "vercel --prod", then check that
the live site loads, installs and works offline. Give me the production URL.

Rules: never change the lime equation, cut-off or fertiliser rates on your own; never use
EABC, EIAR, KAMA or government logos; never use em dashes in any text; label all sample data;
ask before adding any backend, paid service or anything that sends data off the phone.
When something is unclear, stop and ask me instead of guessing.
```

## After it is live

When Mohammed sends the real numbers, paste them into Claude Code with:

```
Mohammed Yimam from EIAR confirmed these values: [paste]. Update the files in src/data,
remove the "sample" flag only from the values he confirmed, update docs/DATA_STATUS.md,
run all tests, and redeploy to Vercel with "vercel --prod".
```

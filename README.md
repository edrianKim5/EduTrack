# EduTrack — HCI Final Prototype

**EduTrack** is a responsive, frontend-only academic evaluation prototype for Lagonoy High School Inc. Built with **React 19, Vite 7, and CSS** to demonstrate user-centered interaction design. There is **no backend, database, or real login**. All displayed student names, evaluation scores, and survey data are mock/demo content.

## Run locally (VS Code)

1. Open this folder in VS Code.
2. Install [Node.js](https://nodejs.org/) if necessary (Node 20.19+ or 22.12+ for Vite 7).
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

**Demo login:** Choose **Student** or **Staff**, then click **Sign in**. The fields are prefilled and don't contact a server.

## Mobile and tablet support

**v3.1.1 mobile fixes:** Status badges are now compact and centered in mobile evaluation cards. On login/recovery, the Lagonoy High School name and seal sit beside the EduTrack logo, reducing header height and bringing the sign-in form higher on the screen. Desktop styling is unchanged.

The same React app now adapts to phones, tablets and desktops. Mobile improvements include:

- Slide-out staff navigation (hamburger menu, backdrop, Escape key and keyboard focus management).
- Student and staff tables displayed as readable cards on narrow screens.
- Stacked forms and dashboards, larger rating/tap targets, readable dialogs and reduced-motion support.

Use the browser's device emulator to check common widths (320, 375, 430, 768, 1024 and 1366 px). The testing guide is in [`docs/RESPONSIVE_QA.md`](docs/RESPONSIVE_QA.md).

## Flexible survey builder (v3.2)

Go to **Staff → Survey manager → Create survey**. The form now uses a mixture of controls, instead of fixed preset dropdowns:

- **Type:** custom survey title and optional instructions.
- **Choose:** the evaluation category, one or more grade levels, and a response deadline using a date picker.
- **Write:** your own question text and category (category suggestions are optional).
- **Select:** a 1–5 rating, multiple-choice, or short-answer format for each question; add/remove multiple-choice options and mark questions as required or optional.
- **Preview** your questionnaire, then **Save draft**. Open it from the Survey manager to edit again.

Validation prevents saving blank titles, empty grade audiences, missing deadlines, unanswered question text, or incomplete multiple-choice options. New surveys begin with an empty title and an editable question, not fixed question presets.

This is an **HCI frontend demonstration**: custom surveys and draft versions are saved in this browser using `localStorage`. The student evaluation pages still use the original demo question sets; releasing a custom survey marks its evaluation category as available but does not dynamically replace those student questions. No responses are transmitted to a server.

## What to demonstrate

**Student:** login → dashboard → select grade/subject/teacher → answer ratings → optional feedback → submit; view evaluation history; facilities evaluation; class adviser/general staff questionnaires after staff release.

**Staff:** dashboard → release or lock a survey → create/edit a local survey draft → manage senior high subject availability → results → teacher/adviser rankings → teacher profiles. Survey drafts and demo settings are saved in this browser via `localStorage`.

## GitHub repository

**Repository:** Replace with your actual GitHub URL: `https://github.com/YOUR-USERNAME/YOUR-REPOSITORY`

To publish changes from VS Code:

```bash
git add -A
git commit -m "Update EduTrack HCI final prototype"
git push
```

For GitHub Pages, use **Settings → Pages → Source: GitHub Actions**. The workflow is in `.github/workflows/deploy.yml`. GitHub Pages hosts the Vite build (`dist/`), not the source directory.

## Documentation for HCI final presentation

- [`docs/HCI_FINAL_GUIDE.md`](docs/HCI_FINAL_GUIDE.md): sections 1–11 mapped to the presentation template
- [`docs/IMPLEMENTATION_MAP.md`](docs/IMPLEMENTATION_MAP.md): updated Figma page-to-React feature map
- [`docs/ACCESSIBILITY_CHECKLIST.md`](docs/ACCESSIBILITY_CHECKLIST.md): WCAG POUR checks and audit instructions
- [`docs/templates/usability-task-results.csv`](docs/templates/usability-task-results.csv): eight task scenarios to record *actual* initial/final outcomes
- [`docs/templates/feedback-observations.csv`](docs/templates/feedback-observations.csv): observations, severity and refinements
- [`docs/screenshots/`](docs/screenshots/): reference comparisons from the supplied initial/final designs
- [`docs/PROMPT_LOG.md`](docs/PROMPT_LOG.md): development prompts and revisions
- [`docs/RESPONSIVE_QA.md`](docs/RESPONSIVE_QA.md): mobile/tablet testing steps

**Important:** No usability participant results or Lighthouse/WAVE scores have been invented. Measure them on your deployed/local prototype and fill the templates before presenting.

## Notes

- React Router uses hash URLs, so refreshing GitHub Pages subroutes still works.
- Browser storage saves drafts on this device only; it does not actually anonymize or transmit data.
- The UI is a demonstration. Do not enter actual student personal information.
- `npm run build` checks the production build; run it before pushing. `npm run contrast` prints contrast ratios for a few key text/background combinations (not a full WCAG audit).

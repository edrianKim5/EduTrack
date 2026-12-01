# Responsive UI QA — EduTrack v3.1.1

The final frontend uses the existing React + Vite setup, mock data and navy/white design. Changes target layout and accessibility; they do not add a backend.

## Screen-width checks

| CSS viewport | Device example | Expected behavior |
|---|---|---|
| 320 px | Small Android phone | One-column cards, full-width ratings and actions; no horizontal page scroll |
| 375 px | Common phone | Compact login, card-based tables, two summary metrics per row |
| 430 px | Large phone | Mobile sidebar drawer and responsive forms |
| 768 px | Tablet portrait | Staff drawer; compact charts; scrollable wide tables where required |
| 1024 px | Tablet landscape | Staff drawer, adaptive content grids |
| 1366 px | Desktop | Existing Figma-style desktop layout remains |

A **static representative layout fixture** was checked in headless Chromium at the above widths for login, student list, rating wizard, staff dashboard and survey manager. The fixture showed no horizontal document overflow. This is a CSS layout check only, **not a full React application end-to-end test**.

## December 1 refinement checks

The next mobile iteration specifically corrects two issues:

- At widths 320, 375, 430, and 600 px, the school seal/name and EduTrack wordmark occupy the **same top row**. The login form starts higher, including on the account-recovery route (which shares the login layout).
- Student and staff **table status badges** are now centered, with a 120 px preferred width and a 100% maximum so they fit narrower cells.

A static fixture with the actual project stylesheet and the two project logo assets was checked in headless Chromium at 320, 375, 430, 600, 768, and 1024 px. No page overflow was detected, and the badge width was checked on mobile cards. This is a layout test, not a full React end-to-end test.

## Verify on your own running app

1. In VS Code, run `npm install` and `npm run dev`.
2. Open Chrome DevTools (`F12`), then Toggle device toolbar (`Ctrl+Shift+M`).
3. Try the screen widths above and also rotate the device / switch orientation.
4. Student demo: login, dashboard, grade/teacher selection, evaluation history, answer 1–5, save draft and return, submit, view receipt.
5. Staff demo: open and close hamburger menu, select navigation items, lock/release with confirmation, create/edit survey, browse rankings and results.
6. Test full keyboard navigation: Tab, Shift+Tab, Enter, Escape; make sure the menu closes, focus remains visible, and confirmations can be dismissed.
7. Test at 200% zoom and with system 'Reduce motion' enabled.
8. Run Lighthouse/WAVE/axe and document the actual findings for your HCI presentation. Do not present the static fixture check as an automated accessibility audit.

## Responsive implementation

- `src/styles/responsive.css` loads after the three original stylesheets to preserve desktop rules.
- `src/components/UI.jsx` adds mobile drawer focus/scroll handling and labels mobile table cards using real column headings.
- Native semantic tables are still used; rows are visually transformed into cards under 761 px.
- The navigation drawer is used on screens 1024 px and narrower.
- No separate mobile URL, backend or database is required.

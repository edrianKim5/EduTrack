# Accessibility audit checklist — EduTrack

Check the **initial** and **final** versions separately. Use ✔ Pass, ✘ Fail, or N/T Not tested. Record evidence, page URL and date for every claim.

| WCAG principle | What to verify | Initial | Final | Evidence / fix |
| --- | --- | --- | --- | --- |
| Perceivable | Normal text meets **4.5:1** contrast (or justified WCAG exception) | [ ] | [ ] | [contrast tool result] |
| Perceivable | All meaningful images have text alternatives; decorative images are hidden from AT | [ ] | [ ] | [screenshot / code] |
| Perceivable | Text stays readable at 200% zoom and narrow viewport | [ ] | [ ] | [device / screenshot] |
| Operable | Keyboard-only navigation works through every critical student/staff flow | [ ] | [ ] | [record keyboard sequence] |
| Operable | Every interactive control has visible focus | [ ] | [ ] | [Tab screenshots] |
| Operable | Modal has sensible focus handling and can close with Escape | [ ] | [ ] | [screen recording] |
| Operable | Reduced motion honored when OS preference enabled | [ ] | [ ] | [media setting] |
| Understandable | Each form control has a clear accessible label | [ ] | [ ] | [screen reader / markup] |
| Understandable | Error state explains what to fix | [ ] | [ ] | [blank submission attempt] |
| Understandable | Navigation and actions remain consistent | [ ] | [ ] | [navigation comparison] |
| Robust | Semantic headings, tables, buttons and form controls | [ ] | [ ] | [DOM inspection] |
| Robust | NVDA, VoiceOver or TalkBack announces key controls/status appropriately | [ ] | [ ] | [reader name, steps, outcome] |

## Audit tools & evidence

0. Optionally run `npm run contrast` for a source-color spot check; do not treat it as a full audit.
1. Run **Chrome DevTools Lighthouse** on at least the login and major interactive pages; save HTML report + screenshot showing **Accessibility** score and date.
2. Run **WAVE** (browser extension or online tool) on comparable screens; record errors and contrast issues.
3. Use **axe DevTools** optionally for issue details; manually validate results.
4. Test Tab, Shift+Tab, Enter, Space, Escape and arrow key behavior on select boxes and rating controls.
5. Test at browser widths around 375px and 1280px, and 200% zoom.

### Implemented code-level improvements to verify

- Skip-to-main links in student, staff and authentication layouts.
- Keyboard focus outlines on interactive elements.
- Accessible button labeling and `aria-pressed` on 1–5 rating controls.
- `role=progressbar` with numeric `aria-valuenow`.
- Dialog role and Escape/focus-loop behavior.
- Reduced-motion preference in `src/styles/final-hci.css`.

These are **implementation claims**, not substitutes for measured WCAG compliance or screen-reader testing.

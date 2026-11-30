# EduTrack — HCI Final Presentation Evidence Guide

This guide follows **HCI_FINAL_PRESENTATION_TEMPLATE_.pdf** (11 sections). The implementation is **a frontend-only prototype**, not an institutional production system. Complete the bracketed fields using your group's actual testing evidence. Do not treat the sample figures visible in the mock interface as measured study findings.

## 01. Project overview & UCD alignment

**Problem:** Student feedback on teaching, student support, and facilities can be fragmented, hard to navigate, and challenging to review consistently. EduTrack demonstrates a structured student evaluation and staff results interface.

**Target users/community:** Lagonoy High School students in Grades 7–12 who provide evaluations; authorized school staff who manage survey availability, inspect anonymized summaries, and maintain subject choices.

**ISO 9241-210 UCD stages:**
1. **Understand context of use:** identify student evaluation activities and staff review/release tasks. Evidence to add: [actual interviews, classroom observations, notes].
2. **Specify requirements:** students need clear paths, privacy reminders, progress feedback and recoverable drafts; staff need release controls and understandable results. Evidence: [requirements list and sources].
3. **Produce design solutions:** initial Figma → refined Figma → coded React/Vite interface. Evidence: `docs/screenshots/` and live prototype.
4. **Evaluate against requirements:** run realistic user tasks, gather failures, perform accessibility audits, revise and retest. Evidence to add: [participant results, tests, dates, issue log].

> Note: This describes the expected UCD mapping. Claim individual activities as completed only if your team actually performed them.

## 02. The “before” design

Use screenshots `screenshots/before-login.png`, `before-teachers.png`, `before-staff.png` and side-by-side comparisons. Describe only **observed** pain points from user sessions; do not present design guesses as tested findings. The screenshots show a different initial color scheme, navigation and student evaluation list.

## 03. Usability testing methodology

**Recommended method:** Moderated task-based usability testing with a concurrent think-aloud protocol. Test the initial prototype, then the refined prototype under comparable conditions.

- Participants: [real count], [grades/staff roles], recruited by [method]. Avoid unnecessary identifying information.
- Environment: [device/browser/screen size], [room], [network], [assistance level].
- Task outcomes: success without critical error, success with assistance, or failure; record times and notes if observed.
- Consent: explain that the exercise tests a prototype, participation is voluntary, and study notes exclude personal academic records.

## 04. Quantitative results — task success rate

The template asks for **5–8 tasks**. Eight source-based scenarios are in `templates/usability-task-results.csv`:

1. Sign in to the student demo portal.
2. Select a grade, subject and assigned teacher.
3. Answer the teacher evaluation and submit.
4. Save an in-progress facilities evaluation and return.
5. Locate a submitted evaluation in history.
6. Staff: approve or lock a survey (confirm action).
7. Staff: create/edit a survey draft and change a senior-high subject.
8. Staff: find rankings, switch ranking categories, view a teacher profile.

Calculate each success rate as `(participants completing task without critical errors ÷ participants attempting task) × 100`. Insert **actual initial and final percentages** and status. If a task didn't exist in the initial prototype, report “Not available (N/A)” rather than a fabricated initial rate. A chart of the collected rates satisfies the visual rubric more clearly than only a table.

## 05. Accessibility standard checklist (POUR)

Use `ACCESSIBILITY_CHECKLIST.md` and screenshots from manual keyboard testing. The presentation asks for Perceivable, Operable, Understandable, Robust. Verify normal text contrast 4.5:1 or above where applicable; test focus states, form labels, instructions and screen readers. Do not state full WCAG compliance without testing.

## 06. Qualitative findings & refinements

Use `templates/feedback-observations.csv` and report concrete anonymized observations such as confusion locating an action, trouble with rating feedback, or lost place in a long form **only if seen in testing**. Include severity (high/medium/low), observed issue, proposed change, implemented change and verification outcome.

## 07. Accessibility evaluation (Lighthouse/WAVE)

Run a baseline audit on the **earlier prototype** and a final audit on the **same pages of the revised build**. Record URLs, date, browser, tool version, scores and issue counts. Save exported reports/screenshots. Explain which CSS/HTML/React changes addressed each issue. No scores are supplied in this package.

Suggested page sample: login, teacher selection/evaluation, staff survey manager, ranking page.

## 08. Before-and-after comparison

Compare:
- Login: before split navy left vs revised school seal + EduTrack wordmark on a white left panel, navy form side.
- Teacher navigation: before teacher list was primary; revised flow asks students to choose grade → subject → teacher, with history separated.
- Staff: before navy sidebar and light workspace; revised layout uses white sidebar with navy workspace.

Use `screenshots/comparison-login.png`, `comparison-teachers.png`, and `comparison-staff.png`. Label **design iteration changes** accurately; add a callout tying each change to POUR or real usability feedback once tested.

## 09. Final coded design / working prototype

Demonstration paths:

**Student:** Student login → dashboard → teacher selection → open questionnaire → 1–5 ratings → feedback → submission confirmation → history. Try grade 11 and strand-dependent subject availability.

**Staff:** Staff login → survey manager → release Class advisers → create and save draft → edit question → manage SH subjects → results → Subject teacher rankings → Class adviser rankings → teacher profile. Show confirmation modals and their cancel path.

The UI stores local demo state only. Reset between participant runs by clearing site storage in browser DevTools (Application → Storage → Clear site data) and reloading. Screens from the 80-page design are consolidated into interactive pages, selectors and modal states.

## 10. Design rationale & UCD reflection

**Design rationale:** White/navy academic identity for visual consistency; explicit selection order; progress status and draft save; confirmation before release/lock; separation of subject teaching scores and advisory scores; minimum-response privacy threshold reflected in result displays; keyboard focus visibility and reduced-motion preference.

**Final audit score:** [insert actual Lighthouse/WAVE result]. **Reflection:** [explain what your actual task tests and accessibility checks improved and which problems remain].

## 11. Appendix

Include participants/test protocol, anonymized raw task sheets, computed success rates, observation table, initial/final audit exports, before/after screenshots, final repository link and prompt log. Do not publish identifying student test data in a public repository.

**Source references:** `GRP 28- EDUTRACK - LAGONOY (2).pdf` (80-page design); `HCI_FINAL_PRESENTATION_TEMPLATE_.pdf` (five-page presentation template). Screenshots under `docs/screenshots/` are extracted from supplied design documents.

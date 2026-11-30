# Figma-to-React implementation map

Source: **GRP 28- EDUTRACK - LAGONOY (2).pdf**, 80 pages. Each Figma design state is not necessarily a separate URL: popups, filters, and selection states are part of interactive React pages.

| PDF pages | Design flow | React routes/components | Behavior |
| --- | --- | --- | --- |
| 1–3, 20 | Student/staff login and account recovery | `Auth.jsx`; `/login/:role`, `/recover/:role` | Demo sign-in, password visibility, recovery confirmation |
| 6 | Student evaluation dashboard | `Student.jsx`; `/student/dashboard` | Live/locked module states follow staff release controls |
| 7, 33–34, 53–60 | Grade/subject/teacher/adviser selections | `TeacherSelection.jsx`; `/student/teachers` | Grade 7–12, strand-aware senior-high subjects, validation before questionnaire |
| 32, 76 | Student teacher history | `Student.jsx`; `/student/teachers/history` | Search, status filters, resume, view submitted response |
| 8–10, 16–18 | Facilities list, rating and response | `Student.jsx`; `/student/facilities` | Progress, 1–5 rating, draft, submission, locked responses |
| 11–15, 19, 75, 77 | Teacher ratings, optional feedback, validations and confirmation | `Student.jsx`; `/student/evaluation/teacher/:id/:step` | Four-step progress, required ratings, optional preset feedback, success modal |
| 78–80 | Class advisers/general staff | `Student.jsx`; `/student/module/:module` | Unlocked by staff, three required questions, class adviser selector |
| 21 | Staff dashboard | `Staff.jsx`; `/staff/dashboard` | Participation chart, live watches and locked-survey attention |
| 22–24 | Release manager and confirmation dialogs | `Staff.jsx`; `/staff/surveys` | Release/lock confirmation affects student dashboard |
| 29–30, 41–50, 74 | Create/edit survey and presets | `SurveyEditor.jsx`; `/staff/surveys/new`, `/staff/surveys/edit/:id` | Draft title, type, grade audience, deadlines, add/edit/remove questions |
| 31, 61–73 | Senior-high subject catalog and subject filters | `SurveyEditor.jsx`; `/staff/subjects` | Grade/strand/search filters, availability toggles, add Entrepreneurship |
| 25–28 | Results overview and metric detail | `Staff.jsx`; `/staff/results`, `/staff/results/:id` | Summary tables, privacy-threshold messages, anonymous mock score details |
| 35–36, 51–52 | Teacher and adviser rankings | `Rankings.jsx`; `/staff/rankings/:category` | Toggle rankings, sort high/low, respondent threshold |
| 37–40 | Teacher profiles | `Rankings.jsx`; `/staff/teacher/:id` | Subject-level scores and separate advisory score |

**Implementation tradeoff:** Many prototype “preset” popups from the Figma export are represented by native HTML select menus. This favors keyboard and screen-reader compatibility while preserving the choice sets. The separate teacher confirmation and staff release/lock dialogs are coded modals.

**No live backend:** Browser `localStorage` stores drafts, survey availability, subject catalog, and submission states for demonstration only. Scores and ranking examples are source-derived mock data, not actual measured school data.

**HCI presentation:** Refer to `HCI_FINAL_GUIDE.md`, `ACCESSIBILITY_CHECKLIST.md`, the comparison images under `screenshots/`, and test-result templates under `templates/`. Actual user and accessibility audit outcomes must be added by the group.

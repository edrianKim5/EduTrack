# Survey builder — quick QA checklist (v3.2)

Open the app using `npm run dev`. Log in as Staff → Survey manager → Create survey.

- [ ] Leave the title blank, press Save draft: clear error appears.
- [ ] Enter a custom title and description.
- [ ] Select a category and any combination of Grade 7–12.
- [ ] Pick a date other than the built-in example dates.
- [ ] Type a custom category and a custom question.
- [ ] Add a second question; choose Short answer.
- [ ] Add a third question; choose Multiple choice and edit/add/remove choices.
- [ ] Toggle Required question on and off.
- [ ] Select Preview and try rating, choice and text answers.
- [ ] Save draft, return to the manager, and reopen the custom survey.
- [ ] Refresh the browser and verify that the custom fields/questions are still there.
- [ ] Edit the survey title/question, save, and verify edits remain.
- [ ] On mobile (320–430 px), check grades, question cards and action buttons do not overflow.
- [ ] Navigate using keyboard only, including checkbox chips, preview inputs and Save.

**Scope:** Custom survey drafts are stored in localStorage for HCI demonstration only. The sample student questionnaires remain fixed, and no server, authentication, or database is used. Do not include real student information.

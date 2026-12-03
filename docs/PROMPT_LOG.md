# EduTrack — AI-Assisted Development Prompt Log

This document records the **user's requests in the ChatGPT development conversation** that informed the EduTrack HCI frontend. Quoted prompts are reproduced from the conversation as written, including original spelling. The notes describe the corresponding work or decisions; they are **not** hidden system instructions or a full export of the chat.

## Frontend Development Requests

| No. | User prompt | Result / purpose |
| --- | --- | --- |
| 1 | “I need yout to code these figma design. I just need the UI itself and no need for backend stuff since this is for a Human Computer Interaction subject” | Create a frontend-only UI prototype from the original 28-screen EduTrack design, with simulated student and staff workflows. |
| 2 | “Alright done. Next I wanna add some animation or even just a ui framework to add some effects for the UI, would you be able to add that?” | Add subtle transitions and micro-interactions to cards, buttons, navigation, forms, progress indicators and dialogs. |
| 3 | “I just noticed the code base is just the index and the app.js can you tell me the reason for that?” | Review the original vanilla-JavaScript structure and consider a more maintainable component-based architecture. |
| 4 | “Yeah, Let's migrate to React + Vite. Also please organize the readme and make it simpler.” | Migrate to React + Vite, organize pages/components/context/mock data and simplify project documentation. |
| 5 | “here's our new and updated UI” | Apply the revised 28-screen design, including navy-and-white branding, updated login/recovery pages, student pages and staff dashboard styling. |
| 6 | “based from the history of this chat, can you add these to the readme of the codebase: - **Git Repository Link** (containing the project files and documentation of the prompts used)” | Add a repository-link section to the README and create this prompt documentation file. |

## Repository and Deployment Assistance

These related prompts guided setup and troubleshooting rather than introducing new application features:

| User prompt | Assistance provided |
| --- | --- |
| “I need it to be from vscode” | Guidance on publishing and pushing the project from VS Code using Git. |
| “done, how do I push it to the repo” | Steps for committing and pushing to the existing GitHub repository. |
| “got these errors after pushing to github” | Diagnosis of a GitHub Pages configuration failure after a successful Vite build, with instructions to enable GitHub Actions deployment. |

## Design References and Limitations

- The original and revised **EduTrack — Lagonoy High School Inc.** design PDFs were supplied in the conversation and informed the interface.
- The application is a demonstration prototype. Accounts, evaluation responses, approvals and statistics are simulated; browser storage is not a production backend.
- The exact GitHub repository URL was not included in the conversation history available for this update. Replace the placeholder in `README.md` before submitting the project.

## HCI final iteration (30 November 2026)

**User request:** “Both attached are our current UI design as well as the presentation template for our upcoming HCI Final presentation. I need you to update the code to align with the new design as well as the requirements of the presentation.”

**Source materials:** the revised 80-page EduTrack Figma-export PDF and five-page HCI final presentation template.

**Implementation notes:** Added teacher-selection and evaluation-history flows; class adviser/general-staff questionnaires; staff survey creation/editing; subject catalog management; teacher/adviser rankings and individual profiles; improved focus/dialog behavior; before/after screenshots and documentation templates for testing, audit, and presentation. All results remain mock/demo data. No user-study or accessibility scores were generated as claims.

## Responsive design refinement — 1 December 2026

**User prompt:** "Seems like mobile view is kind of broken, could you fix it for me so that it's dynamic and easily accessible on multiple devises"

**Changes:** Added a responsive design layer for phones/tablets, transformed evaluation tables into mobile cards, improved the staff menu, form controls, metrics, dialogs and focus handling. Kept the original desktop design.

## Small-screen polish — 1 December 2026

**User request:** “so found some problems on the mobile view: 1. Status badges stretches too much to fit the card. (maybe center it and make the badge width fixed) 2. Landing/Login page the header is kind of unorganized. Since the lagonoy name and logo is at the top and the edutrack logo is right bellow it, is it possible to make them side by side to not take up too much space. Since when they go to the landing page half the screen is the header.”

**Changes:** Kept the existing React components and desktop layout, restricted mobile status badge widths, centered chips in card cells, and placed the school's identity alongside the EduTrack wordmark on mobile. Adjusted the header spacing so the login form appears higher on phones.


### December 3, 2026 — Flexible survey forms (v3.2)
**User request:** “All of the fields are drop downs which is not accurate since the surveys won’t be fixed and will be changable. I suggest you change the input form from mostly dropdown to mixed input.”

**Implementation:** Replaced fixed survey title, question text, category and deadline dropdowns with text fields, text areas and date input. Added grade multi-select, choice/rating/text question formats, multiple-choice option editing, required toggles, draft validation and an in-page preview. Current mock student forms remain separate from user-created drafts.

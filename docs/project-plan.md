# Project plan and lifecycle

## Problem

When an appliance breaks or a home repair needs follow-up, people may have to search email, paper folders, and file downloads to find the manual, model number, warranty, or contractor details. The project gives those records one searchable home.

## Scope

### First version
- Add a record for an appliance, home system, repair, renovation, warranty, or other home item.
- Save useful text details and an optional document attachment in this browser.
- Search records and show warranty status, including a 90-day warning window.
- Keep the interface readable on desktop and mobile.

### Out of scope for this challenge version
- Accounts, cloud sync, shared households, automatic document reading, and automatic email reminders.
- This keeps the project manageable and makes the local privacy behavior clear.

## One-month plan

| Stage | Work | Evidence |
| --- | --- | --- |
| Understand | Identify the scattered-records problem and who feels it. | Problem and scope in this document. |
| Plan | Choose a small MVP and define what is out of scope. | This plan and acceptance checks. |
| Build | Create the static app, local storage, search, and warranty statuses. | Source files and commit history. |
| Test | Run automated core tests and perform the browser checklist. | Test output and review notes in the evidence pack. |
| Review | Inspect accessibility, privacy, error paths, and mobile layout; fix issues found. | Review notes below. |
| Document | Explain setup, use, privacy, limitations, and project lifecycle. | README and evidence pack. |
| Ship | Publish source publicly and provide a live URL or runnable release. | Pending public repository and deployment. |
| Automate | Run tests automatically on repository changes. | GitHub Actions workflow. |

## Acceptance checks

- A user can add a home record with an optional manual or warranty file.
- Records remain after refresh in the same browser.
- Search matches record name, type, brand, model, and notes.
- Warranty counts and labels reflect today, upcoming, and expired dates.
- A record and its attachment can be deleted together.
- The app does not send household data to a server.
- Automated tests cover date calculations, status labels, validation, searching, sorting, and summary counts.

## Review notes

- Browser storage is local to one browser profile and device; it does not provide backup or sync.
- Attached documents are stored by the browser. Large files may exceed available browser storage; save failures are shown.
- The app stores uploaded files but does not parse them or autofill fields.
- Warranty status is informational and depends on the date entered by the user.
- The interface uses native labels, controls, focus styles, and responsive layout. A full screen-reader and cross-browser review remains part of the final manual check.

## Shipping status

The working source, tests, docs, and CI workflow are being prepared locally. Public repository creation and public deployment are the final shipping actions and will be done after the user reviews the concrete result.

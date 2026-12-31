# Codex project evidence pack

**Project:** Home Records Hub  
**Project started:** 2026-12-31  
**Workshop date:** Not recorded here; confirm the exact submission deadline from your workshop date.  
**Project window:** Complete and submit within one month of the workshop date.

## Lifecycle evidence

| Stage | Evidence / result | Status |
| --- | --- | --- |
| Understand | Defined the everyday problem: home manuals, warranty details, and repair history are scattered when someone needs them. | Done |
| Plan | Kept the MVP to local records, attached documents, search, and warranty status. Excluded accounts, sync, OCR, and email reminders. | Done |
| Build | Built a static browser app with IndexedDB storage and a terracotta, blue, and mint interface. | Done |
| Test | Seven automated tests cover date, status, search, validation, sort, and summary behavior. A browser smoke check added a sample record and attachment, searched, refreshed, and deleted the sample. | Done |
| Review | Reviewed local-only storage, warranty status boundaries, safe text rendering, and the responsive layout. Documented known limitations. | Done |
| Document | Added setup, usage, privacy, scope, project plan, and this evidence pack. | Done |
| Ship | Publish a new public GitHub repository and a live static deployment or runnable release. | Pending user review |
| Automate | GitHub Actions runs `npm test` on pushes and pull requests. | Prepared; verify after repository is public |

## Capabilities

- Create home records for appliances, systems, repairs, renovations, warranties, or other items.
- Save optional manual, invoice, or warranty attachments locally in IndexedDB.
- Search item names, types, brands, models, and notes.
- Show active, soon-to-expire, and expired warranty status.
- Delete a record together with its attachment.
- Responsive layout and no runtime dependencies.

## Models and tools

- **Models used:** GPT-6 through Codex for planning, implementation, documentation, and review. Update this section if other models are used during the challenge.
- **Development tools:** Codex, Git, Node.js built-in test runner, and GitHub Actions for continuous integration.
- **External services:** None are required by the app at runtime.

## Test record

Automated and browser smoke check results:

- Browser and version: Chrome, version not captured, local preview at `127.0.0.1`
- Add, attach sample file, search, refresh, delete: passed; temporary sample record and attachment were removed after the check
- Automated test result: `npm test` — 7 passed, 0 failed

## Shipping record

- Public GitHub repository: _pending_
- Live URL or runnable release: _pending_
- Final commit: _pending_
- Submission date: _pending_

# Home Records Hub contributor guide

## Project
- Keep this a small, dependency-free static web app.
- It stores household records and document attachments locally in the browser with IndexedDB.
- Never add real household documents, addresses, serial numbers, or other personal data to source control.
- Keep the terracotta, blue, and mint palette and maintain readable contrast.

## Commands
- Run the automated checks with `npm test`.
- Run `npm start` and open `http://127.0.0.1:4173` in a current browser. IndexedDB must be available.

## Changes
- Put date, search, and record rules in `src/core.js` so they can be tested without a browser.
- Keep browser rendering and storage work in `src/app.js`.
- Add a Node built-in test for each new core rule; do not add dependencies without a clear need.
- Keep setup and known limitations accurate in `README.md`.

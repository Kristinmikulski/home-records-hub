# Home Records Hub

Home Records Hub is a small, private-by-default dashboard for the home details people often need to hunt down: appliance manuals, model information, warranties, contractor details, and repair notes.

**Live demo:** https://holistic-drip-2h93ece.shipstatic.com/

## Use it

1. Download or clone this repository.
2. Install Node.js 20 or newer, run `npm start`, and open `http://127.0.0.1:4173` in a current browser.
3. Add an appliance, home system, repair, renovation, or warranty record. Attach its manual, invoice, or warranty document if you have it.
4. Search by item, brand, contractor, or notes. Warranty dates expiring within 90 days are highlighted.

No package install, account, or external service is required. The included Node server only serves the static app from your computer. Records and attached files are kept in the browser's IndexedDB storage on that device. They are not synced between browsers or backed up automatically. Clearing browser data can remove records. The app does not read uploaded documents to autofill fields.

## Development

- Requirements: Node.js 20 or newer; a current browser.
- Start the app: `npm start`
- Run automated tests: `npm test`
- Manual check: start the app, add a sample record, attach a harmless sample file, search for it, refresh the page, and delete the record.

## Project notes

- [Project plan and review](docs/project-plan.md)
- [Codex evidence pack](docs/evidence-pack.md)
- [Contribution guide](AGENTS.md)

## Privacy

Do not enter confidential information into a public demo. The app stores data locally in the browser. The public repository should contain source and sample-free documentation only, never real household records or uploaded documents.

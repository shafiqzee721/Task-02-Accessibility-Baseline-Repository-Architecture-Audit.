# Public Service Portal — Accessibility Audit & Monorepo Starter

A learning-project deliverable for RabTech Academy Task 02.

## Website reviewed
- **Target:** National Portal of India — https://www.india.gov.in/
- **Review date:** 25 December 2026
- **Scope:** Public homepage content and available public accessibility information.
- **Important limitation:** The live homepage returned a technical-maintenance notice and a 404 message during this review. This prevented a complete interactive audit. Findings below distinguish confirmed observations from checks that still need hands-on verification. No Lighthouse score is claimed.

## Repository architecture

```text
rabtech-accessibility-audit/
├── client/                 # Browser application (React + Vite starter)
│   └── src/
├── server/                 # API application boundary (Node/Express starter)
│   └── src/
├── docs/                   # Audit evidence and architecture documentation
├── tests/                  # Test strategy and future automated tests
├── package.json            # npm workspace root
├── .gitignore
└── README.md
```

## Requirements
- Node.js 20 or newer
- npm 10 or newer

## Setup
```bash
npm install
```

## Run the client
```bash
npm run dev:client
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Run the server
```bash
npm run dev:server
```
The starter API listens on http://localhost:4000.

## Build
```bash
npm run build
```

## Test
```bash
npm test
```
The test command is a placeholder until the test framework is selected.

## First vertical feature slice
Implement an accessible **Government Service Directory**:
1. Show a searchable list of public services.
2. Provide a labelled search field and a clear-search button.
3. Support keyboard-only use and visible focus.
4. Announce result counts using a polite live region.
5. Fetch service data from `GET /api/services`.
6. Add component, API, and accessibility tests.

## Accessibility baseline
Use semantic HTML first. Follow WCAG 2.2 AA as the project target and consult the Government of India GIGW guidance. See `docs/audit-report.md` and `docs/architecture.md`.

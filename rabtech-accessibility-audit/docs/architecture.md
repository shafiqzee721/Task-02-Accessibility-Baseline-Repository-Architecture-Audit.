# Architecture Notes

## Goal

Build a small, maintainable Government Service Directory prototype inspired by the citizen-facing information problem addressed by India.gov.in. This is an independent learning scaffold, not a copy of the government portal and not affiliated with it.

## Boundaries

- `client/`: React user interface, semantic HTML, responsive styling and accessible interaction patterns.
- `server/`: Express API boundary; owns service-catalogue endpoints and future validation/business rules.
- `docs/`: audit evidence, decisions, setup and implementation notes.
- `tests/`: unit, integration, end-to-end and accessibility test plans.

## Request flow

```text
Browser
  |
  v
React client  ---- GET /api/services ----> Express API
  |                                         |
  v                                         v
Accessible UI                         Service data source
```

## First vertical feature slice — searchable service directory

1. API returns a stable service list (`id`, `title`, `description`, `url`, `category`).
2. Client renders semantic service cards.
3. Search input has a persistent visible label.
4. Search filters by title, description and category.
5. Result count is announced through `aria-live="polite"`.
6. Empty state explains how to broaden or clear the search.
7. Keyboard users can reach and operate every control with visible focus.

## Quality gates

- Accessibility: semantic HTML, labels, keyboard operation, visible focus, meaningful accessible names, contrast checks.
- Testing: API tests, component tests, keyboard flow and automated accessibility checks.
- Performance: optimized assets, minimal client bundle and measured Lighthouse reports.
- Security: validate server input, keep secrets in environment variables, apply appropriate security headers before deployment.

## Decisions

- npm workspaces keep client and server in one repository while preserving package boundaries.
- React + Vite is used for a lightweight client starter.
- Express is used for a minimal API starter.
- No database is selected yet; choose one only when persistence requirements are defined.

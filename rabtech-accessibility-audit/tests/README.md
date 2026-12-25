# Test Plan

The test runner is intentionally not configured yet. Suggested next step: add Vitest + React Testing Library for client components and Supertest for API tests; add Playwright for end-to-end keyboard flows.

## Minimum test cases
- Search field has a programmatic label.
- Search results update for matching terms.
- Empty results are announced.
- Every interactive element is reachable in logical Tab order.
- Focus indicator is visible.
- Skip link moves focus to main content.
- API health endpoint returns `{ "status": "ok" }`.
- API services endpoint returns a documented response shape.

# Accessibility Baseline & Repository Architecture Audit

## 1. Audit details

| Field | Details |
|---|---|
| Website | National Portal of India |
| URL | https://www.india.gov.in/ |
| Review date | 25 December 2026 |
| Review scope | Public homepage content, accessibility information and available page text |
| Standard reference | Government of India GIGW guidance; WCAG 2.x principles |
| Audit status | Preliminary / partially blocked |

### Method and limitation

The homepage was opened and its publicly rendered text was reviewed. During the review it showed a 404 message and stated that the portal was under technical maintenance. The extracted page also exposed accessibility controls for contrast, text size, text spacing, line height, hiding images, a big cursor and screen-reader access.

Because the page was in a maintenance state and this environment did not provide a real interactive browser session, a genuine Lighthouse run and a complete Tab / Shift+Tab / screen-reader test could not be performed. Therefore, this report does **not** claim a Lighthouse score or present untested behaviours as confirmed WCAG failures.

## 2. Findings and remediation priorities

Priority meanings: **P1** = blocks access to important content or operation; **P2** = significant usability/accessibility concern; **P3** = improvement or validation task.

### Finding 1 — Homepage availability / maintenance response
- **Priority:** P1
- **Status:** Confirmed observation
- **Evidence:** The homepage returned a `404` message: “The page you’re looking for is not available” and stated that India.gov.in was under technical maintenance.
- **Impact:** Citizens may be unable to reach information and services from the portal.
- **Recommended fix:** Ensure planned maintenance uses a clear, branded maintenance page with an appropriate HTTP status (normally 503 with `Retry-After` when temporary), service-status information, and working links to critical alternative channels. Monitor uptime and test the homepage after deployment.
- **Re-test:** Request the homepage and key service routes; verify status codes, links and recovery.

### Finding 2 — Potentially non-descriptive image names
- **Priority:** P2
- **Status:** Needs DOM / screen-reader verification
- **Evidence:** The extracted homepage representation exposed several graphic links with generic labels such as “Image” rather than meaningful descriptions. Text extraction can simplify image names, so this is a lead to verify, not a confirmed missing-alt defect.
- **Impact:** If the accessible name is generic or empty for informative images, screen-reader users may not understand the destination or content.
- **Recommended fix:** Give informative images concise, contextual alternative text. Use empty alt text (`alt=""`) for decorative images. For linked images, ensure the link has a meaningful accessible name.
- **Re-test:** Inspect the rendered DOM and screen-reader announcement for each image/link.

### Finding 3 — Skip-to-content link not confirmed
- **Priority:** P2
- **Status:** Needs manual verification
- **Evidence:** A skip link was not identifiable in the extracted homepage text. Extraction may omit visually hidden focus-only links, so absence is not confirmed.
- **Impact:** Keyboard users may have to tab through repeated header and navigation controls on every page.
- **Recommended fix:** Provide a visible-on-focus “Skip to main content” link as the first focusable element and point it to the main content landmark.
- **Re-test:** Reload the page, press Tab once, and confirm the skip link appears and moves focus to main content when activated.

### Finding 4 — Keyboard focus order and visible focus not verified
- **Priority:** P1
- **Status:** Manual test blocked / pending
- **Evidence:** The page exposes interactive accessibility controls and navigation links, but the maintenance state prevented a reliable keyboard-only interaction test.
- **Impact:** If any menu, search, carousel or accessibility control cannot be reached, operated or exited with a keyboard, some users may be blocked.
- **Recommended fix:** Ensure all interactive controls are native links/buttons/inputs where possible, use logical DOM order, preserve a clear `:focus-visible` indicator, and avoid keyboard traps.
- **Re-test:** Complete a Tab / Shift+Tab pass; operate menus and controls with Enter/Space/arrow keys as appropriate; verify focus can always leave each component.

### Finding 5 — Heading and landmark structure needs assistive-technology validation
- **Priority:** P2
- **Status:** Needs manual verification
- **Evidence:** The extracted page exposes headings and multiple content areas, but the text view alone cannot establish whether the complete page uses a logical heading hierarchy and programmatic landmarks.
- **Impact:** Poor heading order or missing landmarks can make long public-service pages harder to navigate with screen readers.
- **Recommended fix:** Use one descriptive `h1`, nested headings without skipped levels, and semantic `header`, `nav`, `main` and `footer` landmarks. Label multiple navigation landmarks distinctly.
- **Re-test:** Inspect the accessibility tree and navigate by headings and landmarks using a screen reader.

## 3. Lighthouse and manual test record

| Check | Result |
|---|---|
| Lighthouse Performance | Not run — no score claimed |
| Lighthouse Accessibility | Not run — no score claimed |
| Lighthouse Best Practices | Not run |
| Lighthouse SEO | Not run |
| Keyboard-only navigation | Pending — interactive test unavailable |
| Screen-reader check | Pending |
| Responsive viewport check | Pending |

### How to complete the live test

1. Open `https://www.india.gov.in/` in desktop Chrome when the site is available.
2. Open DevTools → Lighthouse.
3. Select Mobile and Desktop runs as appropriate; run Performance, Accessibility, Best Practices and SEO.
4. Save the Lighthouse report and attach screenshots to this repository.
5. Test keyboard navigation with Tab and Shift+Tab, including the first focusable item, menus, search and footer.
6. Revisit findings 2–5 and change their status to Confirmed / Not reproduced, including screenshot or DOM evidence.

## 4. References

- National Portal of India: https://www.india.gov.in/
- GIGW quick tips: https://guidelines.india.gov.in/quick-tips/
- GIGW accessibility guidance: https://guidelines.india.gov.in/accessibility-guidelines-and-attributes/
- GIGW help / accessibility statement: https://guidelines.india.gov.in/help/
- GIGW performance and testing guidance: https://guidelines.india.gov.in/activity/techniques-and-tools-for-website-speed-optimization/

## 5. Conclusion

The preliminary review identified one confirmed availability issue and four accessibility areas that require direct browser / assistive-technology verification. The accompanying monorepo starter provides separated client, server, documentation and test boundaries. Complete the pending Lighthouse and keyboard tests once the target website is available, then update this report with measured results and screenshots.

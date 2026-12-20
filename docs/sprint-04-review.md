# Sprint 02–03 review and Sprint 04 implementation

## Scope
- Preserved Sprint 03 source and lockfile baseline. Added Geist and Geist Mono 5.3.1 as exact local bundled dependencies; removed obsolete font setup helper.
- Improved homepage spacing, descriptive expertise rows, editorial timeline and footer; kept typography, monochrome palette and 12/8/4 grid.
- Corrected input typing, focusable skip link, mobile drawer scroll locking and current location semantics. Reworked wordmark as HTML live text to improve accessible-name matching, with standalone SVG asset retained.
- Added shared collection metadata, work listing, two 11-section case studies, internal anchor navigation, conceptual architecture diagrams, tech tags, and project links.
- Removed explicit regional authority institution name per portfolio preference; field training remains generic. No GPA.
- Contact form remains disabled with submit guard; resume PDF remains disabled; no fake address or professional link.
- Draft case study content is based on existing supplied project context. Business-rule design and actual live features are distinguished; no unverified performance or adoption metrics.

## Verification
- npm dependencies installed under Node 24.24.0.
- TypeScript/Astro check: 27 files, 0 errors, warnings and hints.
- Static build: 9 routes.
- Local browser tests and automated accessibility scan: see results below.
- Audit result as of 2026-12-20: 4 moderate dependency findings, 0 high and 0 critical. npm proposes a major downgrade of Astro; no forced downgrade or override was applied. Re-evaluate before release. Existing dependency issue remains open.
- No remote updates and no deployment.

## Future acceptance criteria
Actual approved portrait, project screenshots and logos, verified ERDs and technical claims, contact integration, approved resume PDF, complete manual accessibility tests and final security review. Do not publish without final approval.

## Final local test results
- Chromium smoke test: all nine routes at 320, 390, 768, 1024 and 1440px (45 route/viewport combinations); all passed without horizontal overflow.
- Both Geist families loaded locally. 11 heading anchors in each case study matched the contents links.
- Mobile drawer keyboard Escape, focus return and navigation passed; no uncaught JavaScript errors observed in smoke tests.
- Contact send and resume PDF controls correctly disabled in the preview.
- axe-core automated scan: zero violations reported for the selected WCAG 2.0/2.1 A/AA and WCAG 2.2 AA tagged checks on nine routes at 390px and 1440px (18 scans). This is not WCAG conformance certification; manual assistive technology, full interaction and final content checks remain.
- Final code check: 0 errors, 0 warnings, 0 hints; static build successful.

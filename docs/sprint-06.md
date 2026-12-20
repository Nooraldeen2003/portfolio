# Sprint 06 — QA and hardening

Historical baseline: subsequent portrait/project-image changes are documented in `project-media-update.md`. The shared browser-results JSON reflects the most recent run; the Lighthouse scores below describe the original Sprint 06 media baseline.

Scope: the independent `Downloads/Portfolio-V2-Sprint-05-AZ900/portfolio-v2` project only. The approved Dark Precision design is retained. No changes to the old Desktop portfolio, GitHub repositories or live deployments.

## Changes

- Fixed horizontal reflow when text is enlarged to 200%, without clipping overflow or disabling zoom.
- Added explicit keyboard focus wrapping inside the mobile dialog, preserving Escape, focus restoration and breakpoint closure.
- Made the skip link and dialog links explicitly keyboard-focusable on the Windows WebKit test build. Native browser keyboard preferences can differ; see the [Playwright discussion](https://github.com/microsoft/playwright/issues/5609).
- Corrected project-card heading hierarchy on the Work listing while preserving its visual typography.
- Corrected the certificate link's accessible name to start with its visible label, and fixed the missing favicon request using the existing brand SVG.
- Added image dimensions to the portrait and case-study galleries to reserve layout space.
- Matched the personal technical skill list to the supplied resume, retaining its basic-level qualifiers. Project-wide technology lists are separate from personal skill claims.
- Restored the previously supplied public PetSense showcase link. No private repository or implementation files were added.
- Excluded draft content from generated case-study routes, listings and next-project navigation.
- Added page-specific About/Work descriptions, Twitter metadata, Open Graph locale and a referrer policy. Preview `noindex, nofollow` and restrictive robots.txt are intentionally retained.
- Configured Vercel response headers: `nosniff`, same-origin framing (so the resume PDF can still be embedded), restrictive device permissions and referrer policy. These headers are NOT active in Astro's local preview and require deployment verification.
- Patched the transitive `css-what` dependency to 8.1.0 using an npm override. This addresses the [GitHub advisory](https://github.com/advisories/GHSA-4x64-245j-54h4) and related parser advisories. The SVG compatibility test exercises the affected optimization path; no Astro downgrade or forced audit fix was used.
- Added repeatable Playwright/axe tests, browser screenshots, Lighthouse measurement tooling and report exclusions for Git/TypeScript.

## Verification environment

Windows, Node 24.21.0, npm 11.19.0. Static production output served with Astro preview. Browsers are Playwright's Chromium, Firefox and WebKit builds, not physical phones or installed Safari. Tests cover widths 320, 360, 375, 390, 414, 480, 768, 820, 1024, 1280, 1440 and 1920 pixels.

Routes: Home, Work, SAWA, PetSense, About, Contact, Resume, Design System and the explicit 404 document. The 404 document itself is a downloadable static file with HTTP 200; a genuinely missing route is separately required to return HTTP 404.

## Verified results

- Clean `npm ci`: successful after releasing the Windows native-compiler lock; zero known audit vulnerabilities.
- `npm run check`: 31 files, zero errors, warnings or hints.
- `node tests/svg-compatibility.mjs`: passed.
- `npm run build`: successful, 9 static pages.
- Full cross-browser suite: **48 passed** (4.0 minutes), including 324 route/viewport/browser combinations and axe AA/best-practice checks on every route at 320, 768 and 1440 pixels.
- A stricter test doubled every element's computed font size, not only rem sizes. It identified a 9px credential-link overflow in About; this was fixed without clipping content. An intermediate **12-test focused regression run** passed across all three engines (46 seconds). These stronger text-resize checks and the full WCAG A/AA rule tags are included in the final 48-test suite, which also passed after removing the training entries.
- Legacy smoke suite: all 9 routes at 5 widths passed, including explicit Geist/Geist Mono font loading, case-study contents/anchors, drawer interaction, PDF download and contact links.
- Machine-readable final browser results: `docs/qa/playwright.json` (48 expected successes, zero failures).
- Representative mobile, tablet and desktop screenshots were visually reviewed. No design overhaul was made.

| Sprint 06 item | Result / boundary |
| --- | --- |
| Functional testing | Local routes, fragments, assets, PDF and navigation passed; LinkedIn blocks automation. |
| Responsive testing | Passed emulated 320–1920px widths, touch portrait/landscape and enlarged text. Physical-device checks remain a separate acceptance step. |
| Visual QA | Representative screenshots reviewed; approved design preserved. |
| Accessibility | Zero automated AA/best-practice violations in tested states; keyboard and focus checks pass. Full conformance still requires screen-reader/manual review. |
| Performance | Local Lighthouse measurements recorded separately below. |
| Security | Four initial moderate dependency warnings resolved; zero known vulnerabilities after clean install. Host headers await deployment verification. |
| SEO | Descriptions/social metadata checked. Intentional preview noindex remains; production domain/canonical/sitemap are release gates. |
| Content | Personal skills aligned with CV. Incomplete training entry removed from Home/About at the owner's request. |
| Privacy | No backend source, database dumps or secrets found in scanned output. Owner explicitly approved retaining the supplied CV, including phone/location. |
| Production build | Static build succeeds and production output has been exercised in all three engines. |

## Final mobile Lighthouse measurements

Collected sequentially on the final production build, after the browser suite stopped:

| Route | Performance | LCP | CLS |
| --- | --- | --- | --- |
| Home | 99/100 | 1.94s | 0 |
| About | 99/100 | 1.59s | 0 |
| Work | 100/100 | 1.59s | 0.00035 |
| PetSense | 99/100 | 1.21s | 0.00177 |

Accessibility and Best Practices scored 100/100 on all four measured routes. Console-error checks now pass after the favicon fix; the certificate label mismatch is resolved. These are automated local scores, not a WCAG certification or a prediction of live-network results.

SEO scored 66/100 because indexing is intentionally blocked in this preview. This is a release configuration gate, not silently reported as a production SEO pass. Responsive-image delivery and request-chain improvements remain Lighthouse optimization opportunities (estimated image savings approximately 27–135KiB per measured route); image quality and the approved visual design were retained. Re-measure on the final host.

Raw reports: `docs/qa/lighthouse-.json`, `lighthouse-about-.json`, `lighthouse-work-.json`, `lighthouse-work-petsense-.json`.

## Content and privacy review

- The public asset directory contains only branding, WebP images, robots.txt and the supplied resume. No SQL dumps, backend source, environment files or source maps were found in production output.
- All 13 WebP images were checked for EXIF, XMP and IPTC metadata; none of those metadata blocks were present.
- Checked SAWA's cropped gallery screenshot and the PetSense gallery presentation. No private database diagrams are published. Screenshots remain product UI previews rather than technical implementation documentation.
- Tests require no cookies, localStorage or sessionStorage entries after visiting the routes. Fonts are served locally; there is no contact-form backend or analytics integration.
- The original resume remains unchanged. The owner explicitly approved keeping this version, including its phone number and location.
- The generic `Trainee / Field training programme` entries were removed from Home and About at the owner's explicit request because their organization and dates were incomplete.
- GitHub profile, public PetSense showcase, certificate file page and SAWA returned HTTP 200 during external-link checks. LinkedIn returned HTTP 999 (automation blocked), so its availability is unverified, not marked as a broken link.
- Certificate download link is to the original existing GitHub PDF file page; the local resume PDF was parsed successfully and contains readable resume text.

## Release gates and limitations

This report is local QA evidence, not a claim that the site is defect-free or fully WCAG-certified. Automated axe checks cover detectable WCAG 2.0/2.1/2.2 AA issues and best practices; keyboard, focus, reflow and visual checks supplement them. Native screen-reader testing (for example NVDA/VoiceOver), physical iOS/Android checks and owner review of factual claims remain separate acceptance steps.

Before public release: approve the final domain/base path, configure canonical URLs/social image/sitemap, intentionally remove preview indexing restrictions, and verify HTTPS, response headers, cache behavior and external links on the deployed host. The component playground is a local QA route, not a release navigation item.

## Reproduce

See the README QA commands. Stop project dev/preview servers before `npm ci` on Windows; the running native Astro compiler can lock its `.node` file. The original dev server was stopped temporarily to complete a clean installation, and local development preview was restored afterward. Only this project's server was affected.

`npm test` builds no source itself: run `npm run build` first. Tests start and stop an isolated production preview on port 4322. Generated screenshots, traces and HTML reports live in ignored `test-results/` and `playwright-report/`. Lighthouse JSON reports live in `docs/qa/` and record local simulated mobile measurements, not real-user field data.

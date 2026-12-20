# Approved design and technical baseline

- Direction: Dark Precision, Monochrome accent #E5E7EB, Geist and Geist Mono, Precision Wordmark.
- Editorial Grid: desktop/tablet/mobile 12/8/4 columns, 4px spacing unit, 4px radius.
- Classic navigation; mobile side drawer; fluid typography; WCAG 2.2 AA target, 44–48px touch targets.
- Personal Editorial homepage and Editorial Cards.
- Sitemap: Home, Work, SAWA, PetSense, About, Contact, Resume.
- Case studies: Project Overview; Problem & Solution; My Role & Contributions; System Architecture; Database Design; Business Logic & Core Features; Technology Stack; Development Process; Challenges & Decisions; Results & Achievements; Project Gallery & Links.
- About: Engineering & Entrepreneurship, Editorial Timeline, Categorized Tags, no GPA; Volunteering & Community Engagement; Languages; Currently Learning; Professional Interests; Personal Philosophy.
- Contact: Editorial Split; resume Preview & Download, ATS-friendly; Editorial Footer.
- Stack: Astro + TypeScript + CSS, static output, reusable components and design tokens, content collections. Vercel only after release approval.
- Local branch: redesign/v2; no remote operations or deployment during current sprint.

## Implementation
1. Foundation: project configuration, folders, basic routes, collection schema, initial CSS tokens and reusable shell.
2. Design system: finalized tokens, local Geist fonts, logo/wordmark, accessible responsive components.
3. Core pages: Home, Work, About, Contact, Resume responsive layouts.
4. Case studies: SAWA and PetSense, including verified technical documentation.
5. Content and integrations: approved media, resume, contact workflow and metadata.
6. QA: accessibility, responsive/device checks, link checks, performance, content review.
7. Release: integration and deployment only after explicit approval.

## Verification boundaries
Sprint 01 is a foundation, not production-ready UI. Draft project content, final fonts, real project screenshots, portrait, verified roles and achievements, and resume files are deliberately deferred. No WCAG conformance claim is made until QA. The new repository is independent of the old portfolio history.

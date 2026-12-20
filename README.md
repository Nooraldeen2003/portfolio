# Nooraldeen Alnasarat — Portfolio

The adopted English-language portfolio: Astro, TypeScript and CSS, original project media, PetSense and SAWA case studies, resume and contact links. Responsive static output; no backend, database, analytics or contact-form service.

This replaces the previous HTML implementation **in the same repository**, preserving its Git history. The old version is archived at [`codex/legacy-portfolio-461e130`](https://github.com/Nooraldeen2003/portfolio/tree/codex/legacy-portfolio-461e130), commit `461e130`. The retained `assets/docs/Microsoft_Azure_Fundamentals_AZ-900.pdf` keeps the existing GitHub certificate link working.

## Develop and verify

Use Node.js **24.x** and npm. Fonts and approved public media/resume are included.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro (normally localhost:4321). Verification:

```sh
npm run check
npm run build
npx playwright install chromium firefox webkit
npm test
npm audit
```

Tests use their own preview on port 4322; stop an existing Astro preview for this folder first. On Windows, stop dev before `npm ci` to avoid locking the native compiler. Generated reports, dependency folders, private local notes, deployment artifacts and ZIP files are ignored by Git.

## Vercel — prepared, not deployed

Root `vercel.json` sets Astro, `npm ci`, `npm run build`, `dist`, legacy URL redirects and security headers. Node is pinned to 24.x. Automatic Git-triggered deployments are disabled (`git.deploymentEnabled: false`) so pushing does not publish a Vercel release on the owner's behalf.

Generate a standalone manual-deployment folder:

```sh
npm run prepare:vercel
```

The local artifact is **`vercel/ready/.vercel/output/`**. This command does not log in, create/link a project, upload or deploy. Read [the owner's deployment guide](vercel/README.md). The generator/configuration are tracked; generated ready folders and ZIP files stay local.

Local/preview builds default to `noindex`. The manual release package enables indexing for public pages; the playground and 404 stay unindexed. Vercel production builds also enable indexing unless `PUBLIC_INDEX_SITE=false` is set. Set `PUBLIC_SITE_URL` to the final HTTPS origin for canonical URLs; Vercel's production-domain environment variable is used automatically when available. Local builds never invent a domain.

Routes: `/`, `/work/`, `/work/petsense/`, `/work/sawa/`, `/about/`, `/contact/`, `/resume/`. The unindexed `/design-system/` is a component playground. Unknown routes return a custom 404, not the homepage.

## Boundaries

The owner approved the original CV with its contact details. The supplied SAWA screenshot contains names/avatars: review permissions before public release if these are not demo accounts. Private application source, internal schemas, environment files and local review notes are not publication assets.

Historic QA reports are in `docs/`; automated local checks are not WCAG certification or live-host verification. No new GitHub repo, deployment credentials or automatic Vercel deploy workflow is required. Existing GitHub Pages settings are not changed; a source-root migration to Astro does not by itself configure GitHub Pages to build Astro.

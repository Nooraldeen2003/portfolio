# Adopted portfolio and manual Vercel handoff

- Repository remains `Nooraldeen2003/portfolio`; no new GitHub repository was created.
- Previous published version: commit `461e13080c5b501f18348341a847098ac823a132`, preserved in `codex/legacy-portfolio-461e130` and a separate local legacy ZIP. Git history is retained; no force-push is needed.
- Canonical local working folder: `Downloads/portfolio`. The original Sprint 05/06 working folder was not deleted.
- The approved portfolio UI, supplied media, resume and project copy were adopted without implementing the deferred recruiting-content review. Local review notes are excluded from Git and Vercel.
- The legacy GitHub certificate file path is preserved. Redirects are configured for old HTML page paths and the old CV path on the future Vercel host.
- Root Vercel configuration uses Astro static output and Node 24.x. Git-triggered Vercel deployments are disabled; no Vercel login, project creation/linking, deployment, DNS change or promotion was performed.
- `.gitattributes` explicitly treats PDFs, images and archives as binary. The staged CV blob was checked against the unchanged working file; the generated release CV was also byte-compared with the supplied public PDF.

## Verification for this migration

- Clean install: success; zero known npm audit vulnerabilities at install time.
- Astro check: 39 files, zero errors, warnings or hints.
- Static build: success, 9 pages plus robots.txt.
- An initial broad browser run encountered 120-second test timeouts and was stopped; it is **not** reported as a successful 60-test run. The long 20-route media matrix now has a 240-second test-runner budget. Production animations and user-facing timing were not changed.
- Final focused serial run: **24 passed**, zero skipped, failures or flaky tests, across Chromium/Firefox/WebKit (8.8 minutes). This covers all local links/assets/metadata/storage, keyboard focus, enlarged text, touch navigation, hover/reset, reduced motion, original-color portraits and grouped uncropped galleries with automated accessibility checks.
- Manual release artifact: **48 static files**; HTML references, indexing policies, route/redirect targets, PDF bytes, headers and custom 404 passed the local artifact verifier. These checks do not replace live-host verification after the owner deploys.

## Owner handoff

Run `npm run prepare:vercel`, then `node scripts/verify-vercel.mjs` to rebuild/verify the local `vercel/ready` artifact. Follow `vercel/README.md` to deploy it yourself. The artifact and its ZIP are intentionally not committed; their source generator is committed. Any final domain must be chosen by the owner; no fake canonical domain is embedded in a local package.

GitHub Pages settings were not modified. Updating an Astro source tree on main does not configure the old GitHub Pages site to build Astro. The new public hosting step is the owner's Vercel deployment.

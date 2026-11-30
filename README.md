# AMAFH Employment portal

An English recruitment website and job portal for AMAFH Employment Services L.L.C.
Jobs are managed by the AMAFH team. Companies register for free, receive account
approval and submit hiring requests. They cannot publish jobs themselves.

The cPanel deployment uses verified GitHub builds and an isolated Passenger app.
See [deployment operations](docs/deployment.md) for paths, checks and rollback.

## Run locally

Use Node.js 26.13.1 LTS and Docker Desktop locally. CI also tests the hosting
runtime, Node.js 24.22.3 LTS. This workspace has an isolated
database, a local Mailpit inbox and a ClamAV scanner. On this computer, start the app with:

```powershell
.\scripts\dev.ps1
```

Open [the website](http://localhost:3000),
[the brand kit](http://localhost:3000/brand-kit) or
[the local inbox](http://127.0.0.1:58025). The development command processes queued
local emails every 30 seconds. These messages go to Mailpit, not real recipients.

For a stable local review without development reloads, run `npm run build`, then
`npm run preview`. This uses the same local database and email inbox.

For a fresh checkout, use these steps after installing the required Node runtime:

```powershell
npm ci
npm run setup:local
docker compose up -d
npm run db:migrate
npm run policies:seed
npm run admin:create
npm run dev
```

`.env` holds unique local secrets and the initial administrator credentials.
It is ignored by Git. Do not copy development credentials into production.

## What is implemented

- Server rendered vacancies with search, filters, pagination, expiry and accurate
  JobPosting data.
- Verified email accounts, password reset, private CVs and candidate profiles.
- Saved jobs, daily job alerts, application history, withdrawal and interview updates.
- Company approval and hiring requests handled by AMAFH.
- Recruitment stages, private notes, candidate search and team role management.
- Draft, approval, publication, editing and closing controls for vacancies.
- A policy library with 32 individual drafts and an administrator editor.
- Privacy and cookie pages, essential cookie preferences and a branded asset kit.
- A database email queue, bounded worker, retries, delivery view and health endpoint.
- A three scene hero slideshow with manual controls, touch support and autoplay
  that pauses for hover, focus, hidden tabs and reduced motion.
- Animated headings, scroll reveals, restrained image parallax and a browsable
  industry carousel.
- Themed, accessible dropdown menus throughout filters and portal forms.
- Expanded service, industry, company, account and policy content with relevant imagery.

No real jobs, client testimonials, placement figures or certifications are seeded.
Policy drafts remain private until an administrator approves publication.
The SVG logo exports contain the original raster artwork. They are not vector
tracings.

`docs/imagery-plan.json` records all 24 completed custom images and the prompt set.
The final set uses the built-in image generator with the owner's approved casting.
WebP assets live in `public/images/generated` and are mapped
deliberately to each page. Unknown image keys fail explicitly instead of silently
repeating the recruitment photo. Images are illustrative and are not evidence of
actual AMAFH staff, premises, clients, projects or certifications.

## Content

Read [the owner's writing guide](docs/human-content-writing-instructions.md)
before changing any copy. `AGENTS.md` makes that a project rule.
[The content review](docs/content-review.md) records the rewrite and facts that
still need owner confirmation.

The website uses plain English, short sentences and page specific information.
Em dashes, invented proof and keyword stuffing are excluded.

## Check changes

```powershell
npm run check
npm run typecheck
npm test
npm run build
```

With the local development server running, use `npm run test:e2e`. Browser tests
are restricted to the dedicated local database. They remove their own fixtures.
Private traces, CVs, backups and environment files stay outside Git.

## Hosting

Read [the deployment notes](docs/deployment.md) before using cPanel.
The production Node version, SMTP sender, file scanner and private storage still
need verification and configuration. Existing mail accounts, mail settings, DNS
mail records and SSL files are outside deployment scope.

Public company directories, payments and Google Indexing API delivery are not
implemented. They should be added only if the operating model needs them.

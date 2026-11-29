# AMAFH Employment portal

Project brief recorded on 29 November 2026, Asia/Dubai.

## Confirmed requirements

- A complete employment and recruitment portal for AMAFH Employment in the UAE.
- Modern, advanced functionality using current stable, supported tools.
- Strong technical SEO, responsive layouts, accessible interactions, and fast pages.
- Development in `E:\Projects\amafh-employment-web`, versioned in the existing
  GitHub repository, with cPanel Node.js hosting as the production target.
- Reuse the supplied AMAFH logo and appropriate images from the imported library.
- Protect the existing production email service and SSL configuration.

## Confirmed operating model

- Only the AMAFH recruitment team creates and publishes job vacancies.
- The launch website is English only.
- Employer registration is initially free and requires administrator approval.
- Employer accounts submit hiring requirements; AMAFH manages vacancy publication
  and recruitment. Employers cannot publish jobs directly.
- No invented package prices or payment collection. Billing can be introduced
  after the commercial model is set.

## Public website

- Home page with job search as the main candidate action.
- Job directory with keyword, emirate, category, employment type, workplace,
  salary, and sorting controls in the URL.
- Individual vacancy pages with requirements, benefits, employer details, expiry,
  and an authenticated application flow.
- Employer directory and public profiles for approved organizations.
- Recruitment services, industries, about, contact, and career guidance content.
- Curated location and category pages with useful content rather than empty
  automatically generated doorway pages.

## Candidate systems

- Registration, email verification, sign-in, password reset, and sign-out.
- Profile and work preferences, private CV upload, saved vacancies, and job alerts.
- Application submission, duplicate prevention, status history, and withdrawal.
- Interview details, in-app notifications, and account management.

## Employer and recruitment systems

- Company profile submission and administrator approval.
- Employer hiring requests, followed by AMAFH-managed job drafts, publishing,
  closing, and expiry.
- Applicant tracking with screening, shortlist, interview, offer, hired, and
  rejected stages; internal notes stay private to authorized staff.
- Authorized CV access for applicants to the organization's vacancies.
- Interview scheduling and notifications, with times displayed in Asia/Dubai.

## Administrator systems

- Real aggregate reporting, users and roles, employer approval, and job moderation.
- Content management, SEO metadata, categories, and location settings.
- Audit records for important administration and recruitment actions.
- Notification delivery monitoring and background processing.

## SEO behavior

- Server-rendered public content and stable readable vacancy URLs.
- Unique titles and descriptions, canonicals, and Open Graph metadata.
- XML sitemap and robots rules reflecting the real publication state.
- Organization, BreadcrumbList, and accurate JobPosting structured data.
- Expired and closed jobs cannot accept applications and do not retain active
  JobPosting markup.
- Private account and recruiting routes are not indexed.
- Google Indexing API integration requires the owner's project credentials; code
  must not claim successful indexing or guaranteed rankings without evidence.

## Security and operational behavior

- Database-backed sessions, server-side roles, input validation, and rate limits.
- Private CV storage, size and type validation, and access-controlled downloads.
- No credentials or candidate documents in Git or the public assets directory.
- Configurable SMTP and delivery queue; no real messages sent during setup.
- Isolated local database and development mail testing, without changing unrelated
  containers or production databases.
- Backups, migrations, repeatable builds, health checks, and cPanel startup guidance.

## Release conditions

- Core workflows pass automated authorization and end-to-end checks.
- Desktop, mobile, focus, form, and reduced-motion checks are complete.
- Production database, SMTP, file storage, initial administrator, and public
  business content are configured and reviewed.
- Live deployment is a separate reviewable step after the local application works.

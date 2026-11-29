# cPanel deployment

The application is local. No production application, database, mail or SSL changes
have been made during this build.

## Before deployment

Verify the actual Node runtime available to Passenger. The project currently uses
Node 26.13.1 LTS. Production Node support is still unverified. Do not bypass an
unsupported runtime with an untested version change.

Confirm the business contact details, service scope, privacy notice and terms.
The 32 policy pages stay drafts. Publishing a policy requires administrator
approval. Certification pages need source evidence.

Create a separate portal database and a database user with access only to it.
MariaDB 10.11.20 matches the verified hosting database engine. Never reuse a
mail service database or another application’s database.

Configure HTTPS application and authentication origins, a unique auth secret,
SMTP sender credentials, private upload storage and a reachable ClamAV scanner.
Production uploads fail closed if scanning is unavailable. Local development
accepts validated documents with an explicit unscanned local status.

## Files and startup

Use a dedicated application root such as
`/home/amafhemployment/amafh-portal`. Keep uploads outside the public website root,
for example `/home/amafhemployment/amafh-portal-private/uploads`.

Deploy reviewed source, package files, migrations, public assets and the verified
production build. Do not deploy `.tools`, backups, local database data, test
traces, `.env` from development or private candidate files from this computer.
Set production environment values separately on the server.

Run `npm ci`, `npm run db:migrate` and `npm run policies:seed` with the intended
production database. Provision the first administrator using `admin:create` with
unique production credentials. The bootstrap command refuses to promote an
existing public account.

Register the Passenger application with startup file `app.cjs` and production
environment. Validate the host’s application URL integration before switching
the live domain. Preserve `public_html/.well-known` and SSL validation paths.
This repository does not include a script that clears the web root.

## Background work

Run `scripts/worker.ts` through the installed `tsx` runtime from the application
root once per minute. Use the verified production Node binary and set the working
directory. The worker sends queued emails, retries failures and prepares due
daily job alerts. It uses database leases to handle overlapping runs.

Delivery is at least once. A fixed message ID helps identify retries, but it is
not a guarantee that an SMTP provider will deduplicate a message.

## Release checks

- Check `/api/health`, the homepage and the sitemap over the real HTTPS domain.
- Complete email verification, reset, employer approval and a real recruitment
  acceptance check with authorised test accounts.
- Verify private document download permissions and scanner availability.
- Confirm the sender can deliver mail and the worker is running.
- Check pages on desktop and mobile. Confirm closed jobs reject applications and
  remove active JobPosting markup.
- Review database and private file backup/recovery procedures.

The existing mailboxes, email settings, DNS mail records and SSL files remain
outside application deployment scope.

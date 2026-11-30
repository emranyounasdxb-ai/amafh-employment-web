# cPanel deployment

The live application uses cPanel Passenger on `amafhemployment.ae`.
Deployment only writes to the portal directories listed below. It does not clear
the web root or change mailbox, DNS or SSL configuration.

## Runtime and builds

The host provides Node.js 24.22.3 LTS and AlmaLinux 8.10 with glibc 2.28.
CI tests Node 24.22.3 and Node 26.13.1. The latest Next.js native compiler needs
newer Linux libraries than this host has. Production builds therefore run on
GitHub with Turbopack. The server installs locked dependencies and runs the
completed build. No server operating system packages need to change.

On a push to `main`, the Portal checks workflow runs formatting checks, type
checks, tests and builds on both Node versions. Only after both jobs pass does
it publish the Node 24 build as `amafh-next-build.tgz` on a `deploy-<commit>`
GitHub prerelease. The archive contains `.next`, excluding its build cache.
It contains no hosting environment file, database dump or candidate documents.

The cPanel runner polls `main` every minute. It requires a successful workflow
for that exact push commit and verifies the release asset's SHA-256 digest.
Pending checks are polled at most once every two minutes. No GitHub token,
hosting password or SSH deployment key is stored in the public repository.

It exports the tracked source into a new release directory, downloads the build,
installs dependencies, runs migrations and seeds unpublished policy drafts.
A temporary loopback server checks the database and key routes. Only a healthy
release becomes `current`. Passenger restarts through `tmp/restart.txt`.
After initial registration, the runner also checks the live HTTPS health endpoint
and the exact commit header. It restores the previous release if that check fails.

## Business content

Confirm the business contact details, service scope, privacy notice and terms.
The 32 policy pages stay drafts. Publishing a policy requires administrator
approval. Certification pages need source evidence.

## Files and startup

Paths are relative to `/home/amafhemployment`:

| Path                                    | Purpose                                              |
| --------------------------------------- | ---------------------------------------------------- |
| `repositories/amafh-employment-web`     | GitHub source clone                                  |
| `amafh-portal/app.js`                   | Fixed Passenger bootstrap                            |
| `amafh-portal/tmp/restart.txt`          | Passenger restart signal                             |
| `amafh-deploy/releases/<commit>-<time>` | Source, dependencies and built application           |
| `amafh-deploy/current`                  | Active release symlink                               |
| `amafh-deploy/previous`                 | Previous working release symlink                     |
| `amafh-deploy/production.env`           | Owner-only production secrets                        |
| `amafh-deploy/logs`                     | Private deployment, smoke and worker logs            |
| `amafh-deploy/clamav`                   | App-only scanner, signatures and private Unix socket |
| `amafh-portal-private/uploads`          | Private candidate documents                          |

The dedicated database and its user are both named `amafhemployment_portal`.
That user has access only to this portal database. The existing WordPress
database, mail directories, mail DNS records and SSL paths are not deployment targets.

Deploy reviewed source, package files, migrations, public assets and the verified
production build. Do not deploy `.tools`, backups, local database data, test
traces, `.env` from development or private candidate files from this computer.
Set production environment values separately on the server.

Production secrets are generated on the server. Each release links to the private
environment file. Never copy the local `.env` into production or commit it.
The primary portal administrator uses `admin@amafhemployment.ae`. Portal login
credentials are separate from the existing mailbox password.

Passenger registers the fixed `amafh-portal` root, the primary domain, base URI `/`
and production mode. It discovers `app.js`. The bootstrap reads `current`, loads
the private environment and starts that release's `app.cjs`.
`public_html/.well-known` and certificate validation paths stay in place.

## Background work

The deployment runner and mail worker run once per minute with separate locks.
The worker uses cPanel's existing `/usr/sbin/sendmail` executable through Exim.
It sends portal verification, reset and notification messages as AMAFH. It does
not change mailbox passwords, mail routing, DKIM, SPF or mail service settings.
Existing crontab entries are preserved.

The app-only ClamAV daemon uses an owner-only Unix socket. The supervisor checks
it every five minutes. FreshClam updates signatures every six hours. CV uploads
fail closed if scanning is unavailable. The local Docker scanner still uses TCP.

Delivery is at least once. A fixed message ID helps identify retries, but it is
not a guarantee that an SMTP provider will deduplicate a message.

## Checks and troubleshooting

`/api/health` checks the portal database. `X-AMAFH-Release` identifies the running
commit. It does not contain credentials. Failed builds and release directories
are retained for diagnosis. The runner does not delete old releases.

```sh
tail -n 40 ~/amafh-deploy/logs/deploy.log
cat ~/amafh-deploy/deployed-commit
curl -fsSI https://amafhemployment.ae/api/health
```

The deployment utilities are installed outside the release tree. Changes to
`deploy/cpanel-pull.py`, the fixed bootstrap or background shell scripts must also
be installed to their corresponding operational paths after review.

## Rollback

Pause automatic deployment before a manual rollback:

```sh
touch ~/amafh-deploy/paused
python3 - <<'PY'
from pathlib import Path
import os, uuid
state = Path.home() / 'amafh-deploy'
target = (state / 'previous').resolve(strict=True)
temporary = state / ('.rollback-' + uuid.uuid4().hex)
os.symlink(str(target), str(temporary))
os.replace(str(temporary), str(state / 'current'))
(Path.home() / 'amafh-portal/tmp/restart.txt').touch()
PY
```

Check the live health endpoint and correct the failing commit in GitHub.
Rename `paused` to a dated archive name when ready to resume. A code rollback
does not reverse database migrations. Future migrations must keep the previous
release compatible. Destructive schema changes need a separate migration plan.

## Acceptance checks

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

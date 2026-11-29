# Portal architecture

## Verified environment

The repository initially contained only project documentation and imported media.
There was no existing application framework to preserve.

On 29 November 2026, the production cPanel account reported:

- cPanel 138.0, Apache 2.4.71, Linux x86_64.
- MariaDB 10.11.20.
- Application Manager with Phusion Passenger application registration available.

The installed production Node.js version has not yet been verified. Node.js 26
LTS is the preferred application runtime; an unsupported runtime must not be used
to work around a hosting restriction. Production runtime configuration will be
verified before deployment, without changing mail or SSL services.

## Selected application stack

Stable package versions verified from the package registry on 29 November 2026:

| Area                             | Tool                                         |
| -------------------------------- | -------------------------------------------- |
| Rendering and application routes | Next.js 16.4.6 App Router                    |
| User interface                   | React 19.3.1                                 |
| Types                            | TypeScript 7.0.2                             |
| Styles                           | Tailwind CSS 4.3.5 with shared design tokens |
| Authentication                   | Better Auth 1.7.29                           |
| Database access                  | Drizzle ORM 0.45.4 and mysql2 3.24.6         |
| Schema migrations                | Drizzle Kit 0.31.11                          |
| Validation                       | Zod 4.6.7                                    |
| Icons                            | Phosphor React 2.1.10                        |
| Formatting and linting           | Biome 2.6.9                                  |
| Automated checks                 | Vitest 5.1.2 and Playwright 1.65.1           |

The lockfile is the source of truth for exact dependency versions. Future updates
must be tested rather than accepted merely because a newer version exists.

## Application shape

Use one modular Node.js application with clear public, candidate, employer, and
administrator route boundaries. Keep business rules and authorization in server
services, not only in hidden navigation or client-side controls.

Use the MySQL-compatible database already supported by cPanel. Create a dedicated
portal database and user at deployment; do not reuse or modify another application
database. Local development must use an isolated database container.

Public pages render on the server. Client components are limited to interactions
that need them. Database filtering and pagination keep job searches bounded.

CV files live in private storage outside `public/`. The application streams a file
only after checking the candidate's ownership or the recruiter's access to the
specific application. A CV path is never a public asset URL.

Notifications use a durable delivery queue so application changes do not depend
on an SMTP server responding inside a web request. A bounded worker can run from
cPanel cron; production delivery requires explicitly configured sender credentials.

## Deployment boundary

Deploy the application in a dedicated directory such as `amafh-portal` under the
cPanel user's home. The approved web-root integration must preserve `.well-known`
and existing SSL validation. No deployment step may clear the cPanel home directory,
mail storage, account configuration, or certificate files.

## Primary references

- [Next.js self hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [Better Auth](https://www.better-auth.com/docs)
- [Drizzle ORM MySQL](https://orm.drizzle.team/docs/get-started-mysql)
- [cPanel Application Manager](https://docs.cpanel.net/cpanel/software/application-manager/)
- [Node.js releases](https://nodejs.org/en/about/previous-releases)
- [Google JobPosting guidance](https://developers.google.com/search/docs/appearance/structured-data/job-posting)

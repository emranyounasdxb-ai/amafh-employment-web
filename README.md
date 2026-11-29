# AMAFH Employment Web

Source repository for the AMAFH Employment website.

## Project workspace

- Local folder: `E:\Projects\amafh-employment-web`
- GitHub: https://github.com/emranyounasdxb-ai/amafh-employment-web
- Main branch: `main`
- Planned hosting: cPanel with Node.js support, as confirmed by the project owner.

## Current status

The local workspace is connected to GitHub. Application development has not started;
the framework, dependencies, and application commands have not been selected yet.
cPanel deployment is not configured.

Legacy WordPress images are available in `media/originals/`. See
[the media inventory](media/README.md) for the source metadata and full local
uploads backup.

## Development workflow

Develop and verify changes locally, then commit and push them to GitHub.
Local edits are saved to GitHub only after a commit and push; this is not automatic.

Keep credentials, production environment files, and hosting access details outside
the repository. A sanitized `.env.example` can document required variable names
when the application is added.

## Deployment planning

Configure deployment after the application is ready and the hosting domain,
available Node.js version, application root, startup method, and required
environment variables are known.

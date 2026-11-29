# AMAFH site UI audit

Reviewed on 29 November 2026 in the local production preview.

## Coverage

- 26 public and account routes, including every service and industry page.
- All 32 policy drafts, with public access still blocked.
- 17 portal states at 1440, 375 and 320 pixels, producing 51 recorded views.
- Public mobile layouts also checked at 768 pixels.

Portal coverage includes empty and populated candidate dashboards, company
registration, pending and approved employers, recruitment overview, application
management, candidate records, job creation and editing, open and closed vacancies,
policy management, policy editing and administration.

## Findings and corrections

| Finding                                                                                    | Correction                                                                                                                                 |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| The global reset overrode component spacing and link defaults.                             | Reset styles now live in the base layer. Shared component rules control their own rhythm.                                                  |
| All five service pages lost their list markers.                                            | Service lists have explicit markers, aligned edges and consistent spacing. Ordinary content lists have semantic defaults.                  |
| Text links looked like ordinary paragraphs on service, industry, policy and account pages. | Inline links have a visible underline. Related service actions form one aligned group.                                                     |
| Headings and paragraphs crowded together on long pages.                                    | Sora headings, Manrope text, consistent reading widths and paragraph spacing. Terms and policy pages use numbered sections and navigation. |
| Pointer clicks created an unwanted focus outline.                                          | Pointer and keyboard input are distinguished. Keyboard focus and the skip link remain available.                                           |
| Portal buttons and fields differed from the public theme.                                  | Shared button, input, select and file control styles use the same tokens. Form introductions have a clear gap before fields.               |
| Workspace navigation lacked a current page indicator.                                      | Navigation uses readable tabs with an active state and aria-current.                                                                       |
| The employer header used a candidate image.                                                | The employer workspace uses its own hiring image.                                                                                          |
| Missing image keys silently repeated a recruitment photo.                                  | The fallback is removed. Unknown keys fail explicitly. Each page has intentional image placement.                                          |
| Old image URLs could keep draft photos in the cache.                                       | All 24 final WebP assets use versioned filenames. Images follow the owner's casting direction.                                             |
| The brand kit described the previous font and paper colour.                                | Its wording and colour value match the current site.                                                                                       |

## Validation

- Production build and TypeScript checks pass.
- Formatting and static checks pass.
- Five unit tests and eight browser workflow tests pass.
- No broken or repeated editorial images were found in the public route review.
- No missing list cues or unstyled text links were found by the focused style checks.
- No page overflow, broken images or off-page controls were recorded across the 51 portal views.
- Test accounts and test vacancies were removed after the run.

The browser workflows cover company approval, job publication, private CV access,
applications, interview updates, withdrawal, closure and role access. Email tests
use local Mailpit. Existing production email and SSL settings were not changed.

## Reproduce

Run `node scripts/review-pages.mjs` against the local production preview for public
pages and policy drafts. Run Playwright with `AMAFH_UI_AUDIT=1` to capture portal
states while using its isolated local fixtures. Reports and screenshots are written
under `artifacts/pages` and `artifacts/workspaces` and are excluded from Git.

Final images are in `public/images/generated`. The built-in generation prompt set
and output paths are recorded in `docs/imagery-plan.json`. These are illustrative
images, not photographs of actual AMAFH staff, premises or clients.

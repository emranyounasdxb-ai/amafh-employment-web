# AMAFH Employment portal

## Product and hosting boundaries

- Build the AMAFH Employment job portal in this repository and local workspace.
- Preserve all existing production email accounts, mailbox data, email settings,
  DNS mail records, SSL certificates, private keys, and certificate validation paths.
- Keep application deployment isolated from cPanel account and mail directories.
- Never delete hosting files as part of application development or deployment.
- Never commit credentials, private CVs, database dumps, or hosting backups.
- Implement real server-side persistence and authorization for portal workflows.
  Do not present localStorage, mock authentication, or sample data as production systems.

## Design

Read and apply `C:/Users/emran/.agents/skills/landing-page-design/SKILL.md`
before making website or UI design decisions. User directions and approved brand
requirements override skill defaults. Preserve the supplied AMAFH logo.

Use only supplied facts for jobs, testimonials, employer verification, customer
logos, metrics, prices, guarantees, or offer terms. Production starts with honest
empty states until administrators publish real content.

Check desktop and mobile layouts, keyboard focus, forms, links, and reduced motion.

Use Sora for headings and Manrope for body text. Keep long pages in clearly spaced
sections with readable line lengths and aligned columns. Pointer clicks should not
create focus outline boxes; retain a clear indicator for keyboard navigation.

Generated people photos must depict South Asian, Filipino or African professionals
in contemporary workwear. The owner does not want Arab people or Emirati national
dress in these images. Apply this to background figures too. Use distinct relevant
images within each page. Never fall back to the same generic recruitment photo.

## Content writing

Before writing, rewriting, editing or reviewing any project content, read
`docs/human-content-writing-instructions.md`. This is the owner's supplied guide.
Apply it to public pages, policy drafts, metadata, FAQs, forms, account screens,
notifications and email copy. Use straightforward English and short, naturally
varied sentences. Do not use em dashes. Write for the reader first. Use SEO terms
where they help, without repeating keywords or following one template on every
page. Never invent company experience, outcomes, certifications or commitments.
Policy pages stay drafts until the owner approves their actual wording.

## Engineering

- Use current stable, supported dependencies and commit the dependency lockfile.
- Verify library APIs with current primary documentation and installed types.
- Use role checks on the server for every protected read and mutation.
- Store CVs outside public assets and authorize every download.
- Keep public jobs server-rendered with canonical URLs and accurate structured data.
- Apply JobPosting data only to actual published vacancies that accept applications.
- Keep account pages, admin pages, application details, and search combinations out
  of search indexes.
- Run type checks, relevant automated tests, and a production build before handoff.

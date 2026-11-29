# AMAFH Employment brand kit

The owner supplied five transparent PNG originals (6.png to 10.png). The
original artwork is preserved in `public/brand`. SVG exports frame the transparent
canvas using a viewBox; their embedded artwork remains the original PNG, not a
vector tracing. The website favicon uses the supplied A mark.

## Logo use

- Light surfaces: `logo-light.svg`, dark lettering and coloured A.
- Dark surfaces: `logo-dark.svg`, white lettering and coloured A.
- Compact identity: `mark.svg`, including browser favicon.
- Wordmark only: `wordmark-light.png` and `wordmark-dark.png`.
- Keep clear space at least the height of the lowercase dot around the logo.
- Do not stretch, rotate, recolour, outline or put effects over the artwork.
- The colour transitions inside the original logo remain part of that artwork.

## Colour

| Role           | Value   | Use                                                     |
| -------------- | ------- | ------------------------------------------------------- |
| Brand pink     | #F633A3 | Supplied artwork reference and large decorative details |
| Action magenta | #A20B70 | Accessible filled controls with white text              |
| Ink            | #202020 | Primary type                                            |
| Paper          | #FAF9F6 | Main surface                                            |
| White          | #FFFFFF | Fields and navigation                                   |
| Muted ink      | #59545A | Supporting text                                         |
| Rule           | #D4CCD2 | Nonessential separators                                 |
| Field edge     | #817780 | Input boundaries                                        |

Action magenta is a website accessibility adaptation of the logo pink. It is not
a replacement colour for the logo. All live UI colours resolve from CSS tokens.

## Typography and layout

Manrope is the only interface font, weights 400, 600 and 700. Headings use sentence
case. Type follows the Tailwind default scale. Space follows the user approved
2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80 and 96 pixel scale. Large headings carry
the visual identity. Photographic compositions pair warm paper with charcoal and
pink. Job listings remain readable and practical. Controls have visible keyboard focus,
honest pending states and specific inline errors.

Use a flat light canvas and restrained magenta. Dark sections use #181818.
Background gradients, fake proof, decorative status dots and stock counters are
excluded. Motion is limited to transform and opacity with reduced motion support.

The current custom direction adds large editorial photographs, cut corner and arch
compositions, small branded details and a three scene slideshow. Hero text arrives
in masked lines. Scroll reveals play once. Moving content pauses for reduced motion.
Bright pink controls use dark text; the deeper magenta is used for small text and focus.
Dropdown menus use the same paper, pink selection, radius and typography as the rest
of the interface. Native keyboard and form behavior is handled by Radix Select.

## Voice

Professional, direct and helpful. Describe the next action and its real result.
Never promise placement, a response deadline or a salary that was not provided.
Only real published vacancies appear publicly. Employer accounts are free at
launch and require administrator approval. AMAFH publishes every vacancy.

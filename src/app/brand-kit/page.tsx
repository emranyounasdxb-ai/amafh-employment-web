import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
export const metadata = { title: "AMAFH brand kit", robots: { index: false, follow: false } };
export default function BrandKit() {
  return (
    <div className="page container">
      <div className="page-intro">
        <h1>
          The AMAFH
          <br />
          brand kit.
        </h1>
        <p>Use these logos, colours and icons when creating AMAFH materials.</p>
      </div>
      <div className="brand-previews">
        <figure>
          <img
            src="/brand/logo-light.svg"
            alt="AMAFH logo for light backgrounds"
            width="600"
            height="203"
          />
          <figcaption>
            <a href="/brand/logo-light-web.png" download>
              Download light background logo
            </a>
          </figcaption>
        </figure>
        <figure className="dark-preview">
          <img
            src="/brand/logo-dark.svg"
            alt="AMAFH logo for dark backgrounds"
            width="600"
            height="203"
          />
          <figcaption>
            <a href="/brand/logo-dark-web.png" download>
              Download dark background logo
            </a>
          </figcaption>
        </figure>
      </div>
      <section className="brand-colours">
        <h2>Brand colours</h2>
        <div className="swatches">
          {[
            ["pink", "Brand pink", "#F633A3"],
            ["magenta", "Action magenta", "#A20B70"],
            ["ink", "Ink", "#202020"],
            ["paper", "Paper", "#FAF9F6"],
          ].map(([c, label, hex]) => (
            <div key={c}>
              <span className={`swatch swatch-${c}`} />
              <strong>{label}</strong>
              <span>{hex}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="editorial-split">
        <div>
          <h2>
            Sora headings.
            <br />
            Manrope text.
          </h2>
          <p className="lede">Your next role starts here.</p>
        </div>
        <div className="prose">
          <p>
            Use the supplied logo without stretching or recolouring it. Use dark lettering on light
            surfaces and white lettering on dark surfaces.
          </p>
          <p>
            Use Sora for headings and Manrope for body text. Pink comes from the logo. Main buttons
            pair brand pink with dark text. Deeper magenta highlights links and keyboard focus.
          </p>
          <Link href="/jobs" className="button">
            Find jobs
          </Link>
        </div>
      </section>
      <section className="brand-icons">
        <h2>Favicon and app icons</h2>
        <div>
          <BrandMark className="kit-brand-mark" label="AMAFH A mark" />
          <nav aria-label="Brand icon downloads">
            {[32, 48, 180, 192].map((s) => (
              <a key={s} href={`/brand/icon-${s}.png`} download>
                {s} × {s} PNG
              </a>
            ))}
            <a href="/brand/mark-web.png" download>
              512 × 512 PNG
            </a>
            <a href="/brand/mark.svg" download>
              SVG wrapper
            </a>
          </nav>
        </div>
      </section>
      <p className="notice">
        The SVG files contain PNG artwork sized for the website. Original PNG files are also kept in
        the project. These exports are not traced vector drawings.
      </p>
    </div>
  );
}

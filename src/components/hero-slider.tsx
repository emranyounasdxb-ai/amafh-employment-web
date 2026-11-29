"use client";

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "@phosphor-icons/react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { EditorialImage as Image } from "@/components/editorial-image";
import { scene } from "@/lib/imagery";

const slides = [
  {
    title: "Good work.",
    line: "Starts with you.",
    description:
      "Find your next role in the UAE. Bring your experience. We’ll help you take the next step.",
    link: "/register",
    action: "Create your profile",
    tab: "Find your next role",
    image: scene("recruitment").src,
    alt: scene("recruitment").alt,
    note: "A place for your experience.",
  },
  {
    title: "Your people.",
    line: "Your next chapter.",
    description:
      "A new project. A growing team. Tell us who you need and let’s start with the right brief.",
    link: "/employers",
    action: "Build your team",
    tab: "Find your next hire",
    image: scene("employer").src,
    alt: scene("employer").alt,
    note: "Make room for the right people.",
  },
  {
    title: "More to hiring.",
    line: "Less to manage.",
    description:
      "Recruitment, staffing and HR support. Talk through the work your business needs to get done.",
    link: "/services",
    action: "Explore our services",
    tab: "Support your business",
    image: scene("hr").src,
    alt: scene("hr").alt,
    note: "People behind your next project.",
  },
];

export function HeroSlider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(true);
  const startX = useRef<number | null>(null);
  const running = !paused && !hovered && !focused && !reduced && visible;
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    const visibility = () => setVisible(!document.hidden);
    sync();
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % slides.length), 7500);
    return () => clearTimeout(timer);
  }, [running, active]);
  function change(index: number) {
    setActive((index + slides.length) % slides.length);
  }
  const slide = slides[active];
  return (
    <section className="home-hero" aria-label="Jobs, people and business support">
      <section
        className={`hero-stage ${running ? "is-playing" : ""}`}
        aria-roledescription="carousel"
        aria-label="AMAFH introduction"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div className="hero-copy" key={`copy-${active}`} aria-live={running ? "off" : "polite"}>
          <p className="hero-context">
            <BrandMark className="hero-context-mark" />
            People. Work. Possibility.
          </p>
          <h1>
            <span className="heading-mask">
              <span>{slide.title}</span>
            </span>{" "}
            <span className="heading-mask hero-accent">
              <span>{slide.line}</span>
            </span>
          </h1>
          <p className="hero-description">{slide.description}</p>
          <Link href={slide.link} className="hero-text-link">
            {slide.action}
            <ArrowUpRight size={24} aria-hidden="true" />
          </Link>
        </div>
        <div
          className="hero-art"
          onTouchStart={(event) => {
            startX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (startX.current === null) return;
            const distance = event.changedTouches[0].clientX - startX.current;
            if (Math.abs(distance) > 60) change(active + (distance < 0 ? 1 : -1));
            startX.current = null;
          }}
        >
          <div className="hero-art-grid" aria-hidden="true" />
          <div className="hero-photo-frame">
            {slides.map((item, index) => (
              <div
                className={`hero-image-slide ${index === active ? "is-active" : ""}`}
                key={item.image}
                aria-hidden={index !== active}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 55vw"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
          <svg className="hero-trail" viewBox="0 0 600 480" fill="none" aria-hidden="true">
            <path d="M-25 360C90 490 230 300 165 255C100 210 66 334 182 351C314 371 360 229 474 183C548 153 585 167 636 206" />
            <path d="m609 174 29 34-44 10" />
          </svg>
          <div className="hero-photo-note" key={`note-${active}`}>
            <span aria-hidden="true">↗</span>
            <p>{slide.note}</p>
          </div>
          <Link
            className="hero-roundel"
            href="#opportunities"
            aria-label="Explore job opportunities"
          >
            <ArrowDown size={28} aria-hidden="true" />
            <span>Make your move</span>
          </Link>
          <div className="hero-art-caption">
            <span>Based in Dubai.</span>
            <span>Looking ahead.</span>
          </div>
        </div>
        <div className="hero-search">{children}</div>
        <div className="hero-slider-controls">
          <div className="slide-tabs">
            {slides.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                aria-label={`Show slide ${index + 1}: ${item.tab}`}
                aria-pressed={active === index}
                onClick={() => change(index)}
              >
                <span>0{index + 1}</span>
                <span>{item.tab}</span>
                <span className="slide-progress" key={`${slide.tab}-${item.tab}`} />
              </button>
            ))}
          </div>
          <div className="slider-arrows">
            <button
              className="icon-button"
              type="button"
              aria-label="Previous slide"
              onClick={() => change(active - 1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label="Next slide"
              onClick={() => change(active + 1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}

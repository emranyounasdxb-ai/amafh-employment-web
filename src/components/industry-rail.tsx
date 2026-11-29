"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Buildings,
  HardHat,
  ShieldCheck,
  Truck,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useRef } from "react";
import { EditorialImage as Image } from "@/components/editorial-image";
import { scene } from "@/lib/imagery";

const sectors = [
  {
    slug: "construction",
    title: "Construction",
    detail: "People behind the next project.",
    Icon: HardHat,
    graphic: "construction",
  },
  {
    slug: "security",
    title: "Security",
    detail: "The people you depend on.",
    Icon: ShieldCheck,
    graphic: "security",
  },
  {
    slug: "cleaning-facilities",
    title: "Cleaning & facilities",
    detail: "Keeping the everyday running.",
    Icon: Buildings,
    graphic: "facilities",
  },
  {
    slug: "transport-logistics",
    title: "Transport & logistics",
    detail: "People who keep things moving.",
    Icon: Truck,
    graphic: "logistics",
  },
];

export function IndustryRail() {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.scrollBy({
      left: direction * (rail.current.clientWidth * 0.75),
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section className="sector-section section-space">
      <div className="container section-head" data-reveal="up">
        <div>
          <p className="section-label">Different industries. Shared ambition.</p>
          <h2>
            The work changes.
            <br />
            <span className="muted-heading">People make it happen.</span>
          </h2>
        </div>
        <div className="rail-buttons">
          <button
            type="button"
            className="round-button"
            aria-label="Previous industries"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={24} />
          </button>
          <button
            type="button"
            className="round-button"
            aria-label="Next industries"
            onClick={() => move(1)}
          >
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
      <div ref={rail} className="sector-rail container" data-reveal="up">
        {sectors.map(({ slug, title, detail, Icon, graphic }, index) => (
          <Link href={`/industries/${slug}`} className={`sector-card sector-${graphic}`} key={slug}>
            <div className="sector-card-top">
              <span>0{index + 1}</span>
              <ArrowUpRight size={26} aria-hidden="true" />
            </div>
            <div className="sector-graphic" aria-hidden="true">
              <Image
                src={
                  scene(
                    slug === "cleaning-facilities"
                      ? "facilities"
                      : slug === "transport-logistics"
                        ? "logistics"
                        : slug,
                  ).src
                }
                alt=""
                fill
                sizes="(max-width: 760px) 80vw, 30vw"
              />
              <div className="sector-orbit" />
              <div className="sector-orbit orbit-two" />
              <Icon size={72} weight="light" />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="container rail-footnote">
        <p>From the first brief to the next hire.</p>
        <Link href="/industries" className="text-link">
          Explore all industries
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

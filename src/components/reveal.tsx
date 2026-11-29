"use client";
import { useEffect, useRef } from "react";
export function Tagline() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = ref.current?.querySelectorAll(".tagline-line > span");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("word-visible");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 1 },
    );
    words?.forEach((word) => {
      word.classList.add("word-waiting");
      observer.observe(word);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <p className="tagline" ref={ref}>
      {["Save your CV.", "Track your progress."].map((line, n) => (
        <span className="tagline-line" key={line}>
          {line.split(" ").map((word, i) => (
            <span key={word} style={{ transitionDelay: `${(i + n * 3) * 80}ms` }}>
              {word}{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

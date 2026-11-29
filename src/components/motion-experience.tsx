"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function MotionExperience() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    function onPointer() {
      root.dataset.inputMethod = "pointer";
    }
    function onKeyboard(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (
        [
          "Tab",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Home",
          "End",
          "PageUp",
          "PageDown",
          "Escape",
        ].includes(event.key)
      ) {
        root.dataset.inputMethod = "keyboard";
      }
    }
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("keydown", onKeyboard, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("keydown", onKeyboard, true);
    };
  }, []);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    root.dataset.route = pathname;
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    function updateParallax() {
      frame = 0;
      if (preference.matches) return;
      for (const element of parallax) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > innerHeight) continue;
        const offset = Math.max(-32, Math.min(32, (rect.top - innerHeight / 2) * -0.045));
        element.style.setProperty("--parallax-y", `${offset}px`);
      }
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    }
    function start() {
      observer?.disconnect();
      root.dataset.motion = preference.matches ? "reduced" : "ready";
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-revealed", "true");
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
      );
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        observer?.observe(element);
      });
      onScroll();
    }
    start();
    preference.addEventListener("change", start);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", start);
      window.removeEventListener("scroll", onScroll);
      parallax.forEach((element) => {
        element.style.removeProperty("--parallax-y");
      });
    };
  }, [pathname]);
  return null;
}

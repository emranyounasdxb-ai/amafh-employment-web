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
    const root = document.documentElement;
    const scope = document.querySelector("main");
    if (!scope) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const marks = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    let frame = 0;
    let phase = 0;
    function update() {
      frame = 0;
      if (preference.matches || document.hidden) return;
      const positions = [...visible].map((element) => {
        const rect = element.parentElement!.getBoundingClientRect();
        const large = element.matches(".page-art-mark, .image-brand-mark");
        const limit = large ? 12 : 2;
        const offset = (rect.top + rect.height / 2 - innerHeight / 2) * (large ? -0.035 : -0.008);
        return { element, offset: Math.max(-limit, Math.min(limit, offset)) };
      });
      for (const { element, offset } of positions) {
        element.style.setProperty("--brand-scroll-y", `${offset.toFixed(2)}px`);
      }
    }
    function schedule() {
      if (!frame && !preference.matches && !document.hidden) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          element.dataset.brandVisible = String(entry.isIntersecting);
          if (entry.isIntersecting) visible.add(element);
          else visible.delete(element);
        }
        schedule();
      },
      { rootMargin: "32px" },
    );
    function collect() {
      for (const element of marks) {
        if (element.isConnected) continue;
        observer.unobserve(element);
        marks.delete(element);
        visible.delete(element);
      }
      scope!.querySelectorAll<HTMLElement>(".brand-mark").forEach((element) => {
        if (marks.has(element)) return;
        element.style.setProperty("--brand-phase", `${-(phase++ % 8)}s`);
        marks.add(element);
        observer.observe(element);
      });
    }
    function sync() {
      root.dataset.brandMotion = preference.matches
        ? "reduced"
        : document.hidden
          ? "paused"
          : "ready";
      if (preference.matches || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        if (preference.matches) {
          marks.forEach((element) => {
            element.style.removeProperty("--brand-scroll-y");
          });
        }
      } else schedule();
    }
    const mutations = new MutationObserver(collect);
    collect();
    sync();
    mutations.observe(scope, { childList: true, subtree: true });
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      for (const element of marks) {
        element.style.removeProperty("--brand-scroll-y");
        element.style.removeProperty("--brand-phase");
        delete element.dataset.brandVisible;
      }
      delete root.dataset.brandMotion;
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

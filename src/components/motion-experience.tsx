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
    const driftProperties = [
      "--brand-phase",
      "--brand-duration",
      ...[1, 2, 3].flatMap((point) =>
        ["x", "y", "r"].map((axis) => `--brand-drift-${axis}-${point}`),
      ),
    ];
    function random(min: number, max: number) {
      return min + Math.random() * (max - min);
    }
    function wander(element: HTMLElement) {
      const direction = Math.random() < 0.5 ? -1 : 1;
      const points = [
        [direction * random(0.5, 1), random(-1, -0.5), random(0.3, 1)],
        [-direction * random(0.5, 1), random(0.3, 0.8), random(-1, -0.3)],
        [random(-0.7, 0.7), random(-1, -0.4), random(-0.7, 0.7)],
      ];
      points.forEach((point, index) => {
        point.forEach((value, axis) => {
          element.style.setProperty(
            `--brand-drift-${["x", "y", "r"][axis]}-${index + 1}`,
            value.toFixed(3),
          );
        });
      });
    }
    function nextDrift(event: AnimationEvent) {
      if (event.animationName !== "brand-drift" || !(event.target instanceof HTMLElement)) return;
      if (marks.has(event.target)) wander(event.target);
    }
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
        const duration = random(5, 7.5);
        element.style.setProperty("--brand-duration", `${duration.toFixed(2)}s`);
        element.style.setProperty("--brand-phase", `${-random(0, duration).toFixed(2)}s`);
        wander(element);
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
    scope.addEventListener("animationiteration", nextDrift as EventListener);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      scope.removeEventListener("animationiteration", nextDrift as EventListener);
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      for (const element of marks) {
        element.style.removeProperty("--brand-scroll-y");
        driftProperties.forEach((property) => {
          element.style.removeProperty(property);
        });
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

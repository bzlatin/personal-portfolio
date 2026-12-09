"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Writes scroll progress to a CSS custom property so the choreography lives
 * in CSS. `cover`: 0 when the element's top hits the viewport bottom, 1 when
 * its bottom leaves the top. `pin`: 0 → 1 across a tall element's sticky
 * travel. `enter`: 0 → 1 while the element's top crosses the viewport.
 * Without JavaScript or with reduced motion the property stays unset and CSS
 * falls back to the finished state.
 */
export function ScrollVar({
  as: Tag = "div",
  mode = "cover",
  name = "--p",
  children,
  ...rest
}: {
  as?: ElementType;
  mode?: "cover" | "pin" | "enter";
  name?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  // `enter` on a stage also needs the raw value for children; nothing extra here.
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let near = false;
    let last = -1;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pin") p = -rect.top / Math.max(1, rect.height - vh);
      else if (mode === "enter") p = (vh - rect.top) / vh;
      else p = (vh - rect.top) / (vh + rect.height);
      p = Math.min(1, Math.max(0, p));
      if (Math.abs(p - last) < 0.0004) return;
      last = p;
      el.style.setProperty(name, p.toFixed(4));
    };
    const onScroll = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.removeProperty(name);
    };
  }, [mode, name]);

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}

"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Marks its element `data-in` the first time it enters the viewport. Elements
 * that start below the fold are armed first, so without JavaScript everything
 * simply renders in its finished state.
 */
export function InView({
  as: Tag = "div",
  children,
  className,
  margin = "0px 0px -18% 0px",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  margin?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.82) return;
    el.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = "";
        observer.disconnect();
      },
      { rootMargin: margin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [margin]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

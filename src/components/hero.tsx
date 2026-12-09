"use client";

import { useEffect, useRef } from "react";
import { PortraitField } from "./portrait-field";
import { Arrow } from "./icons";
import { site } from "@/data/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let target = 0;
    let eased = -1;
    // Ease toward the scroll position so wheel steps read as one continuous move.
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      target = Math.min(1, Math.max(0, -rect.top / travel));
      if (eased < 0) eased = target;
      eased += (target - eased) * 0.16;
      if (Math.abs(target - eased) < 0.0004) eased = target;
      progress.current = eased;
      el.style.setProperty("--s", eased.toFixed(4));
      if (eased !== target) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero"
      aria-labelledby="hero-name"
    >
      <div className="hero-pin">
        <div className="hero-field">
          <PortraitField progress={progress} inverted={false} />
        </div>

        <h1 id="hero-name" className="hero-name">
          <span>Ben</span>
          <span>Zlatin</span>
        </h1>

        <div className="hero-copy">
          <p className="hero-role">
            Software engineer and product builder. {site.role}, and founder of
            Tended and Push/Pull.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#work">
              See the work <Arrow dir="down" />
            </a>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

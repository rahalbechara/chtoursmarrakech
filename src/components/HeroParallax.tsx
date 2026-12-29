"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type HeroParallaxProps = {
  children: ReactNode;
};

export function HeroParallax({ children }: HeroParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    function update() {
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      // Subtle parallax: the element moves a fraction of the scroll distance.
      el.style.transform = `translateY(${y * 0.12}px)`;
    }
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="will-change-transform">{children}</div>;
}

"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

// Scroll-reveal wrapper — IntersectionObserver + CSS transitions. The proven
// SAFE mechanism: content is VISIBLE by default, only genuinely below-fold
// items are hidden, each reveals independently, a hard safety timer force-shows
// everything, and reduced-motion never hides anything.
//
// LES TERRASSES DU BELDI MOTION SIGNATURE: a BUOYANT rise — items lift 20px and
// fade in over 0.55s with a small overshoot settle (back-ease), staggered
// briskly like plates arriving at a lively rooftop table. Snappier and springier
// than the riads' slow drift/scale; this restaurant reads alive, not hushed.
export function Reveal({
  children,
  as = "div",
  className,
  stagger = 0.09,
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Scoped query: only THIS wrapper's marked children (never the whole page).
    const found = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const items = found.length ? found : [root];

    const below = items.filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9
    );
    if (!below.length) return;

    // Beldi signature: a brisk, lively rise. The liveliness comes from a larger
    // travel (20px), a short duration and a tight stagger — with a smooth strong
    // ease-out-quint deceleration (no bounce/overshoot). Distinct from the riads'
    // slow 0.7s fade-and-scale settle.
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    below.forEach((el, i) => {
      const d = (delay + i * stagger).toFixed(2);
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = `opacity 0.5s ease-out ${d}s, transform 0.55s ${ease} ${d}s`;
    });

    const show = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    below.forEach((el) => io.observe(el));

    // Hard safety: never leave content stranded.
    const safety = window.setTimeout(() => below.forEach(show), 3000);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      below.forEach(show);
    };
  }, [delay, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

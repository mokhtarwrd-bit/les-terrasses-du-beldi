"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { copy, t } from "@/lib/copy";
import { PHONE, MAPS_DIRECTIONS, localePath, type Lang } from "@/lib/site";
import { Img } from "./Img";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Home hero — the golden-hour rooftop moment. GSAP gives the sunset image a
// gentle parallax drift as the page scrolls (purposeful depth, not decoration);
// fully skipped under prefers-reduced-motion. Content is server-rendered text,
// never hidden behind the animation.
export function HeroSunset({ lang }: { lang: Lang }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Slow parallax on the backdrop as you scroll away from the hero.
      gsap.to(".hero-media", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      // Buoyant intro for the headline stack.
      gsap.from(".hero-in", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });
    },
    { scope }
  );

  const r = copy.hero;
  return (
    <section ref={scope} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <div className="hero-media absolute inset-0 will-change-transform">
        <Img
          src="/img/hero/hero-sunset-terrace-koutoubia.webp"
          alt={
            lang === "fr"
              ? "La terrasse au coucher du soleil avec vue sur le minaret de la Koutoubia"
              : "The rooftop terrace at sunset with a view of the Koutoubia minaret"
          }
          fill
          priority
          imgClassName="kenburns"
          position="center"
          sizes="100vw"
        />
      </div>
      {/* Warm legibility wash: transparent up top, deepening to clay/indigo. */}
      <div className="absolute inset-0 bg-gradient-to-b from-clay/35 via-clay/10 to-indigo/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-clay/40 to-transparent" />

      <div className="shell relative flex h-full flex-col justify-end pb-24 md:pb-28">
        <div className="max-w-2xl">
          <p className="hero-in eyebrow text-saffron">{t(r.eyebrow, lang)}</p>
          <h1 className="hero-in font-display h-display mt-4 text-4xl text-plaster sm:text-5xl md:text-[4.2rem]">
            {t(r.headline, lang)}
          </h1>
          <p className="hero-in mt-5 max-w-xl text-base leading-relaxed text-plaster/85 md:text-lg">
            {t(r.subhead, lang)}
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${PHONE}`}
              className="rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-plaster shadow-lift-lg transition-transform hover:-translate-y-0.5 hover:bg-terracotta-deep"
            >
              {t(copy.cta.reserve, lang)}
            </a>
            <a
              href={localePath(lang, "/menu")}
              className="rounded-full border border-plaster/50 px-7 py-3.5 text-sm font-semibold text-plaster transition-colors hover:bg-plaster hover:text-clay"
            >
              {t(copy.cta.viewMenu, lang)}
            </a>
            <a
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-semibold text-plaster/80 underline-offset-4 hover:text-saffron hover:underline sm:inline"
            >
              {t(copy.cta.directions, lang)}
            </a>
          </div>

          <div className="hero-in mt-8 flex items-center gap-2 text-sm text-plaster/80">
            <span className="text-saffron">★</span>
            <span className="font-semibold">{t(r.ratingLine, lang)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

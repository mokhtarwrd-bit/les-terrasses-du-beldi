"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { copy, t } from "@/lib/copy";
import { PHONE, altLocalePath, localePath, type Lang } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function Nav({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Solid-on-scroll via an IntersectionObserver sentinel (no scroll listener —
  // smoother, and keeps the taste-skill pre-flight clean).
  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:36px;pointer-events:none;";
    document.body.appendChild(sentinel);
    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(sentinel);
    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, []);

  // Close the mobile sheet on route change.
  useEffect(() => setOpen(false), [pathname]);

  const nav = copy.nav;
  const links = [
    { href: localePath(lang, "/"), label: t(nav.home, lang) },
    { href: localePath(lang, "/about"), label: t(nav.about, lang) },
    { href: localePath(lang, "/menu"), label: t(nav.menu, lang) },
    { href: localePath(lang, "/contact"), label: t(nav.contact, lang) },
  ];
  const isActive = (href: string) =>
    href === localePath(lang, "/") ? pathname === href : pathname.startsWith(href);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-plaster/95 shadow-lift backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-20">
        <a href={localePath(lang, "/")} aria-label="Les Terrasses Du Beldi, accueil">
          <Wordmark tone={solid ? "clay" : "plaster"} compact />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold transition-colors ${
                solid ? "text-clay" : "text-plaster"
              } ${isActive(l.href) ? "opacity-100" : "opacity-75 hover:opacity-100"}`}
            >
              {l.label}
              {isActive(l.href) && <span className="mt-0.5 block h-px w-full bg-terracotta" />}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={altLocalePath(lang, pathname)}
            className={`text-xs font-bold uppercase tracking-wide ${
              solid ? "text-clay-soft" : "text-plaster/80"
            } hover:text-terracotta`}
          >
            {lang === "fr" ? "EN" : "FR"}
          </a>
          <a
            href={`tel:${PHONE}`}
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-plaster shadow-lift transition-colors hover:bg-terracotta-deep"
          >
            {t(copy.cta.reserve, lang)}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${solid ? "text-clay" : "text-plaster"}`}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <>
                <path d="M4 7h16" strokeLinecap="round" />
                <path d="M4 12h16" strokeLinecap="round" />
                <path d="M4 17h16" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="border-t border-clay/10 bg-plaster md:hidden">
          <nav className="shell flex flex-col py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`border-b border-clay/10 py-3 font-display text-xl text-clay ${
                  isActive(l.href) ? "text-terracotta" : ""
                }`}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-4 flex items-center justify-between">
              <a href={altLocalePath(lang, pathname)} className="text-sm font-bold uppercase text-clay-soft">
                {lang === "fr" ? "English" : "Français"}
              </a>
              <a
                href={`tel:${PHONE}`}
                className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-plaster"
              >
                {t(copy.cta.call, lang)}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

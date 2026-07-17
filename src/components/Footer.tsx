import { copy, t } from "@/lib/copy";
import {
  ADDRESS,
  MAPS_DIRECTIONS,
  PHONE,
  PHONE_INTL_DISPLAY,
  WHATSAPP,
  localePath,
  type Lang,
} from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function Footer({ lang }: { lang: Lang }) {
  const nav = copy.nav;
  const links = [
    { href: localePath(lang, "/"), label: t(nav.home, lang) },
    { href: localePath(lang, "/about"), label: t(nav.about, lang) },
    { href: localePath(lang, "/menu"), label: t(nav.menu, lang) },
    { href: localePath(lang, "/contact"), label: t(nav.contact, lang) },
  ];
  return (
    <footer className="bg-indigo text-plaster">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <Wordmark tone="plaster" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-plaster/70">
            {t(copy.footer.tagline, lang)}
          </p>
          <p className="mt-4 text-sm text-plaster/70">{ADDRESS}</p>
        </div>

        <div>
          <h3 className="eyebrow text-saffron">{t(copy.nav.menu, lang)}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-plaster/80 hover:text-saffron">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-saffron">{t(copy.nav.contact, lang)}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${PHONE}`} className="text-plaster/80 hover:text-saffron">
                {PHONE_INTL_DISPLAY}
              </a>
            </li>
            <li>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-plaster/80 hover:text-saffron">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="text-plaster/80 hover:text-saffron">
                {t(copy.cta.directions, lang)}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-plaster/15">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-plaster/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Les Terrasses Du Beldi. {t(copy.footer.rights, lang)}</p>
          <p>{t(copy.footer.credit, lang)}</p>
        </div>
      </div>
    </footer>
  );
}

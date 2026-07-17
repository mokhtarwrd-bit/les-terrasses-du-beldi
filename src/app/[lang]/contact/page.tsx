import type { Metadata } from "next";
import { copy, t } from "@/lib/copy";
import {
  ADDRESS,
  GEO,
  MAPS_DIRECTIONS,
  MAPS_LISTING,
  PHONE,
  PHONE_INTL_DISPLAY,
  SITE_URL,
  WHATSAPP,
  type Lang,
} from "@/lib/site";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata({ params }: { params: { lang: Lang } }): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  const seo = copy.seo.contact;
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title[lang],
    description: seo.description[lang],
    alternates: { languages: { fr: "/fr/contact", en: "/en/contact" } },
  };
}

export default function Contact({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const c = copy.contactSection;
  const mapSrc = `https://www.google.com/maps?q=${GEO.lat},${GEO.lng}&z=16&output=embed`;

  return (
    <>
      <section className="bg-indigo pb-16 pt-28 text-plaster md:pb-24 md:pt-36">
        <div className="shell">
          <p className="eyebrow text-saffron">{t(c.eyebrow, lang)}</p>
          <h1 className="font-display h-display mt-3 max-w-2xl text-4xl md:text-6xl">{t(c.title, lang)}</h1>
          <p className="mt-4 max-w-xl text-plaster/80">{t(c.body, lang)}</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Details + actions */}
          <Reveal>
            <div data-reveal className="space-y-8">
              <Row label={t(c.addressLabel, lang)}>
                <a href={MAPS_LISTING} target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">
                  {ADDRESS}
                </a>
              </Row>
              <Row label={t(c.phoneLabel, lang)}>
                <a href={`tel:${PHONE}`} className="hover:text-terracotta">{PHONE_INTL_DISPLAY}</a>
              </Row>
              <Row label={t(c.hoursLabel, lang)}>
                <span>{t(c.hoursValue, lang)}</span>
              </Row>

              <div className="flex flex-wrap gap-3 pt-2">
                <a href={`tel:${PHONE}`} className="rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-plaster shadow-lift transition-transform hover:-translate-y-0.5">
                  {t(copy.cta.call, lang)}
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full border border-clay/25 px-7 py-3.5 text-sm font-semibold text-clay transition-colors hover:border-terracotta hover:text-terracotta">
                  {t(copy.cta.whatsapp, lang)}
                </a>
                <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="rounded-full border border-clay/25 px-7 py-3.5 text-sm font-semibold text-clay transition-colors hover:border-terracotta hover:text-terracotta">
                  {t(copy.cta.directions, lang)}
                </a>
              </div>

              <Img
                src="/img/exterior/facade-signage.webp"
                alt={lang === "fr" ? "Enseigne Les Terrasses Du Beldi Rooftops" : "Les Terrasses Du Beldi Rooftops signage"}
                ratio="16/10"
                className="rounded-arch shadow-lift"
              />
            </div>
          </Reveal>

          {/* Map */}
          <Reveal>
            <div data-reveal className="overflow-hidden rounded-arch shadow-lift-lg">
              <iframe
                title={lang === "fr" ? "Carte · Les Terrasses Du Beldi" : "Map · Les Terrasses Du Beldi"}
                src={mapSrc}
                className="h-[420px] w-full lg:h-full lg:min-h-[520px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-clay/10 pb-5">
      <p className="eyebrow text-terracotta">{label}</p>
      <p className="mt-2 text-lg text-clay">{children}</p>
    </div>
  );
}

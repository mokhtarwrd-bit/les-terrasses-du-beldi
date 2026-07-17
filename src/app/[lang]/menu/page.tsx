import type { Metadata } from "next";
import { copy, t } from "@/lib/copy";
import { PHONE, SITE_URL, type Lang } from "@/lib/site";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

export async function generateMetadata({ params }: { params: { lang: Lang } }): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  const seo = copy.seo.menu;
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title[lang],
    description: seo.description[lang],
    alternates: { languages: { fr: "/fr/menu", en: "/en/menu" } },
  };
}

export default function Menu({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const m = copy.menu;

  return (
    <>
      {/* Header */}
      <header className="relative flex h-[46svh] min-h-[320px] items-end overflow-hidden">
        <Img src="/img/food/food-moroccan-platter.webp" alt={lang === "fr" ? "Assortiment de plats marocains" : "Assortment of Moroccan dishes"} fill priority position="center" />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo/90 via-clay/40 to-clay/20" />
        <div className="shell relative pb-12">
          <p className="eyebrow text-saffron">{t(m.eyebrow, lang)}</p>
          <h1 className="font-display h-display mt-3 text-4xl text-plaster md:text-6xl">{t(m.title, lang)}</h1>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p data-reveal className="mx-auto max-w-2xl text-center text-sm text-clay-soft">
              {t(m.note, lang)}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {m.categories.map((cat, ci) => (
              <Reveal key={ci} className="break-inside-avoid">
                <div data-reveal>
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-2xl text-clay md:text-3xl">{t(cat.name, lang)}</h2>
                    <span className="h-px flex-1 bg-clay/15" />
                  </div>
                  <ul className="mt-5 space-y-4">
                    {cat.items.map((item, ii) => (
                      <li key={ii} className="flex items-baseline gap-3">
                        <span className="text-clay">{t(item, lang)}</span>
                        <span className="h-px flex-1 translate-y-[-2px] border-b border-dotted border-clay/25" />
                        <span className="whitespace-nowrap font-semibold text-terracotta">{item.price} DH</span>
                      </li>
                    ))}
                  </ul>
                  {cat.name.fr === "Nos grillades" && (
                    <p className="mt-4 rounded-xl bg-plaster-deep px-4 py-3 text-xs text-clay-soft">
                      {t(m.sidesNote, lang)}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Reserve prompt */}
          <Reveal>
            <div data-reveal className="mt-16 flex flex-col items-center gap-4 rounded-arch bg-clay px-6 py-12 text-center text-plaster">
              <h3 className="font-display text-2xl md:text-3xl">
                {lang === "fr" ? "Une table sur le toit vous attend" : "A rooftop table is waiting"}
              </h3>
              <p className="max-w-md text-sm text-plaster/75">
                {lang === "fr"
                  ? "Réservation par téléphone, tous les jours. Pensez à réserver pour le coucher du soleil."
                  : "Reservations by phone, every day. Book ahead for the sunset seating."}
              </p>
              <a href={`tel:${PHONE}`} className="mt-2 rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-plaster shadow-lift-lg transition-transform hover:-translate-y-0.5">
                {t(copy.cta.reserve, lang)}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

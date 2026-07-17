import type { Metadata } from "next";
import { copy, t } from "@/lib/copy";
import { SITE_URL, type Lang } from "@/lib/site";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ReserveBand } from "../page";

export async function generateMetadata({ params }: { params: { lang: Lang } }): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  const seo = copy.seo.about;
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title[lang],
    description: seo.description[lang],
    alternates: { languages: { fr: "/fr/about", en: "/en/about" } },
  };
}

export default function About({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const a = copy.about;

  return (
    <>
      {/* Page header over the facade */}
      <header className="relative flex h-[56svh] min-h-[380px] items-end overflow-hidden">
        <Img src="/img/exterior/facade-day.webp" alt={lang === "fr" ? "La façade des Terrasses Du Beldi à Bab Doukkala" : "The Les Terrasses Du Beldi facade at Bab Doukkala"} fill priority position="center" />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo/90 via-clay/30 to-clay/20" />
        <div className="shell relative pb-14">
          <p className="eyebrow text-saffron">{t(a.eyebrow, lang)}</p>
          <h1 className="font-display h-display mt-3 text-4xl text-plaster md:text-6xl">{t(a.title, lang)}</h1>
          <p className="mt-4 max-w-xl text-plaster/85">{t(a.lead, lang)}</p>
        </div>
      </header>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div data-reveal className="space-y-6 text-lg leading-relaxed text-clay-soft">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-terracotta">
                {t(a.body1, lang)}
              </p>
              <p>{t(a.body2, lang)}</p>
            </div>
          </Reveal>
          <Reveal>
            <div data-reveal className="grid grid-cols-2 gap-3">
              <Img src="/img/interior/interior-dining-lamps.webp" alt={lang === "fr" ? "Salle intérieure et lanternes" : "Interior dining room and lanterns"} ratio="3/4" className="rounded-arch shadow-lift" />
              <Img src="/img/terrace/terrace-night-koutoubia.webp" alt={lang === "fr" ? "Terrasse de nuit face à la Koutoubia" : "Rooftop at night facing the Koutoubia"} ratio="3/4" className="mt-8 rounded-arch shadow-lift" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-plaster-deep py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <SectionHead title={lang === "fr" ? "Ce qu'il faut savoir" : "Good to know"} />
          </Reveal>
          <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.details.map((d, i) => (
              <div key={i} data-reveal className="rounded-arch bg-plaster p-6 shadow-inset">
                <p className="eyebrow text-terracotta">{t(d.label, lang)}</p>
                <p className="mt-2 font-display text-xl text-clay">{t(d.value, lang)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <ReserveBand lang={lang} />
    </>
  );
}

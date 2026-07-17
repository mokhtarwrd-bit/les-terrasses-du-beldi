import { copy, t } from "@/lib/copy";
import {
  ADDRESS,
  MAPS_DIRECTIONS,
  PHONE,
  PHONE_INTL_DISPLAY,
  PRICE_BAND,
  WHATSAPP,
  localePath,
  type Lang,
} from "@/lib/site";
import { HeroSunset } from "@/components/HeroSunset";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

export default function Home({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";

  const experienceImgs = [
    "/img/terrace/terrace-umbrellas-sunset.webp",
    "/img/hero/hero-golden-hour-koutoubia.webp",
    "/img/food/food-kefta-tagine-egg.webp",
  ];
  const signatureImgs = [
    "/img/food/food-rose-couscous.webp",
    "/img/food/food-kefta-tagine-egg.webp",
    "/img/food/food-brochettes-platter.webp",
    "/img/food/food-briouats-salad.webp",
  ];
  const galleryImgs = [
    { src: "/img/terrace/terrace-twilight-lamps.webp", alt: lang === "fr" ? "Terrasse au crépuscule" : "Terrace at dusk" },
    { src: "/img/gallery/mint-tea-rooftop.webp", alt: lang === "fr" ? "Thé à la menthe en terrasse" : "Mint tea on the rooftop" },
    { src: "/img/interior/mural-fedora-man.webp", alt: lang === "fr" ? "Fresque murale colorée" : "Colourful wall mural" },
    { src: "/img/food/food-mint-tea-msemen.webp", alt: lang === "fr" ? "Thé et msemen" : "Tea and msemen" },
    { src: "/img/gallery/sunset-drinks.webp", alt: lang === "fr" ? "Boissons au coucher du soleil" : "Drinks at sunset" },
    { src: "/img/interior/interior-photo-gallery-wall.webp", alt: lang === "fr" ? "Mur de portraits vintage" : "Vintage portrait wall" },
  ];

  return (
    <>
      <HeroSunset lang={lang} />

      {/* INTRO — split: text + framed image */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="shell grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <SectionHead title={t(copy.intro.title, lang)} />
            <p className="mt-6 text-lg leading-relaxed text-clay-soft" data-reveal>
              {t(copy.intro.body, lang)}
            </p>
            <div className="mt-8 flex flex-wrap gap-6" data-reveal>
              <Stat raw={lang === "fr" ? "4,4 ★" : "4.4 ★"} labelFr="338 avis Google" labelEn="338 Google reviews" lang={lang} />
              <Stat raw={PRICE_BAND} labelFr="par personne" labelEn="per person" lang={lang} />
              <Stat raw={lang === "fr" ? "Sur place" : "Dine-in"} labelFr="& à emporter" labelEn="& takeaway" lang={lang} />
            </div>
          </Reveal>
          <Reveal>
            <div data-reveal className="relative">
              <Img
                src="/img/terrace/terrace-view-koutoubia-day.webp"
                alt={lang === "fr" ? "Vue depuis la terrasse sur les toits de la médina et la Koutoubia" : "Rooftop view over the medina to the Koutoubia"}
                ratio="4/5"
                className="rounded-arch shadow-lift-lg"
              />
              <div className="absolute -bottom-5 -left-5 hidden rounded-arch bg-terracotta px-6 py-4 text-plaster shadow-lift sm:block">
                <p className="font-display text-2xl leading-none">Rooftop</p>
                <p className="mt-1 text-xs opacity-85">{lang === "fr" ? "Médina de Marrakech" : "Marrakech medina"}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE — dark indigo band, 3 columns */}
      <section className="bg-indigo py-20 text-plaster md:py-28">
        <div className="shell">
          <Reveal>
            <SectionHead eyebrow={t(copy.experience.eyebrow, lang)} title={t(copy.experience.title, lang)} tone="plaster" align="center" />
          </Reveal>
          <Reveal className="mt-14 grid gap-8 md:grid-cols-3">
            {copy.experience.items.map((item, i) => (
              <div key={i} data-reveal className="group overflow-hidden rounded-arch bg-indigo-deep">
                <Img src={experienceImgs[i]} alt={t(item.title, lang)} ratio="3/2" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <div className="p-6">
                  <h3 className="font-display text-2xl text-saffron">{t(item.title, lang)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-plaster/75">{t(item.body, lang)}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SIGNATURES — editorial: feature image + numbered list */}
      <section className="py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div data-reveal className="relative lg:sticky lg:top-28">
              <Img
                src="/img/food/food-rose-couscous-bowl.webp"
                alt={lang === "fr" ? "Le couscous rose de la maison" : "The house rose-tinted couscous"}
                ratio="4/5"
                className="rounded-arch shadow-lift-lg"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHead eyebrow={t(copy.signatures.eyebrow, lang)} title={t(copy.signatures.title, lang)} />
            </Reveal>
            <Reveal className="mt-10 divide-y divide-clay/10">
              {copy.signatures.items.map((s, i) => (
                <article key={i} data-reveal className="flex items-center gap-5 py-5">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-lift">
                    <Img src={signatureImgs[i]} alt={t(s.name, lang)} ratio="1/1" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-lg text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="font-display text-xl text-clay">{t(s.name, lang)}</h3>
                    </div>
                    <p className="mt-1 text-sm text-clay-soft">{t(s.desc, lang)}</p>
                  </div>
                </article>
              ))}
            </Reveal>
            <Reveal>
              <a
                href={localePath(lang, "/menu")}
                data-reveal
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-clay px-7 py-3.5 text-sm font-semibold text-plaster transition-colors hover:bg-terracotta"
              >
                {t(copy.cta.viewMenu, lang)}
                <span aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY strip */}
      <section className="bg-plaster-deep py-20 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHead title={t(copy.gallery.title, lang)} align="center" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {galleryImgs.map((g, i) => (
              <div
                key={i}
                data-reveal
                className={`overflow-hidden rounded-2xl shadow-lift ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}
              >
                <Img
                  src={g.src}
                  alt={g.alt}
                  ratio={i === 0 ? "4/5" : "1/1"}
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* RESERVE band */}
      <ReserveBand lang={lang} />
    </>
  );
}

function Stat({
  raw,
  labelFr,
  labelEn,
  lang,
}: {
  raw: string;
  labelFr: string;
  labelEn: string;
  lang: Lang;
}) {
  return (
    <div data-reveal>
      <p className="font-display text-2xl text-terracotta">{raw}</p>
      <p className="mt-1 text-xs uppercase tracking-wide text-clay-soft">
        {lang === "fr" ? labelFr : labelEn}
      </p>
    </div>
  );
}

export function ReserveBand({ lang }: { lang: Lang }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Img src="/img/hero/hero-evening-guests-sunset.webp" alt="" fill position="center" />
        <div className="absolute inset-0 bg-indigo/85" />
      </div>
      <div className="shell relative py-20 text-center text-plaster md:py-28">
        <Reveal>
          <p className="eyebrow text-saffron" data-reveal>{t(copy.contactSection.eyebrow, lang)}</p>
          <h2 className="font-display h-display mx-auto mt-4 max-w-2xl text-3xl md:text-5xl" data-reveal>
            {t(copy.contactSection.title, lang)}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-plaster/80" data-reveal>
            {t(copy.contactSection.body, lang)}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3" data-reveal>
            <a href={`tel:${PHONE}`} className="rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-plaster shadow-lift-lg transition-transform hover:-translate-y-0.5">
              {t(copy.cta.call, lang)} · {PHONE_INTL_DISPLAY}
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full border border-plaster/50 px-8 py-4 text-sm font-semibold text-plaster transition-colors hover:bg-plaster hover:text-clay">
              {t(copy.cta.whatsapp, lang)}
            </a>
            <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="rounded-full border border-plaster/50 px-8 py-4 text-sm font-semibold text-plaster transition-colors hover:bg-plaster hover:text-clay">
              {t(copy.cta.directions, lang)}
            </a>
          </div>
          <p className="mt-6 text-sm text-plaster/70" data-reveal>{ADDRESS}</p>
        </Reveal>
      </div>
    </section>
  );
}

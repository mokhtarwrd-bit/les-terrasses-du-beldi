import type { Metadata } from "next";
import { DM_Serif_Display, Figtree } from "next/font/google";
import "../globals.css";
import { copy } from "@/lib/copy";
import { SITE_URL, type Lang } from "@/lib/site";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Nav } from "@/components/Nav";

// BRAND.md type direction (§4): DM Serif Display (display — elegant, warm,
// high-contrast; deliberately NOT the riads' Cormorant/Garamond/Marcellus
// family) + Figtree (body — clean warm humanist sans, not Inter). Fresh pairing
// for THIS brand.
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return [{ lang: "fr" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  const seo = copy.seo.home;
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title[lang],
    description: seo.description[lang],
    icons: { icon: "/icon.svg" },
    openGraph: {
      title: seo.title[lang],
      description: seo.description[lang],
      url: SITE_URL,
      siteName: "Les Terrasses Du Beldi",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [{ url: "/img/hero/hero-sunset-terrace-koutoubia.webp", width: 1920, height: 1440 }],
    },
    alternates: {
      languages: { fr: "/fr", en: "/en" },
    },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Lang };
}) {
  const lang = params.lang === "fr" ? "fr" : "en";
  return (
    <html lang={lang} className={`${dmSerif.variable} ${figtree.variable}`}>
      <body className="min-h-[100dvh] bg-plaster font-sans text-clay antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-terracotta focus:px-4 focus:py-2 focus:text-plaster"
        >
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Nav lang={lang} />
        <main id="main" className="pb-16 md:pb-0">
          {children}
        </main>
        <Footer lang={lang} />
        <MobileActionBar lang={lang} />
      </body>
    </html>
  );
}

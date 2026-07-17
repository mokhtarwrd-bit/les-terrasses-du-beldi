// Central site constants + conversion links. Single source so every CTA points
// to the same real channel / listing. Facts trace to the venue's Google Maps
// listing (CID 0xab393964ed3b3f73), captured 2026-07-17.

export type Lang = "en" | "fr";
export const LANGS: Lang[] = ["fr", "en"];

export const SITE_URL = "https://les-terrasses-du-beldi-site.vercel.app";

// Verified channel — the mobile published on the Google listing. Reservations
// are taken by phone (no booking engine exists).
export const PHONE = "+212661142120";
export const PHONE_DISPLAY = "06 61 14 21 20";
export const PHONE_INTL_DISPLAY = "+212 6 61 14 21 20";
// WhatsApp uses the same mobile. NOTE(handover): confirm the line is monitored
// on WhatsApp before publish — near-universal for MA restaurants but unverified.
export const WHATSAPP = "https://wa.me/212661142120";

export const ADDRESS = "202 Rue Bab Doukkala, Marrakech 40000";
export const GEO = { lat: 31.631716, lng: -7.9950795 };
export const MAPS_CID = "12337955759797780339"; // 0xab393964ed3b3f73 in decimal
export const MAPS_LISTING = `https://maps.google.com/?cid=${MAPS_CID}`;
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}`;

// Real, earned reputation (surfaced, never invented). Observed 2026-07-17:
// Google 4.4/5 (338 reviews).
export const RATINGS = {
  google: { score: "4.4", scoreFr: "4,4", count: 338 },
};

// Price band shown on the Google listing.
export const PRICE_BAND = "50–150 DH";

// Build a locale-prefixed route. Both locales are prefixed (/fr, /en).
export function localePath(lang: Lang, path: string): string {
  const clean = path === "/" ? "" : path;
  return `/${lang}${clean}`;
}

// Swap the leading locale segment of the current pathname.
export function altLocalePath(current: Lang, pathname: string): string {
  const other: Lang = current === "fr" ? "en" : "fr";
  if (/^\/(en|fr)(\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(en|fr)/, `/${other}`);
  }
  return `/${other}`;
}

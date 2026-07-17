import { copy, t } from "@/lib/copy";
import { PHONE, WHATSAPP, MAPS_DIRECTIONS, type Lang } from "@/lib/site";

// Sticky mobile conversion bar — the primary actions always one tap away:
// Call (reserve), WhatsApp, Directions. Hidden on md+ where the nav CTA shows.
export function MobileActionBar({ lang }: { lang: Lang }) {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.68rem] font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-clay/10 bg-plaster/95 backdrop-blur md:hidden">
      <a href={`tel:${PHONE}`} className={`${item} bg-terracotta text-plaster`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        {t(copy.cta.callShort, lang)}
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${item} text-clay`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.05c-.24.68-1.42 1.32-1.95 1.36-.5.05-.5.4-3.16-.66-2.66-1.06-4.35-3.76-4.48-3.94-.13-.18-1.07-1.42-1.07-2.7 0-1.29.68-1.92.92-2.18a.96.96 0 0 1 .7-.33c.17 0 .35 0 .5.01.16.01.38-.06.59.45.24.58.81 2 .88 2.15.07.14.12.31.02.5-.1.18-.15.3-.29.46-.15.18-.31.4-.44.53-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.68-.17 1.36z" />
        </svg>
        {t(copy.cta.whatsapp, lang)}
      </a>
      <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={`${item} text-clay`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        {t(copy.cta.directions, lang)}
      </a>
    </div>
  );
}

// Recreates the venue's OWN lockup (see menu boards): "LES TERRASSES DU BELDI"
// over a thin rule and tracked "ROOFTOPS", beside a line-art Koutoubia minaret.
// Not an invented identity — their real wordmark, rebuilt as type + SVG.

export function MinaretMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 40" className={className} fill="none" aria-hidden="true">
      {/* Koutoubia-style minaret: square tower, tapered top, finial + orbs */}
      <rect x="7" y="12" width="10" height="24" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="7" width="6" height="5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="12" y1="7" x2="12" y2="1.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="4.4" r="1.15" fill="currentColor" />
      <circle cx="12" cy="1.9" r="0.8" fill="currentColor" />
      <line x1="7" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1" />
      <line x1="7" y1="24" x2="17" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="7" y1="30" x2="17" y2="30" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Wordmark({
  className = "",
  tone = "clay",
  compact = false,
}: {
  className?: string;
  tone?: "clay" | "plaster";
  compact?: boolean;
}) {
  const text = tone === "plaster" ? "text-plaster" : "text-clay";
  const accent = tone === "plaster" ? "text-saffron" : "text-terracotta";
  return (
    <span className={`inline-flex items-center gap-2.5 ${text} ${className}`}>
      <MinaretMark className={`${compact ? "h-6" : "h-8"} w-auto ${accent}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display ${compact ? "text-base" : "text-lg"} tracking-[0.04em]`}>
          Les Terrasses Du Beldi
        </span>
        {!compact && (
          <span className="mt-1 flex items-center gap-2">
            <span className="h-px w-4 bg-current opacity-40" />
            <span className="eyebrow text-[0.6rem] opacity-70">Rooftops · Marrakech</span>
          </span>
        )}
      </span>
    </span>
  );
}

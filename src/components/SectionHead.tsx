import type { ReactNode } from "react";

// Section kicker + heading. Eyebrow uses the tracked small-caps signature; the
// gold rule echoes the venue's menu-board underlines.
export function SectionHead({
  eyebrow,
  title,
  align = "left",
  tone = "clay",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  align?: "left" | "center";
  tone?: "clay" | "plaster";
  children?: ReactNode;
}) {
  const isCenter = align === "center";
  const text = tone === "plaster" ? "text-plaster" : "text-clay";
  const eye = tone === "plaster" ? "text-saffron" : "text-terracotta";
  return (
    <div className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${isCenter ? "justify-center" : ""}`} data-reveal>
          <span className={`eyebrow ${eye}`}>{eyebrow}</span>
          <span className="rule-gold" />
        </div>
      )}
      <h2
        className={`font-display h-display mt-4 text-3xl sm:text-4xl md:text-[2.9rem] ${text}`}
        data-reveal
      >
        {title}
      </h2>
      {children && (
        <div className={`mt-4 text-clay-soft ${isCenter ? "" : "max-w-xl"}`} data-reveal>
          {children}
        </div>
      )}
    </div>
  );
}

# DESIGN.md — Les Terrasses Du Beldi

Design system of record for the build. Every value traces to the venue's real
photos (see `../brand/BRAND.md`). This file also documents the intentional
literal colors used in the self-contained `global-error.tsx` (which cannot use
Tailwind because a global error may drop the stylesheet).

## Colors (Tailwind tokens → hex)
| Token | Hex | Role |
|-------|-----|------|
| plaster | `#F3E4C6` | base canvas — sun-baked ochre plaster |
| plaster-deep | `#EAD6AF` | section banding |
| straw | `#EBDCB9` | rattan/woven/bread — surface tint |
| clay | `#2E1D12` | primary ink (not black) |
| clay-soft | `#5A4230` | secondary text |
| terracotta | `#B14A2A` | PRIMARY / CTA — tagine clay, medina brick |
| terracotta-deep | `#8F3A20` | hover / pressed |
| saffron | `#DE9A38` | turmeric / golden-hour / accents |
| zellij | `#4E7A5C` | green floor tiles / mint — secondary accent |
| zellij-deep | `#3C6248` | zellij hover |
| rose | `#D68A8B` | house rose couscous — small pop accent |
| indigo | `#20304A` | twilight — deep sections / footer |
| indigo-deep | `#17233A` | footer base |

## Typography
- **Display:** DM Serif Display (headings, wordmark). Fallback: Georgia, serif.
- **Body/UI:** Figtree (all body, labels, prices). Fallback: ui-sans-serif, system-ui, sans-serif.
- **global-error.tsx system stack (intentional):** ui-sans-serif, system-ui,
  -apple-system, Segoe UI, Roboto, sans-serif — a resilient OS font stack for the
  no-stylesheet fallback page only. Roboto appears solely as a system fallback.

## Motion
- Reveal: IntersectionObserver + CSS transition, 20px rise + fade, 0.5–0.55s,
  ease-out-quint `cubic-bezier(0.22, 1, 0.36, 1)`, stagger 0.09s. Content visible
  by default; reduced-motion shows everything statically; hard 3s safety timer.
- Hero: GSAP ScrollTrigger parallax (yPercent 14, scrubbed) + CSS ken-burns drift;
  both disabled under prefers-reduced-motion.
- No bounce/elastic easing. No scroll listeners (IO sentinel drives the nav).

## Locked light theme
A genuinely light, warm hospitality brand (sun-baked rooftop). Ships light-only
and consistent — an intentional BRAND.md override of the taste-skill dark default.

import copyData from "@/data/copy.json";
import type { Lang } from "./site";

// copy.json holds ALL client-facing strings (FR-first voice + EN), written at
// the copy stage from the venue's real facts + its own photographed menu boards.
export const copy = copyData;

// Resolve a bilingual { fr, en } node to the active locale's value.
export function t<T extends { fr: unknown; en: unknown }>(
  node: T,
  lang: Lang
): T["fr"] {
  return (lang === "fr" ? node.fr : node.en) as T["fr"];
}

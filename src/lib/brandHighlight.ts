export type BrandHighlightKind = "insea" | "orange";

export interface BrandSegment {
  text: string;
  brand: BrandHighlightKind | null;
}

const BRAND_PATTERN = /\b(INSEA|Orange Maroc|Orange)\b/g;

export function splitBrandSegments(text: string): BrandSegment[] {
  if (!text) return [];

  const segments: BrandSegment[] = [];
  let lastIndex = 0;
  BRAND_PATTERN.lastIndex = 0;

  let match = BRAND_PATTERN.exec(text);
  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), brand: null });
    }
    const token = match[0];
    segments.push({
      text: token,
      brand: token === "INSEA" ? "insea" : "orange",
    });
    lastIndex = BRAND_PATTERN.lastIndex;
    match = BRAND_PATTERN.exec(text);
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), brand: null });
  }

  return segments;
}

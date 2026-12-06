// Russian typesetting for text we render: a non-breaking space after one- and two-letter words
// (prepositions, conjunctions, particles) and before a dash, so no line ends with "в" or starts with "—".
// Mono text gets U+00A0 only — Plex has no true thin spaces.
const NBSP = ' ';

export function typograf(text: string): string {
  return text
    .replace(/(^|[\s(«„])([А-ЯЁа-яёA-Za-z]{1,2})\s+/g, `$1$2${NBSP}`)
    .replace(/(^|[\s(«„])([А-ЯЁа-яёA-Za-z]{1,2})\s+/g, `$1$2${NBSP}`) // second pass: chains like "и в"
    .replace(/\s+—/g, `${NBSP}—`);
}

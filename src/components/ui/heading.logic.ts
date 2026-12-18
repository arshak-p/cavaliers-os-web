export type WordPart = { type: "word"; text: string; accent?: boolean } | { type: "space" };

/**
 * Splits a line into words and single spaces so each word can be masked and animated.
 * Text wrapped in **double asterisks** is marked as accent (brand yellow) for that stretch only.
 */
export function splitWords(line: string): WordPart[] {
  const parts: WordPart[] = [];
  line.split("**").forEach((chunk, i) => {
    const accent = i % 2 === 1;
    chunk
      .split(/(\s+)/)
      .filter(Boolean)
      .forEach((token) => {
        if (/^\s+$/.test(token)) parts.push({ type: "space" });
        else
          parts.push(
            accent ? { type: "word", text: token, accent } : { type: "word", text: token },
          );
      });
  });
  return parts;
}

/** Content rule: headings never end a line with a full stop. Returns the offending lines. */
export function findFullStops(lines: string[]): string[] {
  return lines.filter((line) => /\.\s*$/.test(line));
}

/** Development-only reminder of the content rule. */
export function warnOnFullStop(lines: string[]): void {
  if (process.env.NODE_ENV === "production") return;
  const bad = findFullStops(lines);
  if (bad.length)
    console.warn(`Heading content rule: no full stops in headings. Found: ${bad.join(" | ")}`);
}

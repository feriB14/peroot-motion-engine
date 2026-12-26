const STOP_WORDS = new Set([
  "yang", "dan", "di", "ke", "dari", "untuk",
  "dengan", "pada", "adalah", "itu", "ini",
  "sebuah", "dalam", "karena", "hingga",
  "telah", "akan", "mereka", "ia", "dia",
  "saat", "ketika", "oleh", "atau", "pun",
  "tidak", "ada", "menjadi", "sangat",
]);

export function extractVisualKeywords(
  text: string,
  limit = 8
): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 3 &&
        !STOP_WORDS.has(word)
    );

  const frequency = new Map<string, number>();

  for (const word of words) {
    frequency.set(
      word,
      (frequency.get(word) ?? 0) + 1
    );
  }

  return [...frequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}

export const splitTextIntoLines = (
  text: string,
  maxCharacters = 45
): string[] => {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine
      ? `${currentLine} ${word}`
      : word;

    if (
      candidate.length > maxCharacters &&
      currentLine
    ) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = candidate;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
};

export const estimateTextDuration = (
  text: string,
  charactersPerSecond = 12,
  fps = 30
): number => {
  const safeSpeed = Math.max(
    1,
    charactersPerSecond
  );

  return Math.ceil(
    (text.length / safeSpeed) * fps
  );
};

export const formatDurationText = (
  seconds: number
): string => {
  const safeSeconds = Math.max(
    0,
    Math.floor(seconds)
  );

  const minutes = Math.floor(
    safeSeconds / 60
  );

  const remainingSeconds =
    safeSeconds % 60;

  return `${minutes}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

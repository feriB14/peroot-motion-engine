export const splitKineticText = (
  text: string,
  split: "character" | "word" | "none",
): string[] => {
  if (split === "character") {
    return Array.from(text);
  }

  if (split === "word") {
    return text.split(/(\s+)/).filter(Boolean);
  }

  return [text];
};

export const calculateStaggerFrame = (
  index: number,
  stagger: number,
): number => {
  return index * stagger;
};

export const estimateKineticDuration = (
  text: string,
  split: "character" | "word" | "none",
  animationDuration: number,
  stagger: number,
): number => {
  let count = 1;

  if (split === "character") {
    count = Array.from(text).length;
  } else if (split === "word") {
    count = text.trim().split(/\s+/).length;
  }

  return animationDuration + Math.max(0, count - 1) * stagger;
};

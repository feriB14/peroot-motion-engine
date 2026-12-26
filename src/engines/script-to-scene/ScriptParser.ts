import type {
  ScriptParagraph,
  ScriptSceneType,
} from "./ScriptSceneTypes";

export function cleanScript(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function countScriptWords(text: string): number {
  const clean = text.trim();

  if (!clean) return 0;

  return clean.split(/\s+/).length;
}

export function splitScriptParagraphs(
  text: string
): string[] {
  return cleanScript(text)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function createScriptParagraphs(
  text: string
): ScriptParagraph[] {
  return splitScriptParagraphs(text).map(
    (paragraph, index) => ({
      id: `paragraph-${index + 1}`,
      text: paragraph,
    })
  );
}

export function detectSceneType(
  text: string,
  index: number,
  total: number
): ScriptSceneType {
  const normalized = text.toLowerCase();

  if (index === 0) return "opening";
  if (index === total - 1) return "ending";

  if (
    /puncak|akhirnya|pertempuran besar|meletus|ledakan|kehancuran/.test(
      normalized
    )
  ) {
    return "climax";
  }

  if (
    /konflik|bertengkar|menentang|melawan|pengkhianatan|marah/.test(
      normalized
    )
  ) {
    return "conflict";
  }

  if (
    /akhirnya|berdamai|kembali|diselesaikan|penyelesaian/.test(
      normalized
    )
  ) {
    return "resolution";
  }

  if (index === 1) return "introduction";

  return "exposition";
}

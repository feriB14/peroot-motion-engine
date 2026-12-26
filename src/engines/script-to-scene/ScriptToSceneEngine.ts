import type {
  ScriptScene,
  ScriptToSceneConfig,
  ScriptToSceneResult,
} from "./ScriptSceneTypes";

import {
  cleanScript,
  countScriptWords,
  createScriptParagraphs,
  detectSceneType,
} from "./ScriptParser";

import {
  extractVisualKeywords,
} from "./VisualKeywordExtractor";

function createSceneTitle(
  type: ScriptScene["type"],
  order: number
): string {
  const titles: Record<ScriptScene["type"], string> = {
    opening: "Pembukaan",
    introduction: "Pengenalan",
    exposition: "Perkembangan Cerita",
    conflict: "Konflik",
    climax: "Puncak Cerita",
    resolution: "Penyelesaian",
    ending: "Penutup",
  };

  return `${titles[type]} ${order}`;
}

function splitLongParagraph(
  text: string,
  maxWords: number
): string[] {
  const words = text.split(/\s+/);
  const chunks: string[] = [];

  for (let i = 0; i < words.length; i += maxWords) {
    chunks.push(
      words.slice(i, i + maxWords).join(" ")
    );
  }

  return chunks;
}

export function generateScriptScenes(
  title: string,
  script: string,
  config: ScriptToSceneConfig
): ScriptToSceneResult {
  const normalized = cleanScript(script);

  const paragraphs = config.splitByParagraph
    ? createScriptParagraphs(normalized)
    : [{
        id: "paragraph-1",
        text: normalized,
      }];

  const chunks = paragraphs.flatMap((paragraph) =>
    splitLongParagraph(
      paragraph.text,
      Math.max(1, config.maxWordsPerScene)
    )
  );

  const scenes: ScriptScene[] = chunks.map(
    (text, index) => {
      const type = detectSceneType(
        text,
        index,
        chunks.length
      );

      const words = countScriptWords(text);

      return {
        id: `scene-${index + 1}`,
        order: index + 1,
        type,
        title: createSceneTitle(type, index + 1),
        narration: text,
        subtitle: config.generateSubtitles ? text : "",
        visualDescription:
          `Visualisasi untuk bagian ${type}: ${text}`,
        visualKeywords: extractVisualKeywords(text),
        estimatedWordCount: words,
      };
    }
  );

  return {
    title,
    scenes,
    totalScenes: scenes.length,
    totalWords: countScriptWords(normalized),
  };
}

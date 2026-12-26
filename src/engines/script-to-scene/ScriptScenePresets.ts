import type { ScriptToSceneConfig } from "./ScriptSceneTypes";

export const SCRIPT_SCENE_PRESETS: Record<
  string,
  ScriptToSceneConfig
> = {
  documentary: {
    maxWordsPerScene: 45,
    minWordsPerScene: 12,
    splitByParagraph: true,
    generateSubtitles: true,
  },

  cinematic: {
    maxWordsPerScene: 30,
    minWordsPerScene: 8,
    splitByParagraph: true,
    generateSubtitles: true,
  },

  educational: {
    maxWordsPerScene: 55,
    minWordsPerScene: 15,
    splitByParagraph: true,
    generateSubtitles: true,
  },

  shortVideo: {
    maxWordsPerScene: 25,
    minWordsPerScene: 5,
    splitByParagraph: false,
    generateSubtitles: true,
  },
};

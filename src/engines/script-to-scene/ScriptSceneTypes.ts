export type ScriptSceneType =
  | "opening"
  | "introduction"
  | "exposition"
  | "conflict"
  | "climax"
  | "resolution"
  | "ending";

export type ScriptParagraph = {
  id: string;
  text: string;
  sceneType?: ScriptSceneType;
};

export type ScriptScene = {
  id: string;
  order: number;
  type: ScriptSceneType;
  title: string;
  narration: string;
  subtitle: string;
  visualDescription: string;
  visualKeywords: string[];
  estimatedWordCount: number;
};

export type ScriptToSceneConfig = {
  maxWordsPerScene: number;
  minWordsPerScene: number;
  splitByParagraph: boolean;
  generateSubtitles: boolean;
};

export type ScriptToSceneResult = {
  title: string;
  scenes: ScriptScene[];
  totalScenes: number;
  totalWords: number;
};

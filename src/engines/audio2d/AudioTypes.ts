export interface WordTiming {
  text: string;
  start: number;
  end: number;
}

export interface NarrationAlignment {
  characters: string[];
  characterStartTimes: number[];
  characterEndTimes: number[];
}

export interface SubtitleSegment {
  text: string;
  start: number;
  end: number;
}

export interface NarrationPlan {
  text: string;
  words: WordTiming[];
  subtitles: SubtitleSegment[];
  duration: number;
}

export type SubtitleWord = {
  text: string;
  startFrame: number;
  endFrame: number;
};

export type SubtitleCue = {
  id: string;
  text: string;
  startFrame: number;
  endFrame: number;
  words?: SubtitleWord[];
};

export type SubtitlePosition =
  | "top"
  | "center"
  | "bottom";

export type SubtitleStyle = {
  fontSize: number;
  fontFamily: string;
  color: string;
  backgroundColor: string;
  backgroundOpacity: number;
  position: SubtitlePosition;
  maxWidth: number;
  padding: number;
  borderRadius: number;
  fontWeight: number | string;
  textAlign: "left" | "center" | "right";
  lineHeight: number;
  highlightColor: string;
};

export type SubtitleConfig = {
  cues: SubtitleCue[];
  style?: Partial<SubtitleStyle>;
  karaoke?: boolean;
  showBackground?: boolean;
};

export type SubtitleRendererProps = {
  cues: SubtitleCue[];
  style?: Partial<SubtitleStyle>;
  karaoke?: boolean;
  showBackground?: boolean;
};

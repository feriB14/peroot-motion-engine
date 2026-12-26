import React from "react";
import { useCurrentFrame } from "remotion";

import type {
  SubtitleRendererProps,
  SubtitleStyle,
} from "./SubtitleTypes";

import { SUBTITLE_PRESETS } from "./SubtitlePresets";
import {
  findActiveSubtitle,
  findActiveWord,
} from "./SubtitleUtils";

const DEFAULT_STYLE: SubtitleStyle = {
  fontSize: 30,
  fontFamily: "Arial",
  color: "#FFFFFF",
  backgroundColor: "#000000",
  backgroundOpacity: 0.72,
  position: "bottom",
  maxWidth: 1100,
  padding: 18,
  borderRadius: 8,
  fontWeight: 500,
  textAlign: "center",
  lineHeight: 1.4,
  highlightColor: "#FFD54F",
};

type PresetName =
  | "documentary"
  | "cinematic"
  | "futuristic"
  | "minimal";

export type SubtitleEngineProps =
  SubtitleRendererProps & {
    preset?: PresetName;
  };

export const SubtitleEngine: React.FC<
  SubtitleEngineProps
> = ({
  cues,
  style,
  karaoke = false,
  showBackground = true,
  preset = "documentary",
}) => {
  const frame = useCurrentFrame();

  const activeCue = findActiveSubtitle(cues, frame);

  if (!activeCue) {
    return null;
  }

  const mergedStyle: SubtitleStyle = {
    ...DEFAULT_STYLE,
    ...SUBTITLE_PRESETS[preset],
    ...style,
  };

  const activeWordIndex =
    karaoke && activeCue.words
      ? findActiveWord(activeCue.words, frame)
      : -1;

  const positionStyle =
    mergedStyle.position === "top"
      ? { top: 50 }
      : mergedStyle.position === "center"
        ? {
            top: "50%",
            transform: "translateY(-50%)",
          }
        : { bottom: 50 };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        ...positionStyle,
        transform:
          mergedStyle.position === "center"
            ? "translate(-50%, -50%)"
            : "translateX(-50%)",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: mergedStyle.maxWidth,
          padding: mergedStyle.padding,
          borderRadius: mergedStyle.borderRadius,
          backgroundColor: showBackground
            ? mergedStyle.backgroundColor
            : "transparent",
          opacity: 1,
          textAlign: mergedStyle.textAlign,
          fontSize: mergedStyle.fontSize,
          fontFamily: mergedStyle.fontFamily,
          fontWeight: mergedStyle.fontWeight,
          lineHeight: mergedStyle.lineHeight,
          color: mergedStyle.color,
          whiteSpace: "pre-wrap",
        }}
      >
        {karaoke && activeCue.words
          ? activeCue.words.map((word, index) => (
              <span
                key={`${activeCue.id}-${index}`}
                style={{
                  color:
                    index === activeWordIndex
                      ? mergedStyle.highlightColor
                      : mergedStyle.color,
                }}
              >
                {word.text}{" "}
              </span>
            ))
          : activeCue.text}
      </div>
    </div>
  );
};

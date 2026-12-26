import React from "react";
import { Audio, Sequence } from "remotion";

import type { NarrationEngineProps } from "./NarrationTypes";

import { getNarrationVolume } from "./NarrationUtils";

const NarrationAudio: React.FC<{
  segment: NarrationEngineProps["segments"][number];
  defaultVolume: number;
}> = ({ segment, defaultVolume }) => {
  return (
    <Audio
      src={segment.src}
      volume={(frame) =>
        getNarrationVolume(
          frame,
          segment,
          defaultVolume
        )
      }
      playbackRate={segment.playbackRate ?? 1}
    />
  );
};

export const VoiceNarrationEngine: React.FC<
  NarrationEngineProps
> = ({
  segments,
  defaultVolume = 1,
  enabled = true,
}) => {
  if (!enabled) {
    return null;
  }

  return (
    <>
      {segments.map((segment) => (
        <Sequence
          key={segment.id}
          from={segment.startFrame}
          durationInFrames={segment.durationFrames}
        >
          <NarrationAudio
            segment={segment}
            defaultVolume={defaultVolume}
          />
        </Sequence>
      ))}
    </>
  );
};

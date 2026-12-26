import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  AudioConfig,
} from "./AudioTypes";

type AudioEngineProps = AudioConfig;

export const AudioEngine: React.FC<AudioEngineProps> = ({
  src,
  startFrame = 0,
  durationFrames,
  volume = 1,
  fadeInFrames = 0,
  fadeOutFrames = 0,
  loop = false,
  playbackRate = 1,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = Math.max(0, fadeInFrames);
  const fadeOut = Math.max(0, fadeOutFrames);

  const fadeInVolume =
    fadeIn > 0
      ? interpolate(
          frame,
          [0, fadeIn],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  const fadeOutVolume =
    durationFrames !== undefined && fadeOut > 0
      ? interpolate(
          frame,
          [
            Math.max(0, durationFrames - fadeOut),
            durationFrames,
          ],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  const finalVolume =
    Math.max(0, Math.min(1, volume)) *
    fadeInVolume *
    fadeOutVolume;

  return (
    <Sequence
      from={startFrame}
      durationInFrames={durationFrames}
      layout="none"
    >
      <Audio
        src={src}
        volume={finalVolume}
        loop={loop}
        playbackRate={playbackRate}
      />
    </Sequence>
  );
};

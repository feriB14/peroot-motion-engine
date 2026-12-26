import React from "react";
import { Audio, Sequence } from "remotion";

import type {
  AudioTrack,
  AudioMixerProps,
} from "./AudioMixerTypes";

import { getTrackVolume } from "./AudioMixerUtils";

type TrackPlayerProps = {
  track: AudioTrack;
  categoryVolume: number;
  masterVolume: number;
};

const TrackPlayer: React.FC<TrackPlayerProps> = ({
  track,
  categoryVolume,
  masterVolume,
}) => {
  return (
    <Audio
      src={track.src}
      loop={track.loop ?? false}
      playbackRate={track.playbackRate ?? 1}
      volume={(frame) =>
        getTrackVolume(
          frame,
          track,
          categoryVolume,
          masterVolume
        )
      }
    />
  );
};

export const AudioMixerEngine: React.FC<
  AudioMixerProps
> = ({
  tracks,
  masterVolume = 1,
  musicVolume = 0.22,
  soundEffectVolume = 0.75,
  ambienceVolume = 0.35,
  enabled = true,
}) => {
  if (!enabled) return null;

  return (
    <>
      {tracks.map((track) => {
        let categoryVolume = 1;

        if (track.type === "music") {
          categoryVolume = musicVolume;
        } else if (track.type === "soundEffect") {
          categoryVolume = soundEffectVolume;
        } else if (track.type === "ambience") {
          categoryVolume = ambienceVolume;
        }

        return (
          <Sequence
            key={track.id}
            from={track.startFrame}
            durationInFrames={track.durationFrames}
          >
            <TrackPlayer
              track={track}
              categoryVolume={categoryVolume}
              masterVolume={masterVolume}
            />
          </Sequence>
        );
      })}
    </>
  );
};

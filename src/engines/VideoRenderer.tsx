import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Sequence,
} from "remotion";

import { VideoProject } from "./VideoTypes";
import { createProjectTimeline } from "./TimelineUtils";
import { SceneRenderer } from "./SceneRenderer";
import { TransitionEngine } from "./TransitionEngine";
import {
  ProjectAudioMixer,
  getMixedAudioVolume,
} from "./ProjectAudioMixer";
import { VoiceNarrationEngine } from "./voice-narration/VoiceNarrationEngine";
import { SubtitleEngine } from "./subtitle/SubtitleEngine";
import { buildNarrationSubtitleCues } from "./NarrationSubtitleSync";
import { ProjectAudioVisualizer } from "./ProjectAudioVisualizer";
import { buildBeatDrivenSceneTiming } from "./audio-analysis/BeatDrivenSceneTiming";
import { getBeatTransitionDuration } from "./audio-analysis/BeatTransitionSystem";
import { BeatReactiveEngine } from "./audio-analysis/BeatReactiveEngine";
import { BeatMotionEngine } from "./audio-analysis/BeatMotionEngine";

type VideoRendererProps = {
  project: VideoProject;
};

export const VideoRenderer: React.FC<VideoRendererProps> = ({
  project,
}) => {
  const renderProject = useMemo(
    () => buildBeatDrivenSceneTiming(project),
    [project]
  );

  const timeline = createProjectTimeline(renderProject);

  const subtitleCues =
    renderProject.subtitles?.cues ??
    buildNarrationSubtitleCues(
      renderProject.narration?.segments ?? []
    );

  return (
    <AbsoluteFill>
      {timeline.scenes.map((item, index) => {
        const transitionDuration = getBeatTransitionDuration(
          renderProject,
          index,
          item.durationFrames,
          item.item.transitionDuration ?? 30
        );

        return (
          <Sequence
            key={item.id}
            from={item.startFrame}
            durationInFrames={item.durationFrames}
            layout="none"
            name={item.item.name}
          >
            <TransitionEngine
              type={item.item.transitionOut ?? "none"}
              phase="out"
              startFrame={item.durationFrames - transitionDuration}
              durationFrames={transitionDuration}
            >
              <TransitionEngine
                type={item.item.transitionIn ?? "none"}
                phase="in"
                durationFrames={transitionDuration}
              >
                <BeatMotionEngine
                  config={renderProject.beatMotion ?? {}}
                  beatFrames={renderProject.beatFrames}
                  bpm={renderProject.beatBpm}
                  fps={renderProject.fps}
                >
                  <SceneRenderer scene={item.item} />
                </BeatMotionEngine>
              </TransitionEngine>
            </TransitionEngine>
          </Sequence>
        );
      })}

      {renderProject.beatVisuals?.enabled && (
        <BeatReactiveEngine
          config={renderProject.beatVisuals}
          beatFrames={renderProject.beatFrames}
          bpm={renderProject.beatBpm}
          fps={renderProject.fps}
        />
      )}

      <ProjectAudioMixer
        tracks={renderProject.audios}
        config={renderProject.audioMixer}
        dynamics={renderProject.audioDynamics}
        narrationSegments={renderProject.narration?.segments}
        mastering={renderProject.audioMastering}
        spectrumFrames={renderProject.visualizer?.spectrumFrames}
      />

      {renderProject.narration && (
        <VoiceNarrationEngine
          segments={renderProject.narration.segments}
          defaultVolume={getMixedAudioVolume(
            "narration",
            renderProject.narration.defaultVolume,
            renderProject.audioMixer
          )}
          enabled={
            renderProject.narration.enabled !== false &&
            !renderProject.audioMixer?.muted &&
            (
              !renderProject.audioMixer?.soloCategory ||
              renderProject.audioMixer.soloCategory === "narration"
            )
          }
        />
      )}

      {renderProject.visualizer && (
        <ProjectAudioVisualizer config={renderProject.visualizer} />
      )}

      {subtitleCues.length > 0 && (
        <SubtitleEngine
          cues={subtitleCues}
          style={renderProject.subtitles?.style}
          karaoke={renderProject.subtitles?.karaoke}
          showBackground={renderProject.subtitles?.showBackground}
        />
      )}
    </AbsoluteFill>
  );
};

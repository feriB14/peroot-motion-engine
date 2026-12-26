import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";

import {
  SceneConfig,
  SceneTimelineItem,
} from "./SceneTypes";

type SceneEngineProps = {
  scenes: SceneConfig[];
  fps?: number;
};

export const createSceneTimeline = (
  scenes: SceneConfig[]
): SceneTimelineItem[] => {
  let currentFrame = 0;

  return scenes.map((scene) => {
    const startFrame = currentFrame;
    const durationFrames = Math.max(
      1,
      Math.floor(scene.durationFrames)
    );

    const endFrame = startFrame + durationFrames;

    currentFrame = endFrame;

    return {
      scene,
      startFrame,
      endFrame,
      durationFrames,
    };
  });
};

export const getSceneDuration = (
  scenes: SceneConfig[]
): number => {
  return scenes.reduce(
    (total, scene) =>
      total + Math.max(1, Math.floor(scene.durationFrames)),
    0
  );
};

const SceneTransition: React.FC<{
  item: SceneTimelineItem;
  children: React.ReactNode;
}> = ({ item, children }) => {
  const frame = useCurrentFrame();

  const localFrame = frame - item.startFrame;
  const duration = item.durationFrames;

  const transitionDuration = Math.min(
    item.scene.transitionDuration ?? 15,
    Math.floor(duration / 2)
  );

  let opacity = 1;
  let translateX = 0;
  let scale = 1;

  if (item.scene.transitionIn === "fade") {
    opacity = interpolate(
      localFrame,
      [0, transitionDuration],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }

  if (item.scene.transitionIn === "slide") {
    translateX = interpolate(
      localFrame,
      [0, transitionDuration],
      [100, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }

  if (item.scene.transitionIn === "zoom") {
    scale = interpolate(
      localFrame,
      [0, transitionDuration],
      [1.2, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }

  if (item.scene.transitionOut === "fade") {
    opacity *= interpolate(
      localFrame,
      [duration - transitionDuration, duration],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateX(${translateX}%) scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const SceneEngine: React.FC<SceneEngineProps> = ({
  scenes,
}) => {
  const timeline = createSceneTimeline(scenes);

  return (
    <AbsoluteFill>
      {timeline.map((item) => {
        const SceneComponent = item.scene.component;

        return (
          <Sequence
            key={item.scene.id}
            from={item.startFrame}
            durationInFrames={item.durationFrames}
            name={item.scene.name}
            layout="none"
          >
            <SceneTransition item={item}>
              <SceneComponent />
            </SceneTransition>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

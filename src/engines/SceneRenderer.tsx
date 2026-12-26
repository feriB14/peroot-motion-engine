import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";

import { VideoScene } from "./VideoTypes";
import { ElementRenderer } from "./ElementRenderer";
import { createElementTimeline } from "./TimelineUtils";
import { EffectsEngine } from "./EffectsEngine";

type SceneRendererProps = {
  scene: VideoScene;
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const timeline = createElementTimeline(
    scene.elements,
    scene.durationFrames
  );

  const camera = scene.camera;
  const cameraStart = camera?.startFrame ?? 0;
  const cameraDuration = Math.max(1, camera?.durationFrames ?? scene.durationFrames);

  const progress = interpolate(
    frame,
    [cameraStart, cameraStart + cameraDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const x = interpolate(
    progress,
    [0, 1],
    [camera?.fromX ?? 0, camera?.toX ?? 0]
  );

  const y = interpolate(
    progress,
    [0, 1],
    [camera?.fromY ?? 0, camera?.toY ?? 0]
  );

  const zoom = interpolate(
    progress,
    [0, 1],
    [camera?.fromZoom ?? 1, camera?.toZoom ?? 1]
  );

  const rotation = interpolate(
    progress,
    [0, 1],
    [camera?.fromRotation ?? 0, camera?.toRotation ?? 0]
  );

  const shakeIntensity = camera?.shakeIntensity ?? 0;
  const shakeSpeed = camera?.shakeSpeed ?? 1;

  const shakeX = shakeIntensity
    ? Math.sin(frame * shakeSpeed * 1.7) * shakeIntensity
    : 0;

  const shakeY = shakeIntensity
    ? Math.cos(frame * shakeSpeed * 2.1) * shakeIntensity
    : 0;

  const shakeRotation = shakeIntensity
    ? Math.sin(frame * shakeSpeed * 1.3) * shakeIntensity * 0.03
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.background ?? "#07111F",
        overflow: "hidden",
      }}
    >
      <EffectsEngine effects={scene.effects}>
        <AbsoluteFill
          style={{
            transform: `translate(${x + shakeX}px, ${y + shakeY}px) scale(${zoom}) rotate(${rotation + shakeRotation}deg)`,
            transformOrigin: "center center",
          }}
        >
          {timeline.map((item) => (
            <Sequence
              key={item.id}
              from={item.startFrame}
              durationInFrames={item.durationFrames}
              layout="none"
              name={item.item.id}
            >
              <ElementRenderer element={item.item} />
            </Sequence>
          ))}
        </AbsoluteFill>
      </EffectsEngine>
    </AbsoluteFill>
  );
};

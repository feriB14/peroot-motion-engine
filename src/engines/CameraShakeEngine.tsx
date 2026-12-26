import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

import {CameraShakeConfig} from "./CameraShakeTypes";
import {combineCameraShakes} from "./CameraShakeUtils";

type Props = {
  shakes?: CameraShakeConfig[];
  children?: React.ReactNode;
};

export const CameraShakeEngine: React.FC<Props> = ({
  shakes = [],
  children,
}) => {
  const frame = useCurrentFrame();

  const state = combineCameraShakes(frame, shakes);

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${state.x}px, ${state.y}px) rotate(${state.rotation}deg)`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

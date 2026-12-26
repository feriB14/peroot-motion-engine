import React from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  CHARACTER_POSES,
  CharacterExpression,
  CharacterPose,
} from "./CharacterPresets";

type CharacterProps = {
  x?: number;
  y?: number;
  scale?: number;
  facing?: "left" | "right";

  pose?: string;
  expression?: CharacterExpression;

  fromPose?: string;
  startFrame?: number;
  durationFrames?: number;

  skinColor?: string;
  hairColor?: string;
  clothesColor?: string;
  pantsColor?: string;
};

const DEFAULT_POSE: CharacterPose = CHARACTER_POSES.idle;

export const CharacterEngine: React.FC<CharacterProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = "right",

  pose = "idle",
  expression = "neutral",

  fromPose = "idle",
  startFrame = 0,
  durationFrames = 20,

  skinColor = "#E9AE82",
  hairColor = "#20202A",
  clothesColor = "#159FE8",
  pantsColor = "#26364A",
}) => {
  const frame = useCurrentFrame();

  const targetPose =
    CHARACTER_POSES[pose] ?? DEFAULT_POSE;

  const initialPose =
    CHARACTER_POSES[fromPose] ?? DEFAULT_POSE;

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const animate = (
    key: keyof CharacterPose
  ) =>
    interpolate(
      progress,
      [0, 1],
      [initialPose[key], targetPose[key]]
    );

  const leftArm = animate("leftArm");
  const rightArm = animate("rightArm");
  const leftLeg = animate("leftLeg");
  const rightLeg = animate("rightLeg");
  const bodyRotation = animate("bodyRotation");

  const mouth = {
    neutral: "M-7 13 Q0 14 7 13",
    happy: "M-9 10 Q0 23 9 10",
    sad: "M-9 18 Q0 8 9 18",
    angry: "M-8 16 L8 16",
    surprised: "M0 10 A5 7 0 1 0 0 24 A5 7 0 1 0 0 10",
  }[expression];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale * (facing === "left" ? -1 : 1)} ${scale})`}
    >
      <g transform={`rotate(${bodyRotation} 0 125)`}>

        {/* LEFT LEG */}
        <g transform="translate(-13 205)">
          <g transform={`rotate(${leftLeg})`}>
            <path
              d="M0 0 L-5 55"
              stroke={pantsColor}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M-5 55 L-5 68 L12 68"
              stroke="#182536"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>

        {/* RIGHT LEG */}
        <g transform="translate(13 205)">
          <g transform={`rotate(${rightLeg})`}>
            <path
              d="M0 0 L5 55"
              stroke={pantsColor}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M5 55 L5 68 L22 68"
              stroke="#182536"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>

        {/* BODY */}
        <path
          d="M-27 105 Q-35 115 -31 205 L31 205 Q35 115 27 105 Z"
          fill={clothesColor}
        />

        {/* LEFT ARM */}
        <g transform="translate(-27 118)">
          <g transform={`rotate(${leftArm} 0 0)`}>
            <path
              d="M0 0 L-7 53 L-5 88"
              stroke={skinColor}
              strokeWidth="13"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="-5"
              cy="90"
              r="8"
              fill={skinColor}
            />
          </g>
        </g>

        {/* RIGHT ARM */}
        <g transform="translate(27 118)">
          <g transform={`rotate(${rightArm} 0 0)`}>
            <path
              d="M0 0 L7 53 L5 88"
              stroke={skinColor}
              strokeWidth="13"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="5"
              cy="90"
              r="8"
              fill={skinColor}
            />
          </g>
        </g>

        {/* NECK */}
        <rect
          x="-9"
          y="88"
          width="18"
          height="24"
          rx="7"
          fill={skinColor}
        />

        {/* HEAD */}
        <ellipse
          cx="0"
          cy="57"
          rx="34"
          ry="43"
          fill={skinColor}
        />

        {/* HAIR */}
        <path
          d="M-34 48 Q-39 4 0 12 Q39 4 34 48 L27 37 Q5 26 -28 43 Z"
          fill={hairColor}
        />

        {/* EYES */}
        <ellipse
          cx="-12"
          cy="58"
          rx="3.5"
          ry="5"
          fill="#17202A"
        />
        <ellipse
          cx="12"
          cy="58"
          rx="3.5"
          ry="5"
          fill="#17202A"
        />

        {/* MOUTH */}
        <path
          d={mouth}
          stroke="#703D35"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill={expression === "surprised" ? "#703D35" : "none"}
        />

      </g>
    </g>
  );
};

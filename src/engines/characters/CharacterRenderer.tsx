import React from "react";
import type {
  CharacterRendererProps,
  CharacterExpression,
  CharacterPose,
} from "./CharacterTypes";

const expressionFeatures: Record<
  CharacterExpression,
  { mouth: string; brow: string; eye: string }
> = {
  neutral: { mouth: "M88 111 Q100 114 112 111", brow: "M78 83 L91 82 M109 82 L122 83", eye: "#29201D" },
  happy: { mouth: "M85 108 Q100 128 115 108", brow: "M78 80 Q85 76 92 81 M108 81 Q115 76 122 80", eye: "#29201D" },
  sad: { mouth: "M87 119 Q100 106 113 119", brow: "M78 84 L92 88 M108 88 L122 84", eye: "#29201D" },
  angry: { mouth: "M88 116 L112 116", brow: "M78 89 L93 80 M107 80 L122 89", eye: "#29201D" },
  scared: { mouth: "M94 111 Q100 125 106 111", brow: "M78 78 L93 76 M107 76 L122 78", eye: "#29201D" },
  surprised: { mouth: "M94 108 Q100 126 106 108", brow: "M78 76 Q85 70 93 76 M107 76 Q115 70 122 76", eye: "#29201D" },
};

const poseArms: Record<CharacterPose, { left: string; right: string }> = {
  idle: { left: "M72 160 L48 220", right: "M128 160 L152 220" },
  walk: { left: "M72 160 L43 195", right: "M128 160 L157 185" },
  run: { left: "M72 160 L42 180", right: "M128 160 L160 145" },
  sit: { left: "M72 160 L48 185", right: "M128 160 L152 185" },
  talk: { left: "M72 160 L43 205", right: "M128 160 L157 175" },
};

export const CharacterRenderer: React.FC<CharacterRendererProps> = ({
  character,
  expression = "neutral",
  pose = "idle",
  width = 200,
  height = 320,
}) => {
  const face = expressionFeatures[expression];
  const arms = poseArms[pose];

  const isChild = character.age === "child";
  const headRadius = isChild ? 39 : 35;
  const bodyTop = isChild ? 145 : 140;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 320"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={character.name}
    >
      {/* Hair */}
      <path
        d="M62 77 Q55 28 100 29 Q145 28 138 82 L130 67 Q100 48 70 69 Z"
        fill={character.hair}
      />

      {/* Ears and head */}
      <circle cx="61" cy="91" r="9" fill={character.skin} />
      <circle cx="139" cy="91" r="9" fill={character.skin} />
      <circle cx="100" cy="88" r={headRadius} fill={character.skin} />

      {/* Hair fringe */}
      <path
        d="M64 77 Q72 35 105 43 Q127 43 137 72 Q118 59 106 65 Q84 52 64 77"
        fill={character.hair}
      />

      {/* Eyebrows */}
      <path d={face.brow} fill="none" stroke="#35251F" strokeWidth="3" strokeLinecap="round" />

      {/* Eyes */}
      <ellipse cx="85" cy="94" rx="4" ry={expression === "scared" || expression === "surprised" ? 7 : 5} fill={face.eye} />
      <ellipse cx="115" cy="94" rx="4" ry={expression === "scared" || expression === "surprised" ? 7 : 5} fill={face.eye} />

      {/* Glasses */}
      {character.accessory === "glasses" && (
        <g fill="none" stroke="#303030" strokeWidth="3">
          <circle cx="85" cy="94" r="12" />
          <circle cx="115" cy="94" r="12" />
          <path d="M97 94 L103 94 M73 92 L65 89 M127 92 L135 89" />
        </g>
      )}

      {/* Nose and mouth */}
      <path d="M100 96 L97 104 L102 105" fill="none" stroke="#875B48" strokeWidth="2" />
      <path d={face.mouth} fill="none" stroke="#713E37" strokeWidth="3" strokeLinecap="round" />

      {/* Neck */}
      <rect x="89" y="122" width="22" height="25" rx="8" fill={character.skin} />

      {/* Legs */}
      <path d="M83 222 L78 278 L68 294" fill="none" stroke={character.pants} strokeWidth="19" strokeLinecap="round" />
      <path d="M117 222 L122 278 L132 294" fill="none" stroke={character.pants} strokeWidth="19" strokeLinecap="round" />

      {/* Shoes */}
      <path d="M57 296 Q70 287 83 298 L83 306 L55 306 Z" fill={character.shoes} />
      <path d="M117 298 Q130 287 143 296 L145 306 L117 306 Z" fill={character.shoes} />

      {/* Body */}
      <path
        d={`M${isChild ? 70 : 74} ${bodyTop}
           Q100 132 ${isChild ? 130 : 126} ${bodyTop}
           L137 224 Q100 240 63 224 Z`}
        fill={character.shirt}
      />

      {/* Arms */}
      <path d={arms.left} fill="none" stroke={character.shirt} strokeWidth="19" strokeLinecap="round" />
      <path d={arms.right} fill="none" stroke={character.shirt} strokeWidth="19" strokeLinecap="round" />
      <circle cx="48" cy={pose === "run" ? 180 : pose === "walk" ? 195 : pose === "talk" ? 205 : pose === "sit" ? 185 : 220} r="9" fill={character.skin} />
      <circle cx="157" cy={pose === "run" ? 145 : pose === "walk" ? 185 : pose === "talk" ? 175 : pose === "sit" ? 185 : 220} r="9" fill={character.skin} />
    </svg>
  );
};

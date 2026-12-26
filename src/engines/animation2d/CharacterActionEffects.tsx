import React from "react";
import { SceneCharacter } from "../scenes2d/SceneTypes";

interface Props {
  characters: SceneCharacter[];
  frame: number;
}

export const CharacterActionEffects: React.FC<Props> = ({
  characters,
  frame,
}) => {
  return (
    <>
      {characters.map((character, index) => {
        const pose = String(character.pose ?? "stand").toLowerCase();
        const expression = String(character.expression ?? "neutral").toLowerCase();
        const x = character.x ?? 0;
        const y = character.y ?? 0;
        const scale = character.scale ?? 1;
        const phase = frame / 4 + index * 1.7;
        const pulse = 0.65 + Math.abs(Math.sin(phase)) * 0.35;

        const working = /work|working|sit|sitting/.test(pose);
        const walking = /walk|walking/.test(pose);
        const running = /run|running/.test(pose);
        const thinking = /think/.test(expression);
        const reacting = /angry|surprised|scared|sad/.test(expression);

        if (!working && !walking && !running && !thinking && !reacting) {
          return null;
        }

        return (
          <g
            key={`action-${index}`}
            transform={`translate(${x}, ${y - 155 * scale}) scale(${scale})`}
            opacity={pulse}
            pointerEvents="none"
          >
            {working && (
              <g>
                <path
                  d="M-35 15 L-18 5 L0 15 L18 5 L35 15"
                  fill="none"
                  stroke="#70D6FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {[0, 1, 2].map((n) => (
                  <rect
                    key={n}
                    x={-18 + n * 17}
                    y={-12 + Math.sin(phase + n) * 4}
                    width="9"
                    height="9"
                    rx="2"
                    fill="#70D6FF"
                  />
                ))}
                <circle cx="0" cy="-30" r="3" fill="#FFE082" />
              </g>
            )}

            {(walking || running) && (
              <g
                transform={`translate(${-38 - Math.abs(Math.sin(phase)) * 8}, 12)`}
                stroke="#B8DFFF"
                strokeWidth={running ? 4 : 2.5}
                strokeLinecap="round"
                fill="none"
              >
                <path d="M0 0 H18" opacity="0.9" />
                <path d="M-8 10 H8" opacity="0.65" />
                {running && <path d="M-15 20 H12" opacity="0.5" />}
              </g>
            )}

            {thinking && (
              <g>
                <circle cx="30" cy="-42" r="13" fill="#FFFFFF" opacity="0.9" />
                <circle cx="43" cy="-59" r="8" fill="#FFFFFF" opacity="0.9" />
                <circle cx="55" cy="-70" r="4" fill="#FFFFFF" />
                <text
                  x="30"
                  y="-37"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="bold"
                  fill="#26364A"
                >
                  ?
                </text>
              </g>
            )}

            {reacting && (
              <g>
                <path
                  d="M-30 -55 L-38 -68 M0 -65 L0 -82 M30 -55 L38 -68"
                  stroke={expression === "angry" ? "#FF7777" : "#FFE082"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {expression === "surprised" && (
                  <circle
                    cx="0"
                    cy="-48"
                    r={5 + Math.abs(Math.sin(phase)) * 3}
                    fill="#FFE082"
                  />
                )}
              </g>
            )}
          </g>
        );
      })}
    </>
  );
};

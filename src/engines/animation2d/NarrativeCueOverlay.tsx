import React from "react";
import type { SceneCharacter } from "../scenes2d/SceneTypes";

interface Props {
  characters: SceneCharacter[];
  narration: string;
  frame: number;
}

export const NarrativeCueOverlay: React.FC<Props> = ({
  characters,
  narration,
  frame,
}) => {
  const text = narration.toLowerCase();

  const mood =
    /bingung|heran|tidak mengerti|kenapa|bagaimana/.test(text)
      ? "thinking"
      : /marah|kesal|emosi|jengkel|muak/.test(text)
        ? "angry"
        : /senang|bahagia|berhasil|gembira|tertawa/.test(text)
          ? "happy"
          : /takut|khawatir|cemas|panik/.test(text)
            ? "worried"
            : /sedih|kecewa|menangis/.test(text)
              ? "sad"
              : /bertanya|menjawab|berkata|ujar|bicara|mengatakan/.test(text)
                ? "talking"
                : "none";

  if (mood === "none") return null;

  return (
    <g pointerEvents="none">
      {characters.map((character, index) => {
        const x = character.x ?? 0;
        const y = (character.y ?? 0) - 190 * (character.scale ?? 1);
        const pulse = 0.8 + Math.sin(frame / 5 + index) * 0.2;

        return (
          <g
            key={`narrative-cue-${index}`}
            transform={`translate(${x} ${y})`}
            opacity={pulse}
          >
            {mood === "thinking" && (
              <g>
                <circle cx="28" cy="-22" r="17" fill="#FFFFFF" />
                <circle cx="44" cy="-43" r="9" fill="#FFFFFF" />
                <circle cx="55" cy="-55" r="5" fill="#FFFFFF" />
                <text
                  x="28"
                  y="-16"
                  textAnchor="middle"
                  fontSize="23"
                  fontWeight="bold"
                  fill="#334155"
                >
                  ?
                </text>
              </g>
            )}

            {mood === "angry" && (
              <g
                stroke="#FF5757"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M-30 -40 L-42 -55 M0 -48 L0 -66 M30 -40 L42 -55" />
                <path d="M-12 -25 L-4 -33 L4 -25" />
              </g>
            )}

            {mood === "happy" && (
              <g fill="#FFD166">
                <path d="M0 -65 L5 -50 L20 -45 L5 -40 L0 -25 L-5 -40 L-20 -45 L-5 -50 Z" />
                <circle cx="35" cy="-35" r="5" />
                <circle cx="-30" cy="-35" r="4" />
              </g>
            )}

            {mood === "worried" && (
              <g>
                <path
                  d="M-30 -42 Q0 -65 30 -42"
                  stroke="#69C7FF"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  d="M35 -30 Q45 -20 35 -10 Q25 -20 35 -30"
                  fill="#69C7FF"
                />
              </g>
            )}

            {mood === "sad" && (
              <g fill="#69C7FF">
                <path d="M25 -48 Q42 -28 25 -22 Q8 -28 25 -48" />
                <path
                  d="M-25 -35 Q0 -48 25 -35"
                  stroke="#69C7FF"
                  strokeWidth="3"
                  fill="none"
                />
              </g>
            )}

            {mood === "talking" && (
              <g>
                <path
                  d="M-5 -50 Q25 -75 55 -50 Q65 -25 40 -15 L25 -5 L22 -17 Q-5 -20 -5 -50"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                />
                <circle cx="17" cy="-42" r="3" fill="#64748B" />
                <circle cx="28" cy="-42" r="3" fill="#64748B" />
                <circle cx="39" cy="-42" r="3" fill="#64748B" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

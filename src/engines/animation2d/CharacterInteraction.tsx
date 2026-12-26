import React from "react";

interface CharacterPoint {
  x?: number;
  y?: number;
  expression?: string;
}

interface Props {
  characters: CharacterPoint[];
  narration: string;
  frame: number;
}

export const CharacterInteraction: React.FC<Props> = ({
  characters,
  narration,
  frame,
}) => {
  if (characters.length < 2) return null;

  const text = narration.toLowerCase();
  const conversation =
    /berbicara|mengobrol|bertanya|menjawab|berdiskusi|bertemu|menyapa|memarahi|menegur/.test(text);

  if (!conversation) return null;

  return (
    <g pointerEvents="none">
      {characters.slice(0, 4).map((character, index) => {
        const next = characters[(index + 1) % characters.length];
        const x1 = character.x ?? 0;
        const y1 = (character.y ?? 0) - 100;
        const x2 = next.x ?? 0;
        const y2 = (next.y ?? 0) - 100;

        const progress = (Math.sin(frame / 5 + index) + 1) / 2;

        return (
          <g key={`dialog-${index}`}>
            <path
              d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 55} ${x2} ${y2}`}
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="5 8"
              fill="none"
              opacity="0.45"
            />
            <circle
              cx={x1 + (x2 - x1) * progress}
              cy={y1 + (y2 - y1) * progress - 25}
              r="5"
              fill="#FFD166"
            />
          </g>
        );
      })}
    </g>
  );
};

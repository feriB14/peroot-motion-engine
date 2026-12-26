import React from "react";

interface CharacterPoint {
  x?: number;
  y?: number;
  scale?: number;
}

interface ObjectPoint {
  assetId: string;
  x?: number;
  y?: number;
}

interface Props {
  characters: CharacterPoint[];
  objects: ObjectPoint[];
  narration: string;
  frame: number;
}

type Action =
  | "typing"
  | "reading"
  | "phone"
  | "riding"
  | "talking"
  | "pointing"
  | "thinking"
  | "none";

const detectAction = (text: string): Action => {
  if (/mengetik|keyboard|komputer|laptop|menulis laporan/.test(text)) return "typing";
  if (/membaca|buku|belajar|mempelajari/.test(text)) return "reading";
  if (/telepon|ponsel|handphone|hp|menghubungi|menelpon/.test(text)) return "phone";
  if (/motor|mengendarai|berkendara/.test(text)) return "riding";
  if (/berbicara|mengobrol|berkata|menjawab|bertanya/.test(text)) return "talking";
  if (/menunjuk|memerintah|menjelaskan|memperlihatkan/.test(text)) return "pointing";
  if (/berpikir|merenung|memikirkan|membayangkan/.test(text)) return "thinking";
  return "none";
};

export const SceneInteractionOverlay: React.FC<Props> = ({
  characters,
  objects,
  narration,
  frame,
}) => {
  const action = detectAction(narration.toLowerCase());

  if (action === "none" || characters.length === 0) return null;

  const matchingObject = objects.find((object) => {
    const id = object.assetId.toLowerCase();

    if (action === "reading") return /book|buku/.test(id);
    if (action === "riding") return /motor|vehicle/.test(id);
    if (action === "typing") return /table|desk|computer|laptop/.test(id);
    return false;
  });

  return (
    <g pointerEvents="none">
      {characters.map((character, index) => {
        const x = character.x ?? 0;
        const y = character.y ?? 0;
        const scale = character.scale ?? 1;
        const motion = Math.sin(frame / 5 + index) * 4;

        const targetX = matchingObject?.x ?? x + 100;
        const targetY = matchingObject?.y ?? y - 70;

        return (
          <g key={`interaction-${index}`}>
            {matchingObject && (
              <path
                d={`M${x} ${y - 100 * scale} Q${(x + targetX) / 2} ${y - 150 * scale + motion} ${targetX} ${targetY}`}
                fill="none"
                stroke="#FFD166"
                strokeWidth="3"
                strokeDasharray="7 9"
                opacity={0.65 + Math.sin(frame / 7) * 0.2}
              />
            )}

            <g transform={`translate(${x + 55 * scale} ${y - 155 * scale + motion})`}>
              {action === "typing" && (
                <g>
                  <rect x="-24" y="-18" width="48" height="29" rx="5" fill="#263C5C" stroke="#70D6FF" strokeWidth="2" />
                  <path d="M-17 -10 H17 M-17 -3 H17 M-17 4 H17" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" />
                  <path d="M-12 15 L12 15" stroke="#70D6FF" strokeWidth="3" />
                  <circle cx={Math.sin(frame / 3) * 17} cy="-24" r="3" fill="#FFE082" />
                </g>
              )}

              {action === "reading" && (
                <g transform={`rotate(${Math.sin(frame / 8) * 5})`}>
                  <path d="M-23 -15 Q-8 -21 0 -12 Q8 -21 23 -15 V15 Q8 9 0 18 Q-8 9 -23 15 Z" fill="#FFE5A3" stroke="#A66B35" strokeWidth="2" />
                  <path d="M0 -12 V18 M-17 -7 L-5 -5 M5 -5 L17 -7" stroke="#A66B35" strokeWidth="1.5" />
                </g>
              )}

              {action === "phone" && (
                <g transform={`rotate(${Math.sin(frame / 5) * 8})`}>
                  <rect x="-12" y="-25" width="24" height="43" rx="5" fill="#263C5C" stroke="#70D6FF" strokeWidth="2" />
                  <rect x="-8" y="-19" width="16" height="28" rx="2" fill="#A5E6FF" />
                  <circle cx="0" cy="13" r="2" fill="#FFFFFF" />
                </g>
              )}

              {action === "riding" && (
                <g>
                  <path d="M-25 4 H25 M-18 4 L-8 -12 H12 L24 4" stroke="#70D6FF" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="-18" cy="8" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="20" cy="8" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                  <path d={`M-34 -8 H-48 M-36 0 H-52`} stroke="#FFD166" strokeWidth="3" strokeLinecap="round" />
                </g>
              )}

              {action === "talking" && (
                <g>
                  <path d="M-23 -24 Q0 -43 25 -24 Q35 -5 12 2 L8 12 L0 3 Q-23 3 -23 -24" fill="#FFFFFF" stroke="#8FA6C4" strokeWidth="2" />
                  {[0, 1, 2].map((n) => (
                    <circle key={n} cx={-10 + n * 10} cy="-17" r="2.5" fill="#52647D" />
                  ))}
                </g>
              )}

              {action === "pointing" && (
                <g>
                  <path d="M-18 0 L0 -18 L20 -30 M12 -30 L20 -30 L20 -22" stroke="#FFD166" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="20" cy="-30" r="5" fill="#FFD166" />
                </g>
              )}

              {action === "thinking" && (
                <g>
                  <circle cx="0" cy="-15" r="17" fill="#FFFFFF" />
                  <circle cx="19" cy="-36" r="8" fill="#FFFFFF" />
                  <circle cx="29" cy="-47" r="4" fill="#FFFFFF" />
                  <text x="0" y="-9" textAnchor="middle" fontSize="21" fontWeight="bold" fill="#334155">?</text>
                </g>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
};

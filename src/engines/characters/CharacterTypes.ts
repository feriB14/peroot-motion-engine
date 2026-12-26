export type CharacterExpression =
  | "neutral"
  | "happy"
  | "sad"
  | "angry"
  | "scared"
  | "surprised";

export type CharacterPose =
  | "idle"
  | "walk"
  | "run"
  | "sit"
  | "talk";

export interface CharacterDefinition {
  id: string;
  name: string;
  age: "child" | "teen" | "adult" | "elder";
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  shoes: string;
  accessory?: "glasses" | "hat" | "none";
}

export interface CharacterRendererProps {
  character: CharacterDefinition;
  expression?: CharacterExpression;
  pose?: CharacterPose;
  width?: number;
  height?: number;
}

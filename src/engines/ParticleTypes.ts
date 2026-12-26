export type ParticleType =
  | "dust"
  | "snow"
  | "rain"
  | "stars"
  | "fire"
  | "energy";

export type ParticleConfig = {
  type: ParticleType;
  count?: number;
  color?: string;
  secondaryColor?: string;
  speed?: number;
  direction?: number;
  size?: number;
  opacity?: number;
  spread?: number;
  wind?: number;
  seed?: number;
  loop?: boolean;
};

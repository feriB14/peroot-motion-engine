export type InfographicType =
  | "bar"
  | "line"
  | "pie"
  | "donut"
  | "counter"
  | "progress"
  | "timeline"
  | "comparison";

export type InfographicDatum = {
  label: string;
  value: number;
  color?: string;
  description?: string;
  year?: string | number;
};

export type InfographicConfig = {
  type: InfographicType;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  title?: string;
  data?: InfographicDatum[];
  value?: number;
  startValue?: number;
  maxValue?: number;
  durationFrames?: number;
  color?: string;
  secondaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  showLabels?: boolean;
  showValues?: boolean;
  suffix?: string;
  prefix?: string;
  strokeWidth?: number;
  gap?: number;
};

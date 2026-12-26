import type {
  VisualCameraAngle,
} from "./VisualPromptTypes";

const CAMERA_DESCRIPTIONS: Record<
  VisualCameraAngle,
  string
> = {
  wide: "wide cinematic establishing shot",
  medium: "medium shot with clear subject framing",
  closeup: "cinematic close-up with detailed subject",
  aerial: "high aerial bird's-eye view",
  lowAngle: "dramatic low-angle camera perspective",
  highAngle: "high-angle cinematic perspective",
};

export function buildCameraPrompt(
  angle: VisualCameraAngle
): string {
  return CAMERA_DESCRIPTIONS[angle];
}

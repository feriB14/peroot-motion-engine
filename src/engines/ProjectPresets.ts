import { VideoPreset } from "./VideoPresets";
import { VIDEO_PRESETS } from "./VideoPresets";

export const PROJECT_PRESETS: Record<
  string,
  VideoPreset
> = {
  landscape: VIDEO_PRESETS.landscapeHD,
  fullHD: VIDEO_PRESETS.fullHD,
  portrait: VIDEO_PRESETS.portrait,
  square: VIDEO_PRESETS.square,
  cinematic: VIDEO_PRESETS.cinematic,
};

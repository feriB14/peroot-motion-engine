import type {
  AudioProcessingConfig,
  AudioProcessingPlan,
} from "./AudioProcessingTypes";
import { validateAudioProcessingConfig } from "./AudioProcessingValidator";
import { buildAudioProcessingFilters } from "./AudioProcessingFilter";

export function createAudioProcessingPlan(
  config: AudioProcessingConfig,
  options: {
    durationSeconds?: number;
    inputLabel?: string;
    outputLabel?: string;
  } = {}
): AudioProcessingPlan {
  const inputLabel = options.inputLabel ?? "audio_in";
  const outputLabel = options.outputLabel ?? "audio_processed";

  const errors = validateAudioProcessingConfig(
    config,
    options.durationSeconds
  );

  const filters = errors.length
    ? []
    : buildAudioProcessingFilters(config, options.durationSeconds);

  const filterChain = filters.length
    ? `[${inputLabel}]${filters.join(",")}[${outputLabel}]`
    : `[${inputLabel}]anull[${outputLabel}]`;

  return {
    valid: errors.length === 0,
    filters,
    filterChain,
    inputLabel,
    outputLabel,
    errors,
  };
}

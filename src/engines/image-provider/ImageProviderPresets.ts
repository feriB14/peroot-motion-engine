import { ImageProviderConfig } from "./ImageProviderTypes";

export const IMAGE_PROVIDER_PRESETS: Record<
  string,
  Partial<ImageProviderConfig>
> = {
  local: {
    enabled: true,
    timeoutMs: 60000,
  },

  cloud: {
    enabled: true,
    timeoutMs: 120000,
  },

  disabled: {
    enabled: false,
    timeoutMs: 30000,
  },
};

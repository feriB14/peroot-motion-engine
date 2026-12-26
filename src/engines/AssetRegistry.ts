import { AssetManager } from "./AssetManager";

export const assetRegistry = new AssetManager();

export const registerDefaultAssets = (): void => {
  assetRegistry.registerMany([
    {
      id: "default-font",
      type: "font",
      src: "/fonts/Inter-Regular.ttf",
      description: "Default project font",
    },
    {
      id: "documentary-music",
      type: "audio",
      src: "/audio/documentary.mp3",
      description: "Documentary background music",
    },
  ]);
};

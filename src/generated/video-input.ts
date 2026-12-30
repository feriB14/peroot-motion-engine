// Local fallback config; overwritten by tools/generate-video-input.mjs in Actions.
export const videoInput = {
  title: "PERoot Video",
  caption: "Caption akan muncul di sini",
  assetPath: "assets/input/sample.mp4",
  captionX: 50,
  captionY: 68,
  durationSeconds: 10,
  fps: 30,
  width: 1080,
  height: 1920,
} as const;

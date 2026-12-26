export type AudioDecoderConfig = {
  sampleRate: number;
  channels: number;
  codec: "pcm_s16le";
};

export type DecodedAudio = {
  samples: Float32Array;
  sampleRate: number;
  channels: number;
  durationSeconds: number;
  totalSamples: number;
};

export type AudioDecodeResult = {
  success: boolean;
  inputFile: string;
  output: DecodedAudio | null;
  error?: string;
};

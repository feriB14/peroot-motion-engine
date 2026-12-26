export type DecodedAudio = {
  sampleRate: number;
  channels: number;
  bitsPerSample: number;
  samples: Float32Array[];
  durationSeconds: number;
};

export const decodeWav = (
  buffer: ArrayBuffer
): DecodedAudio => {
  const view = new DataView(buffer);

  const readString = (offset: number, length: number) => {
    let result = "";

    for (let i = 0; i < length; i++) {
      result += String.fromCharCode(
        view.getUint8(offset + i)
      );
    }

    return result;
  };

  if (buffer.byteLength < 44) {
    throw new Error("File WAV terlalu kecil.");
  }

  if (
    readString(0, 4) !== "RIFF" ||
    readString(8, 4) !== "WAVE"
  ) {
    throw new Error("Format file bukan WAV RIFF.");
  }

  let audioFormat = 0;
  let channels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let blockAlign = 0;
  let dataOffset = -1;
  let dataSize = 0;

  let offset = 12;

  while (offset + 8 <= buffer.byteLength) {
    const chunkId = readString(offset, 4);
    const chunkSize = view.getUint32(offset + 4, true);
    const chunkData = offset + 8;

    if (chunkData + chunkSize > buffer.byteLength) {
      throw new Error("Chunk WAV melebihi ukuran file.");
    }

    if (chunkId === "fmt ") {
      if (chunkSize < 16) {
        throw new Error("Chunk format WAV tidak valid.");
      }

      audioFormat = view.getUint16(chunkData, true);
      channels = view.getUint16(chunkData + 2, true);
      sampleRate = view.getUint32(chunkData + 4, true);
      blockAlign = view.getUint16(chunkData + 12, true);
      bitsPerSample = view.getUint16(chunkData + 14, true);
    }

    if (chunkId === "data") {
      dataOffset = chunkData;
      dataSize = chunkSize;
    }

    offset = chunkData + chunkSize + (chunkSize % 2);
  }

  if (dataOffset < 0) {
    throw new Error("Data audio WAV tidak ditemukan.");
  }

  if (
    channels < 1 ||
    sampleRate <= 0 ||
    blockAlign <= 0
  ) {
    throw new Error("Informasi format WAV tidak valid.");
  }

  if (
    audioFormat !== 1 &&
    audioFormat !== 3
  ) {
    throw new Error("Codec WAV belum didukung.");
  }

  if (
    audioFormat === 1 &&
    ![8, 16, 24, 32].includes(bitsPerSample)
  ) {
    throw new Error("Kedalaman PCM WAV tidak didukung.");
  }

  if (
    audioFormat === 3 &&
    bitsPerSample !== 32
  ) {
    throw new Error("Float WAV harus menggunakan 32-bit.");
  }

  const bytesPerSample = bitsPerSample / 8;

  if (blockAlign < channels * bytesPerSample) {
    throw new Error("Block alignment WAV tidak valid.");
  }

  const frameCount = Math.floor(dataSize / blockAlign);

  const samples = Array.from(
    { length: channels },
    () => new Float32Array(frameCount)
  );

  for (let frame = 0; frame < frameCount; frame++) {
    const frameOffset = dataOffset + frame * blockAlign;

    for (let channel = 0; channel < channels; channel++) {
      const sampleOffset =
        frameOffset + channel * bytesPerSample;

      let value = 0;

      if (audioFormat === 3) {
        value = view.getFloat32(sampleOffset, true);
      } else if (bitsPerSample === 8) {
        value = (view.getUint8(sampleOffset) - 128) / 128;
      } else if (bitsPerSample === 16) {
        value = view.getInt16(sampleOffset, true) / 32768;
      } else if (bitsPerSample === 24) {
        let raw =
          view.getUint8(sampleOffset) |
          (view.getUint8(sampleOffset + 1) << 8) |
          (view.getUint8(sampleOffset + 2) << 16);

        if (raw & 0x800000) {
          raw |= 0xFF000000;
        }

        value = raw / 8388608;
      } else if (bitsPerSample === 32) {
        value = view.getInt32(sampleOffset, true) / 2147483648;
      }

      samples[channel][frame] = Math.max(
        -1,
        Math.min(1, Number.isFinite(value) ? value : 0)
      );
    }
  }

  return {
    sampleRate,
    channels,
    bitsPerSample,
    samples,
    durationSeconds: frameCount / sampleRate,
  };
};

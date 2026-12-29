import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const project = JSON.parse(
  await fs.readFile("projects/active.json", "utf8")
);

const narration = Array.isArray(project.narration)
  ? project.narration.map(x => String(x ?? "").trim()).filter(Boolean)
  : [];

if (!narration.length) {
  throw new Error("Naskah narasi kosong.");
}

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;
const outputAudio = "public/peroot-demo-narration.wav";
const outputTiming = "src/narration-timing.ts";

function run(command, args) {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024
  });

  if (result.error || result.status !== 0) {
    throw new Error(
      result.error?.message ||
      result.stderr ||
      `${command} gagal`
    );
  }

  return result;
}

function splitSentences(items) {
  return items.flatMap(item =>
    (item.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [item])
      .map(x => x.trim())
      .filter(Boolean)
  );
}

async function writeTiming(segments, duration) {
  if (!segments.length || !Number.isFinite(duration) || duration <= 0) {
    throw new Error("Audio atau timestamp tidak valid.");
  }

  let previous = -1;

  for (const [i, item] of segments.entries()) {
    if (
      !item.text ||
      !Number.isFinite(item.start) ||
      !Number.isFinite(item.end) ||
      item.start < 0 ||
      item.end <= item.start ||
      item.start < previous ||
      item.end > duration + 1
    ) {
      throw new Error(`Timestamp tidak valid pada bagian ${i + 1}.`);
    }

    previous = item.start;
  }

  const source =
    `export const NARRATION_DURATION = ${duration.toFixed(3)};\n` +
    `export const narrationSegments = ${JSON.stringify(segments, null, 2)} as const;\n`;

  await fs.writeFile(outputTiming, source);
}

function readWav(buffer) {
  if (
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WAVE"
  ) {
    throw new Error("File WAV tidak valid.");
  }

  let format;
  let data;

  for (let offset = 12; offset + 8 <= buffer.length;) {
    const id = buffer.toString("ascii", offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;

    if (start + size > buffer.length) break;

    if (id === "fmt ") {
      format = {
        codec: buffer.readUInt16LE(start),
        channels: buffer.readUInt16LE(start + 2),
        rate: buffer.readUInt32LE(start + 4),
        bits: buffer.readUInt16LE(start + 14)
      };
    }

    if (id === "data") {
      data = buffer.subarray(start, start + size);
    }

    offset = start + size + (size % 2);
  }

  if (!format || !data || format.codec !== 1 || format.bits !== 16) {
    throw new Error("WAV harus menggunakan PCM 16-bit.");
  }

  return { ...format, data };
}

function makeWav(pcm, rate, channels) {
  const header = Buffer.alloc(44);
  const align = channels * 2;

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * align, 28);
  header.writeUInt16LE(align, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);

  return Buffer.concat([header, pcm]);
}

async function runEdgeTTS(sentence, output, voices) {
  let lastError;
  for (const voice of voices) {
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        run("edge-tts", [
          "--voice", voice,
          "--rate=+0%",
          "--pitch=+0Hz",
          "--volume=+0%",
          "--text", sentence,
          "--write-media", output
        ]);
        return voice;
      } catch (error) {
        lastError = error;
        console.warn(`Edge TTS ${voice}, percobaan ${attempt}/3 gagal.`);
        await new Promise((resolve) => setTimeout(resolve, 1200 * attempt));
      }
    }
  }
  throw lastError || new Error("Semua suara Edge TTS gagal.");
}

async function localTTS() {
  const sentences = splitSentences(narration);
  const temp = await fs.mkdtemp(
    path.join(os.tmpdir(), "peroot-edge-")
  );
  const chunks = [];
  const segments = [];
  let cursor = 0;
  const sampleRate = 22050;
  const channels = 1;
  const voice = process.env.EDGE_TTS_VOICE || "id-ID-ArdiNeural";
  const voices = [...new Set([voice, "id-ID-GadisNeural", "id-ID-ArdiNeural"])];

  try {
    for (const [i, sentence] of sentences.entries()) {
      const mp3 = path.join(temp, `part-${i}.mp3`);
      const wav = path.join(temp, `part-${i}.wav`);

      const usedVoice = await runEdgeTTS(sentence, mp3, voices);

      run("ffmpeg", [
        "-nostdin", "-y", "-hide_banner", "-loglevel", "error",
        "-i", mp3,
        "-ac", String(channels),
        "-ar", String(sampleRate),
        "-c:a", "pcm_s16le",
        wav
      ]);

      const audio = readWav(await fs.readFile(wav));
      if (audio.rate !== sampleRate || audio.channels !== channels) {
        throw new Error("Format audio Edge TTS tidak sesuai.");
      }

      const duration = audio.data.length / (sampleRate * channels * 2);
      segments.push({
        text: sentence,
        start: cursor,
        end: cursor + duration
      });
      chunks.push(audio.data);
      cursor += duration;

      if (i < sentences.length - 1) {
        const pause = 0.24;
        chunks.push(Buffer.alloc(
          Math.round(sampleRate * pause) * channels * 2
        ));
        cursor += pause;
      }

      console.log(`Edge TTS: segmen ${i + 1}/${sentences.length} (${usedVoice})`);
    }

    await fs.mkdir("public", { recursive: true });
    await fs.mkdir("src", { recursive: true });

    const pcm = Buffer.concat(chunks);
    await fs.writeFile(
      outputAudio,
      makeWav(pcm, sampleRate, channels)
    );
    await writeTiming(segments, cursor);

    console.log(`TTS fallback: Edge TTS (${voice}).`);
    console.log(`Subtitle: ${segments.length} bagian.`);
    console.log(`Durasi: ${cursor.toFixed(2)} detik.`);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}

async function elevenLabsTTS() {
  if (!apiKey || !voiceId) {
    throw new Error("Kredensial ElevenLabs tidak tersedia.");
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: narration.join(" "),
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.45,
          similarity_boost: 0.8,
          style: 0.2,
          use_speaker_boost: true
        }
      }),
      signal: AbortSignal.timeout(120000)
    }
  );

  if (!response.ok) {
    throw new Error(
      `ElevenLabs HTTP ${response.status}: ${(await response.text()).slice(0, 700)}`
    );
  }

  const result = await response.json();
  const a = result.alignment;

  if (!result.audio_base64 || !a) {
    throw new Error("Audio atau alignment ElevenLabs kosong.");
  }

  const chars = a.characters;
  const starts = a.character_start_times_seconds;
  const ends = a.character_end_times_seconds;

  if (
    !chars?.length ||
    chars.length !== starts?.length ||
    chars.length !== ends?.length
  ) {
    throw new Error("Alignment ElevenLabs tidak valid.");
  }

  const segments = [];
  let phrase = "";
  let phraseStart = 0;
  let phraseEnd = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];

    if (!phrase && !ch.trim()) continue;
    if (!phrase) phraseStart = starts[i];

    phrase += ch;
    phraseEnd = ends[i];

    if (/[.!?]/.test(ch) || (phrase.length >= 100 && /\s/.test(ch))) {
      const text = phrase.trim();

      if (text) {
        segments.push({
          text,
          start: phraseStart,
          end: phraseEnd
        });
      }

      phrase = "";
    }
  }

  if (phrase.trim()) {
    segments.push({
      text: phrase.trim(),
      start: phraseStart,
      end: phraseEnd
    });
  }

  const duration = Math.max(...ends) + 0.35;
  const temp = await fs.mkdtemp(
    path.join(os.tmpdir(), "peroot-eleven-")
  );

  try {
    const mp3 = path.join(temp, "narration.mp3");
    const wav = path.join(temp, "narration.wav");

    await fs.writeFile(
      mp3,
      Buffer.from(result.audio_base64, "base64")
    );

    run("ffmpeg", [
      "-nostdin", "-y", "-hide_banner", "-loglevel", "error",
      "-i", mp3,
      "-ac", "1",
      "-ar", "22050",
      "-c:a", "pcm_s16le",
      wav
    ]);

    await fs.mkdir("public", { recursive: true });
    await fs.mkdir("src", { recursive: true });

    await fs.copyFile(wav, outputAudio);
    await writeTiming(segments, duration);

    console.log("TTS: ElevenLabs.");
    console.log(`Subtitle: ${segments.length} bagian.`);
    console.log(`Durasi: ${duration.toFixed(2)} detik.`);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}

try {
  await elevenLabsTTS();
} catch (error) {
  console.warn("[PERoot TTS] Beralih otomatis ke Edge TTS.");
  console.warn(error instanceof Error ? error.message : String(error));
  await localTTS();
}

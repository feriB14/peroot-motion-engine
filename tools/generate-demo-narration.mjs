import fs from "node:fs/promises";

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;

if (!apiKey || !voiceId) {
  throw new Error("ELEVENLABS_API_KEY atau ELEVENLABS_VOICE_ID belum tersedia.");
}

const sentences = [
  "Selamat datang di dunia kerja tahun 2026.",
  "Tahun ketika perusahaan ingin karyawan bekerja seperti robot, tetapi tetap dibayar seperti magang.",
  "Setiap pagi kita mengejar target. Siang menghadiri rapat. Sore mendapat tugas tambahan.",
  "Besoknya target baru. Karena ternyata pekerjaan kemarin belum cukup untuk membuat kita bahagia.",
  "Harga kebutuhan naik, biaya hidup naik, tuntutan juga naik. Yang tidak naik cuma gaji.",
  "Sekarang ada kecerdasan buatan yang katanya akan membantu pekerjaan manusia.",
  "Tenang saja. Kita tidak perlu takut digantikan AI. Sebab sebelum AI datang, kita sudah lebih dulu kelelahan.",
  "Tapi besok tetap masuk kerja. Karena cicilan tidak menerima alasan burnout.",
  "Selamat bekerja. Semoga tahun depan bukan cuma target perusahaan yang tercapai, tetapi juga target hidup kita."
];

const text = sentences.join(" ");

const response = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps?output_format=mp3_44100_128`,
  {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.45,
        similarity_boost: 0.8,
        style: 0.2,
        use_speaker_boost: true
      }
    })
  }
);

if (!response.ok) {
  throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`);
}

const result = await response.json();
if (!result.audio_base64 || !result.alignment) {
  throw new Error("Respons ElevenLabs tidak memiliki audio atau timestamp.");
}

const a = result.alignment;
const chars = a.characters;
const starts = a.character_start_times_seconds;
const ends = a.character_end_times_seconds;

if (!chars?.length || chars.length !== starts.length || chars.length !== ends.length) {
  throw new Error("Data timestamp ElevenLabs tidak valid.");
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

  if (/[.!?]/.test(ch)) {
    const value = phrase.trim();
    if (value) segments.push({
      text: value,
      start: phraseStart,
      end: phraseEnd
    });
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

const duration = Math.max(...ends) + 1.5;

await fs.mkdir("public", { recursive: true });
await fs.mkdir("src", { recursive: true });

await fs.writeFile(
  "public/peroot-demo-narration.mp3",
  Buffer.from(result.audio_base64, "base64")
);

const moduleContent =
  `export const NARRATION_DURATION = ${duration};\n` +
  `export const narrationSegments = ${JSON.stringify(segments, null, 2)} as const;\n`;

await fs.writeFile("src/narration-timing.ts", moduleContent);

console.log(`Audio dan ${segments.length} subtitle berhasil dibuat.`);
console.log(`Durasi narasi: ${duration.toFixed(2)} detik.`);

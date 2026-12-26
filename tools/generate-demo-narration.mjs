import fs from "node:fs/promises";

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;

if (!apiKey) throw new Error("ELEVENLABS_API_KEY belum diatur.");
if (!voiceId) throw new Error("ELEVENLABS_VOICE_ID belum diatur.");

const text = [
  "Kenalkan PERoot Motion Engine.",
  "Mesin grafis gerak untuk mengubah ide menjadi video.",
  "Dibangun menggunakan React, Remotion, dan TypeScript.",
  "Dari ide sederhana menjadi karya visual."
].join(" ");

const response = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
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
        style: 0.15,
        use_speaker_boost: true
      }
    })
  }
);

if (!response.ok) {
  const detail = await response.text();
  throw new Error(`ElevenLabs API ${response.status}: ${detail}`);
}

const audio = Buffer.from(await response.arrayBuffer());

if (audio.length < 1000) {
  throw new Error("Audio ElevenLabs kosong atau tidak valid.");
}

await fs.mkdir("public", { recursive: true });
await fs.writeFile("public/peroot-demo-narration.mp3", audio);

console.log(`ElevenLabs TTS berhasil: ${audio.length} bytes`);

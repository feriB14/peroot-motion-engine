import fs from "node:fs/promises";

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;

if (!apiKey || !voiceId) {
  throw new Error("ElevenLabs API key atau Voice ID belum tersedia.");
}

const text = [
  "Selamat datang di dunia kerja tahun 2026.",
  "Tahun ketika perusahaan ingin karyawan bekerja seperti robot, tetapi tetap dibayar seperti magang.",
  "Setiap pagi kita mengejar target. Siang menghadiri rapat. Sore mendapat tugas tambahan.",
  "Besoknya? Target baru. Karena ternyata pekerjaan kemarin belum cukup untuk membuat kita bahagia.",
  "Harga kebutuhan naik, biaya hidup naik, tuntutan juga naik. Yang tidak naik cuma gaji.",
  "Sekarang ada kecerdasan buatan yang katanya akan membantu pekerjaan manusia.",
  "Tenang saja. Kita tidak perlu takut digantikan AI. Sebab sebelum AI datang, kita sudah lebih dulu kelelahan.",
  "Tapi besok tetap masuk kerja. Karena cicilan tidak menerima alasan burnout.",
  "Selamat bekerja. Semoga tahun depan bukan cuma target perusahaan yang tercapai, tetapi juga target hidup kita."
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
        style: 0.2,
        use_speaker_boost: true
      }
    })
  }
);

if (!response.ok) {
  throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`);
}

const audio = Buffer.from(await response.arrayBuffer());
if (audio.length < 1000) throw new Error("Audio tidak valid.");

await fs.mkdir("public", { recursive: true });
await fs.writeFile("public/peroot-demo-narration.mp3", audio);
console.log(`Narasi berhasil dibuat: ${audio.length} bytes`);

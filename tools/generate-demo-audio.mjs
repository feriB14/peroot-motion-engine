import fs from "node:fs";

const rate = 22050;
const seconds = 15;
const count = rate * seconds;
const data = Buffer.alloc(count * 4);

const chords = [
  [261.63, 329.63, 392.00],
  [220.00, 261.63, 329.63],
  [174.61, 220.00, 261.63],
  [196.00, 246.94, 293.66],
];

for (let i = 0; i < count; i++) {
  const t = i / rate;
  const chord = chords[Math.floor(t / 3.75) % chords.length];
  const fade = Math.min(1, t / 1.2, (seconds - t) / 1.5);
  let sample = 0;

  for (const frequency of chord) {
    sample += Math.sin(2 * Math.PI * frequency * t);
    sample += 0.22 * Math.sin(4 * Math.PI * frequency * t);
  }

  sample = sample / (chord.length * 1.22);
  sample *= Math.max(0, fade) * 0.18;

  const value = Math.max(-1, Math.min(1, sample));
  const pcm = Math.round(value * 32767);

  data.writeInt16LE(pcm, i * 4);
  data.writeInt16LE(pcm, i * 4 + 2);
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + data.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22);
header.writeUInt32LE(rate, 24);
header.writeUInt32LE(rate * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(data.length, 40);

fs.writeFileSync("public/peroot-demo-music.wav", Buffer.concat([header, data]));
console.log("Musik demo berhasil dibuat.");

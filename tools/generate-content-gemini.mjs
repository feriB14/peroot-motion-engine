import fs from "node:fs";

const key = process.env.GEMINI_API_KEY;
const theme = (process.env.CONTENT_THEME || "").trim();
const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

if (!key) throw new Error("Secret GEMINI_API_KEY belum dipasang.");
if (theme.length < 5) throw new Error("Tema wajib diisi minimal 5 karakter.");
if (theme.length > 300) throw new Error("Tema maksimal 300 karakter.");

const schema = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    theme: { type: "STRING" },
    narration: {
      type: "ARRAY",
      items: { type: "STRING" }
    }
  },
  required: ["title", "theme", "narration"]
};

const prompt = `
Kamu adalah penulis naskah video dokumenter dan satire sosial Indonesia.

TEMA WAJIB DARI PENGGUNA:
${theme}

Jangan mengganti tema ini dengan tema lain.
Kembangkan tema tersebut menjadi naskah video animasi 2D kartun.

TARGET:
- Durasi 120 sampai 150 detik (minimal 2 menit).
- Bahasa Indonesia alami dan komunikatif.
- Sekitar 260 sampai 330 kata.
- Bagi menjadi 14 sampai 18 segmen narasi.
- Setiap segmen 1 sampai 3 kalimat.
- Pembukaan harus langsung menarik perhatian.
- Cerita berkembang secara logis dan tidak berulang.
- Akhiri dengan kesimpulan atau kalimat yang membekas.
- Hindari klaim fakta yang tidak dapat dipastikan.
- Jangan menulis petunjuk visual atau instruksi kamera.
- Jangan menambahkan penjelasan di luar hasil JSON.

Buat judul yang kuat dan sesuai tema.
`;

const requestBody = {
  contents: [{ parts: [{ text: prompt }] }],
  generationConfig: {
    responseMimeType: "application/json",
    responseJsonSchema: schema,
    temperature: 0.85,
    maxOutputTokens: 7000
  }
};

const modelCandidates = [...new Set([model, "gemini-3.5-flash-lite"])];
let response;
let raw = "";
let lastFailure = "";

for (const candidateModel of modelCandidates) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${candidateModel}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": key
          },
          body: JSON.stringify(requestBody),
          signal: AbortSignal.timeout(120000)
        }
      );
      raw = await response.text();

      if (response.ok) {
        console.log(`Gemini berhasil menggunakan model: ${candidateModel}`);
        break;
      }

      lastFailure = `Gemini ${candidateModel} HTTP ${response.status}: ${raw.slice(0, 500)}`;
      const retryable = [429, 500, 502, 503, 504].includes(response.status);
      if (!retryable) break;
    } catch (error) {
      lastFailure = error instanceof Error ? error.message : String(error);
    }

    if (attempt < 3) {
      const delay = 1500 * attempt;
      console.warn(`Gemini ${candidateModel} percobaan ${attempt}/3 gagal; retry ${delay}ms.`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  if (response?.ok) break;
  console.warn(`Gemini model ${candidateModel} gagal; mencoba fallback berikutnya.`);
}

if (!response?.ok) {
  throw new Error(lastFailure || "Semua model Gemini gagal menghasilkan naskah.");
}

const result = JSON.parse(raw);
const candidate = result.candidates?.[0];

if (!candidate || candidate.finishReason === "MAX_TOKENS") {
  throw new Error("Gemini tidak menghasilkan naskah lengkap.");
}

const output = candidate.content?.parts
  ?.map(part => part.text || "")
  .join("")
  .trim();

if (!output) throw new Error("Jawaban Gemini kosong.");

const data = JSON.parse(output);

if (
  typeof data.title !== "string" ||
  typeof data.theme !== "string" ||
  !Array.isArray(data.narration) ||
  data.narration.length < 14 ||
  data.narration.length > 18 ||
  data.narration.some(x => typeof x !== "string" || !x.trim())
) {
  throw new Error("Struktur naskah tidak sesuai ketentuan.");
}

const words = data.narration.join(" ")
  .trim()
  .split(/\s+/)
  .filter(Boolean).length;

if (words < 260 || words > 330) {
  throw new Error(`Jumlah kata ${words} di luar target 260-330 kata. Silakan jalankan ulang.`);
}

const slug = data.title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "")
  .slice(0, 40);

const project = {
  id: `peroot-${slug}-${Date.now()}`,
  title: data.title.trim().slice(0, 90),
  theme: theme,
  format: "portrait",
  visualStyle: "2d-cartoon",
  fps: 30,
  narration: data.narration.map(x => x.trim())
};

fs.writeFileSync(
  "projects/active.json",
  JSON.stringify(project, null, 2) + "\n"
);

console.log("=== NASKAH VIDEO MINIMAL 2 MENIT BERHASIL DIBUAT ===");
console.log("Tema:", theme);
console.log("Judul:", project.title);
console.log("Jumlah segmen:", project.narration.length);
console.log("Jumlah kata:", words);
console.log("File: projects/active.json");

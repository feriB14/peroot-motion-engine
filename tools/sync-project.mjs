import fs from "node:fs/promises";

const input = "projects/active.json";
const output = "src/generated/active-project.ts";

const project = JSON.parse(await fs.readFile(input, "utf8"));

if (!project.id || !project.title || !Array.isArray(project.narration) || !project.narration.length) {
  throw new Error("Struktur projects/active.json belum valid.");
}

const content = `// File otomatis dari projects/active.json. Jangan edit manual.
export const activeProject = ${JSON.stringify(project, null, 2)} as const;

export type ActiveProject = typeof activeProject;
`;

await fs.writeFile(output, content);
console.log("Proyek tersinkron:", project.id);
console.log("Bagian narasi:", project.narration.length);

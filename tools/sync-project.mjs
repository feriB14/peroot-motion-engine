import fs from "node:fs/promises";
const p=JSON.parse(await fs.readFile("projects/active.json","utf8"));
if(!p.id||!p.title||!Array.isArray(p.scenes)||!p.scenes.length||p.scenes.some(s=>!s.caption||!s.pose||!s.expression))throw new Error("Struktur proyek caption tidak valid.");
const out=`// Generated from projects/active.json. Do not edit.\\nexport const activeProject = ${JSON.stringify(p,null,2)} as const;\\nexport type ActiveProject = typeof activeProject;\\n`;
await fs.mkdir("src/generated",{recursive:true});await fs.writeFile("src/generated/active-project.ts",out);
console.log(`Sinkronisasi berhasil: ${p.scenes.length} scene.`);

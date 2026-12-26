import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const project = JSON.parse(
  await fs.readFile("projects/active.json", "utf8")
);

const title = String(project.title || "PERoot Video")
  .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
  .replace(/\s+/g, " ")
  .trim();

const filename = `${title || "PERoot Video"}.mp4`;

const ignored = new Set([
  ".git",
  "node_modules",
  ".github",
  ".cache",
]);

const candidates = [];

async function scan(dir) {
  let entries;

  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) {
        await scan(path.join(dir, entry.name));
      }
    } else if (
      entry.isFile() &&
      entry.name.toLowerCase().endsWith(".mp4")
    ) {
      const full = path.join(dir, entry.name);
      const stat = await fs.stat(full);

      candidates.push({
        full,
        mtime: stat.mtimeMs,
        size: stat.size,
      });
    }
  }
}

await scan(root);

if (!candidates.length) {
  throw new Error("File MP4 hasil render tidak ditemukan.");
}

candidates.sort((a, b) => b.mtime - a.mtime);

const source = candidates[0].full;
const destination = path.join(path.dirname(source), filename);

if (source !== destination) {
  await fs.rename(source, destination);
}

const relativePath = path.relative(root, destination);

console.log("Judul video:", title);
console.log("Nama MP4:", filename);
console.log("Lokasi:", relativePath);

if (process.env.GITHUB_ENV) {
  await fs.appendFile(
    process.env.GITHUB_ENV,
    `VIDEO_FILE=${relativePath}\nARTIFACT_NAME=${title}\n`
  );
}

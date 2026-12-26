import path from "node:path";

export function createQuarantineId(): string {
  return `quarantine_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

export function getSafeQuarantinePath(
  root: string,
  originalPath: string,
  preserveStructure: boolean
): string {
  const absoluteRoot = path.resolve(root);
  const filename = path.basename(originalPath);

  const relative = preserveStructure
    ? path.relative(process.cwd(), path.resolve(originalPath))
    : filename;

  const target = path.resolve(
    absoluteRoot,
    relative
  );

  if (
    target !== absoluteRoot &&
    !target.startsWith(absoluteRoot + path.sep)
  ) {
    throw new Error("Lokasi karantina tidak aman.");
  }

  return target;
}

export function isInsideDirectory(
  filePath: string,
  directory: string
): boolean {
  const file = path.resolve(filePath);
  const root = path.resolve(directory);

  return file === root ||
    file.startsWith(root + path.sep);
}

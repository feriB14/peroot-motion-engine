import path from "node:path";

export function resolveAutomationPaths(
  rootDirectory: string,
  watcherDirectories: string[]
) {
  const root = path.resolve(rootDirectory);

  return {
    rootDirectory: root,
    watcherDirectories: watcherDirectories.map(
      directory => path.resolve(directory)
    )
  };
}

export function createAutomationSummary(
  totalFiles: number,
  registered: number,
  updated: number,
  removed: number,
  failed: number
) {
  return {
    totalFiles,
    registered,
    updated,
    removed,
    failed,
    successful: failed === 0
  };
}

import path from "node:path";

export const resolveStoragePath = (
  rootDirectory: string,
  fileName: string,
): string => {
  return path.resolve(rootDirectory, fileName);
};

export const serializeJSON = (
  data: unknown,
  prettyPrint = true,
): string => {
  return JSON.stringify(
    data,
    null,
    prettyPrint ? 2 : 0,
  );
};

export const parseJSON = <T>(content: string): T => {
  return JSON.parse(content) as T;
};

export const createPersistenceTimestamp = (): string => {
  return new Date().toISOString();
};

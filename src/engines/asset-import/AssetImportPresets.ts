import type {AssetCategory} from "../asset-catalog/AssetCatalogTypes";

export const ASSET_EXTENSION_MAP: Record<
  string,
  {
    mediaType: "image" | "audio" | "video" | "font" | "other";
    mimeType: string;
    category: AssetCategory;
  }
> = {
  png: {mediaType: "image", mimeType: "image/png", category: "object"},
  jpg: {mediaType: "image", mimeType: "image/jpeg", category: "object"},
  jpeg: {mediaType: "image", mimeType: "image/jpeg", category: "object"},
  webp: {mediaType: "image", mimeType: "image/webp", category: "object"},
  svg: {mediaType: "image", mimeType: "image/svg+xml", category: "icon"},
  gif: {mediaType: "image", mimeType: "image/gif", category: "object"},
  mp3: {mediaType: "audio", mimeType: "audio/mpeg", category: "audio"},
  wav: {mediaType: "audio", mimeType: "audio/wav", category: "audio"},
  ogg: {mediaType: "audio", mimeType: "audio/ogg", category: "audio"},
  m4a: {mediaType: "audio", mimeType: "audio/mp4", category: "audio"},
  mp4: {mediaType: "video", mimeType: "video/mp4", category: "other"},
  webm: {mediaType: "video", mimeType: "video/webm", category: "other"},
  mov: {mediaType: "video", mimeType: "video/quicktime", category: "other"},
  ttf: {mediaType: "font", mimeType: "font/ttf", category: "font"},
  otf: {mediaType: "font", mimeType: "font/otf", category: "font"},
  woff: {mediaType: "font", mimeType: "font/woff", category: "font"},
  woff2: {mediaType: "font", mimeType: "font/woff2", category: "font"},
};

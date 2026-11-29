import { imgSrc } from "@/lib/assets";
const BASE = "/portofolio-sindhu";

const HEIC_REPLACEMENTS: Record<string, string> = {
  "/IMG_2535.HEIC": "/IMG_2535-hero.jpg",
  // Tambahkan mapping lain jika ada file .heic yang sudah dikonversi ke .jpg/.png, misal:
  // "/gallery/IMG_0314.HEIC": "/gallery/IMG_0314.jpg",
};

export function imgSrc(path: string): string {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }

  let normalized = path.startsWith("/") ? path : `/${path}`;

  if (normalized.toLowerCase().endsWith(".heic")) {
    normalized =
      HEIC_REPLACEMENTS[normalized] ??
      HEIC_REPLACEMENTS[normalized.toUpperCase()] ??
      "/portrait-placeholder.svg";
  }

  const withBase = normalized.startsWith(BASE)
    ? normalized
    : `${BASE}${normalized}`;

  return encodeURI(withBase);
}

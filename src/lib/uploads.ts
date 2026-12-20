import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("/src/uploads/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}", { eager: true });
const find = (key?: string) => (key ? files[key.startsWith("/") ? key : "/" + key]?.default : undefined);

export async function squareImage(key: string | undefined, size: number) {
  const src = find(key); if (!src) return null;
  return (await getImage({ src, width: size, height: size, fit: "cover", format: "webp", quality: 85 })).src;
}
export async function wideImage(key: string | undefined, width: number) {
  const src = find(key); if (!src) return null;
  return (await getImage({ src, width: Math.min(width, src.width), format: "webp", quality: 82 })).src;
}

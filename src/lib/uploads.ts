import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("/src/uploads/*.{jpg,jpeg,png,webp,avif,gif}", { eager: true });
export async function squareImage(key: string | undefined, size: number) {
  const mod = key && files[key.startsWith("/") ? key : "/" + key];
  if (!mod) return null;
  const img = await getImage({ src: mod.default, width: size, height: size, fit: "cover", format: "webp", quality: 85 });
  return img.src;
}

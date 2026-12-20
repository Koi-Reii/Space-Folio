// Build-time helpers: resolve uploaded images and pull dominant hues out of them.
import sharp from "sharp";
import path from "node:path";
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/uploads/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", { eager: true });

export type Picture = {
  id: string; title: string; date: Date; alt: string; note?: string;
  src: string; full: string; width: number; height: number;
  hues: number[]; mono: boolean;
};

function rgbToHsv(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}

// Dominant hues: weight each pixel by how colourful it is, bin into 10° buckets,
// smooth the histogram, and keep the strongest bucket(s). Mostly-grey images are "mono".
async function analyse(file: string) {
  const { data, info } = await sharp(file).rotate().resize(64, 64, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Array(36).fill(0);
  let colourful = 0, total = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    const { h, s, v } = rgbToHsv(data[i], data[i + 1], data[i + 2]);
    total++;
    if (s < 0.18 || v < 0.15 || v > 0.97) continue;
    colourful++;
    bins[Math.floor(h / 10) % 36] += s * v;
  }
  const smooth = bins.map((_, i) => bins[(i + 35) % 36] * 0.5 + bins[i] + bins[(i + 1) % 36] * 0.5);
  const top = Math.max(...smooth);
  const hues: number[] = [];
  const order = smooth.map((w, i) => ({ w, i })).sort((a, b) => b.w - a.w);
  for (const { w, i } of order) {
    if (w < top * 0.6 || hues.length >= 2) break;
    const hue = i * 10 + 5;
    if (hues.every((x) => Math.min(Math.abs(x - hue), 360 - Math.abs(x - hue)) > 40)) hues.push(hue);
  }
  return { hues, mono: colourful / Math.max(total, 1) < 0.12 || !hues.length };
}

export async function toPicture(entry: { id: string; data: any }): Promise<Picture | null> {
  const d = entry.data;
  const key = d.image.startsWith("/") ? d.image : "/" + d.image;
  const mod = files[key];
  if (!mod) { console.warn(`[pictures] ${entry.id}: no file at ${key}`); return null; }
  const meta = mod.default;
  // getImage re-encodes to webp, which drops EXIF (including GPS).
  const thumb = await getImage({ src: meta, width: 640, format: "webp", quality: 78 });
  const full = await getImage({ src: meta, width: Math.min(meta.width, 1800), format: "webp", quality: 82 });
  const { hues, mono } = await analyse(path.join(process.cwd(), key));
  return {
    id: entry.id, title: d.title, date: d.date, alt: d.alt || d.title, note: d.note,
    src: thumb.src, full: full.src, width: meta.width, height: meta.height,
    hues: d.hue != null ? [d.hue] : hues, mono: d.hue != null ? false : mono,
  };
}

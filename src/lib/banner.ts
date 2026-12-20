// Turns the banner picture into a 2-colour dithered image at build time (the crunchy pixel look).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import site from "../data/site.json";

const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
let cache: string | null | undefined;

export async function bannerUri(): Promise<string | null> {
  if (cache !== undefined) return cache;
  const key = (site as any).banner as string | undefined;
  const file = key ? path.join(process.cwd(), key.replace(/^\//, "")) : "";
  if (!key || !fs.existsSync(file)) return (cache = null);
  const W = 480, H = 128;
  const base = sharp(file).rotate().resize(W, H, { fit: "cover", position: "attention" });
  if ((site as any).ditherBanner === false) {
    const buf = await base.webp({ quality: 80 }).toBuffer();
    return (cache = `data:image/webp;base64,${buf.toString("base64")}`);
  }
  const { data } = await base.greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const on = data[y * W + x] > ((BAYER[y % 4][x % 4] + 0.5) / 16) * 255;
    const v = on ? 236 : 12, i = (y * W + x) * 3;
    out[i] = out[i + 1] = out[i + 2] = v;
  }
  const png = await sharp(out, { raw: { width: W, height: H, channels: 3 } }).png({ palette: true, colours: 2 }).toBuffer();
  return (cache = `data:image/png;base64,${png.toString("base64")}`);
}

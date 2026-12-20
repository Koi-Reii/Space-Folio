import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Photos and art share one shape. Originals live in src/uploads (not in /public),
// and the build re-encodes them, which also strips EXIF/GPS data.
const picture = z.object({
  title: z.string(),
  date: z.coerce.date(),
  image: z.string(),
  alt: z.string().default(""),
  note: z.string().optional(),
  // Optional manual override (0-360) if the automatic colour pick is wrong.
  hue: z.number().min(0).max(360).optional(),
  draft: z.boolean().default(false),
});

const photos = defineCollection({ loader: glob({ pattern: "**/*.yml", base: "./src/content/photos" }), schema: picture });
const art = defineCollection({ loader: glob({ pattern: "**/*.yml", base: "./src/content/art" }), schema: picture });

export const collections = { posts, photos, art };

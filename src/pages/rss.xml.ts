import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import site from "../data/site.json";
import type { APIContext } from "astro";
export async function GET(context: APIContext) {
  const posts = (await getCollection("posts")).filter((p) => !p.data.draft).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: site.handle, description: site.bio, site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.description, link: `${import.meta.env.BASE_URL.replace(/\/$/, "")}/blog/${p.id}/` })),
  });
}

import { defineConfig } from "astro/config";

// On GitHub Pages the workflow sets SITE_URL and BASE_PATH for you.
// Locally both fall back to the defaults, so `npm run dev` just works.
export default defineConfig({
  site: process.env.SITE_URL || "http://localhost:4321",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  image: { service: { entrypoint: "astro/assets/services/sharp" } },
});

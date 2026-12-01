// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  output: "static",
  // Set the verified production URL in Cloudflare Pages, including on previews.
  site: process.env.SITE_URL || undefined,
});

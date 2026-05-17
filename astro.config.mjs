import { defineConfig } from "astro/config";

const isNetlify = process.env.DEPLOY_TARGET === "netlify" || process.env.NETLIFY === "true";

export default defineConfig({
  site: process.env.URL ?? "https://draug35.github.io",
  base: isNetlify ? "/" : "/PsikologiaBTX2"
});

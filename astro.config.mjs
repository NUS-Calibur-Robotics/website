// @ts-check
import { createRequire } from "node:module";
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

const require = createRequire(import.meta.url);
const astroPrerenderEntry = require.resolve("astro/entrypoints/prerender");

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      {
        name: "resolve-astro-prerender-entry",
        enforce: "pre",
        resolveId(id) {
          if (id === "astro/entrypoints/prerender") {
            return astroPrerenderEntry;
          }
        },
      },
      tailwindcss(),
    ],
  },
});

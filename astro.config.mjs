// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://abhay2712.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" keeps asset paths relative so the build works on GitHub Pages, Vercel or any static host.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  // three.js is large but lazy-loaded with the hero scene, so the warning is expected
  build: { chunkSizeWarningLimit: 1000 },
});

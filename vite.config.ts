import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The site has real page URLs (/projects, /skills...), so assets load from the site root.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  // three.js is large but lazy-loaded with the hero scene, so the warning is expected
  build: { chunkSizeWarningLimit: 1000 },
});

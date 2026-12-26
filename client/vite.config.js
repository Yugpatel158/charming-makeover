import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  // Don't pick up PostCSS/Tailwind configs from parent folders
  css: { postcss: {} },
  resolve: {
    alias: {
      // Shared content file (single source of truth for contact details)
      "@content": fileURLToPath(new URL("../server/src/data/content.js", import.meta.url)),
    },
  },
  server: {
    port: 5173,
    fs: { allow: [".."] },
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});

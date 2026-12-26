import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

// Contact details are edited in server/src/data/site.js. The client keeps a committed copy
// (src/data/site.js) so it builds on its own, as a separate Vercel service.
const sharedSite = fileURLToPath(new URL("../server/src/data/site.js", import.meta.url));
const localSite = fileURLToPath(new URL("./src/data/site.js", import.meta.url));

function syncSite() {
  if (!fs.existsSync(sharedSite)) return; // client deployed on its own: use the committed copy
  const source = fs.readFileSync(sharedSite, "utf8");
  if (!fs.existsSync(localSite) || fs.readFileSync(localSite, "utf8") !== source) {
    fs.writeFileSync(localSite, source);
  }
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "sync-site-details",
      buildStart: syncSite,
      configureServer(server) {
        server.watcher.add(sharedSite);
        server.watcher.on("change", (file) => {
          if (file.replace(/\\/g, "/") === sharedSite.replace(/\\/g, "/")) syncSite();
        });
      },
    },
  ],
  // Don't pick up PostCSS/Tailwind configs from parent folders
  css: { postcss: {} },
  resolve: {
    alias: {
      "@content": localSite,
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});

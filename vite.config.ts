import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// Served from https://<user>.github.io/billit-site/ on GitHub Pages, so the
// production build needs that sub-path as its base. Dev stays at root.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/billit-site/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: { port: 5180, host: true },
}));

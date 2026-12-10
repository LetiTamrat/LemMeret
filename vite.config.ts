/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import pkg from "./package.json" with { type: "json" };

// Basic PWA setup. Icons, full offline caching and install checks come in Phase 5.
export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "LemMeret counter tool",
        short_name: "LemMeret",
        description: "Soil advice at the cooperative fertiliser counter.",
        theme_color: "#5b3a21",
        background_color: "#efe9dc",
        display: "standalone",
        start_url: "/",
        lang: "en",
      },
    }),
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});

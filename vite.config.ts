/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import pkg from "./package.json" with { type: "json" };

// LemMeret installs as an app and works fully offline after the first visit.
// Everything the app needs (code, styles, fonts, icons) is stored on the phone by the service worker.
export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      // Icons and the favicon are already picked up by globPatterns below.
      includeManifestIcons: false,
      manifest: {
        id: "/",
        name: "LemMeret counter tool",
        short_name: "LemMeret",
        description: "Soil advice at the cooperative fertiliser counter.",
        lang: "en",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        theme_color: "#5b3a21",
        background_color: "#efe9dc",
        categories: ["productivity", "utilities"],
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          {
            src: "/icons/maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
          { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
        ],
      },
      workbox: {
        // woff2 is enough: every phone browser that runs this app reads woff2.
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        // Only the Latin and Ethiopic font files are needed. Other scripts and italics stay online only.
        globIgnores: ["**/*cyrillic*", "**/*vietnamese*", "**/*greek*", "**/*-italic*"],
        navigateFallback: "/index.html",
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});

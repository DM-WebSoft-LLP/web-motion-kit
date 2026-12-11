import { defineConfig } from "vite";

// base must match the GitHub Pages sub-path (https://<org>.github.io/web-motion-kit/).
// Override with BASE_PATH=/ for local/root deploys.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/web-motion-kit/",
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
  },
});

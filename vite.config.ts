import { defineConfig } from "vite";

export default defineConfig({
  // Relative base so the static build works from any folder or sub-path.
  base: "./",
  server: { host: "0.0.0.0" },
  build: { outDir: "dist", emptyOutDir: true },
});

import { defineConfig } from "vite";

export default defineConfig({
  publicDir: "public",
  base: "/",
  build: {
    outDir: "dist",
    cssCodeSplit: true,
    emptyOutDir: true,
    assetsDir: "assets",
    rollupOptions: {
      input: {
        main: "index.html",
      },
    },
  },

  server: {
    port: 3000,
    open: true,
  },
});

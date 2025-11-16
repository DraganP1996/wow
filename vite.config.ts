import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    proxy: {
      "/api-wows": {
        target: "https://vortex.worldofwarships.eu",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api-wows/, ""),
      },
    },
  },
});

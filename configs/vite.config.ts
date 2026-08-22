import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  base: "/vinayaka_motors/",
  resolve: {
    alias: {
      "@": resolve(__dirname, "./../src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "./../index.html"),
      },
    },
  },
});

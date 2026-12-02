import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // shorthand for absolute imports from src folder
    },
  },
  build: {
    target: "esnext", // modern browsers
    outDir: "build", // Netlify publishes this folder (see netlify.toml)
  },
  server: {
    port: 3000,
    open: true, // opens the browser when the dev server starts
  },
});

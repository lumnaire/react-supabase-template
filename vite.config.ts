// vite.config.ts — settings for Vite (our dev server + bundler)
import { defineConfig } from "vite"; // helper that gives type hints for the config
import react from "@vitejs/plugin-react"; // lets Vite understand JSX/TSX + fast refresh
import tailwindcss from "@tailwindcss/vite"; // Tailwind v4 plugin (no tailwind.config needed)
import path from "node:path"; // used to build the "@" alias path

export default defineConfig({
  plugins: [react(), tailwindcss()], // turn on React and Tailwind
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") }, // "@/..." means "src/..."
  },
});

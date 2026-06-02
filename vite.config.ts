import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: true
  },
  // Pre-bundle lucide-react so its icons are served from a single optimized
  // dep chunk in dev, not one ESM module per icon. Without this Vite serves
  // files like `node_modules/lucide-react/.../icons/fingerprint.js`, whose
  // names trip ad-block / anti-fingerprinting filter lists
  // (net::ERR_BLOCKED_BY_CLIENT) and break those icons in the live preview.
  // Bundling also sidesteps the known lucide-react + Vite dev slowdown from
  // importing the barrel export.
  optimizeDeps: {
    include: ["lucide-react"]
  }
});

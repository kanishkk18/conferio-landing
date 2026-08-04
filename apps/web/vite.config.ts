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
    proxy: {
      '/frames': {
        target: 'https://unvrs-labs-2.piyushsingh123443.workers.dev',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/frames/, '/new-frames-webp'),
      },
    },
  },
})

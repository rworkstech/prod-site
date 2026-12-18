import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // During development, forward /api requests to the FastAPI backend.
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})

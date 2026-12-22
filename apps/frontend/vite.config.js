import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const backend = 'http://localhost:8000'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
   server: {
    proxy: {
      '/auth': backend,
      '/profiles': backend,
      '/health': backend,
    },
  },
})

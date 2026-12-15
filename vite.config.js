import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  server: {
    proxy: {
      '/echo': {
        target: 'https://postman-echo.com',
        changeOrigin: true,
        secure: true,
        rewrite: (p) => p.replace(/^\/echo/, '')
      },
    },
  },
})

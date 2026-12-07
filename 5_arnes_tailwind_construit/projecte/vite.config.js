import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        avisLegal: fileURLToPath(new URL('./legal/avis-legal.html', import.meta.url)),
        privacitat: fileURLToPath(new URL('./legal/privacitat.html', import.meta.url)),
      },
    },
  },
})

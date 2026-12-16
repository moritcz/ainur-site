import { fileURLToPath } from 'node:url'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

import { basePath } from './site.config.ts'

export default defineConfig({
  base: basePath,
  plugins: [reactRouter(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Framework route modules replace Vite's default HTML entry for dependency discovery.
  optimizeDeps: { entries: ['src/root.tsx', 'src/routes/**/*.tsx'] },
  server: { port: 4321 },
})

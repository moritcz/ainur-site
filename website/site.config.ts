import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

// The published address in .env.production sets the base path in every mode. GitHub Pages serves
// the site from /<repository>/, and local runs use the same path, so a missing base shows up early.
const { VITE_WEBSITE_URL } = loadEnv('production', fileURLToPath(new URL('.', import.meta.url)), 'VITE_')

export const basePath = VITE_WEBSITE_URL ? new URL(VITE_WEBSITE_URL).pathname : '/'

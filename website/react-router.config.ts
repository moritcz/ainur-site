import { cp, rename, rm } from 'node:fs/promises'
import path from 'node:path'
import type { Config } from '@react-router/dev/config'

import { basePath } from './site.config.ts'

export default {
  appDirectory: 'src',
  basename: basePath,
  ssr: false,
  // The catch-all route renders the 404 page; /404 is one of its paths.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), '/404'],
  // GitHub Pages serves build/client as the base path and returns 404.html for unknown paths.
  // With a basename, React Router writes pages to build/client/<basename>/, so move them up.
  async buildEnd({ reactRouterConfig }) {
    const client = path.join(reactRouterConfig.buildDirectory, 'client')
    const pages = path.join(client, basePath)
    if (basePath !== '/') {
      await cp(pages, client, { recursive: true })
      await rm(pages, { recursive: true })
    }
    await rename(path.join(client, '404', 'index.html'), path.join(client, '404.html'))
    await rm(path.join(client, '404'), { recursive: true })
  },
} satisfies Config

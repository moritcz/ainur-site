// The five pages follow the five stages of the exam project, in the regulation's order.
// Links carry a trailing slash: each page is a prerendered `<path>/index.html`, so static hosts
// serve it directly instead of redirecting or falling back to the home page.
export const pages = [
  { path: '/', href: '/', label: 'Өзін-өзі талдау' },
  { path: '/goals', href: '/goals/', label: 'Мақсаттар' },
  { path: '/portfolio', href: '/portfolio/', label: 'Портфолио' },
  { path: '/roadmap', href: '/roadmap/', label: 'Жол картасы' },
  { path: '/future', href: '/future/', label: '5 жылдан кейін' },
] as const

export type PagePath = (typeof pages)[number]['path']

const websiteUrl = import.meta.env.VITE_WEBSITE_URL

/** Absolute URL on the published site, or undefined in local builds without VITE_WEBSITE_URL. */
export function publicUrl(path: string) {
  return websiteUrl ? new URL(path === '/' ? '' : `${path.slice(1)}/`, websiteUrl).toString() : undefined
}

/** URL of a file in `public/`, such as `og.jpg`, under the site's base path. */
export function assetUrl(file: string) {
  return `${import.meta.env.BASE_URL}${file}`
}

export function absoluteAsset(file: string) {
  return websiteUrl ? new URL(file, websiteUrl).toString() : assetUrl(file)
}

# Deployment

The website is a set of static files. GitHub Pages hosts them from the `gh-pages` branch of the repository. No server, database, or cloud CI is necessary.

Deploy only on request, from committed and pushed code. Build with the Bun version in [package.json](../package.json) and the committed lockfile.

## Address and base path

GitHub Pages serves a project site at `https://<owner>.github.io/<repository>/`. [website/.env.production](../website/.env.production) holds this address in `VITE_WEBSITE_URL`, with a trailing slash. [website/site.config.ts](../website/site.config.ts) takes the base path from it, so every page, asset, and link starts with `/<repository>/`. Canonical links and link previews (`og:url`, `og:image`) use the full address.

If the repository or owner name changes, change `VITE_WEBSITE_URL` and publish again. The value is public. Never put secrets in `VITE_*` variables.

## Publish

From the repository root:

```bash
bun run deploy
```

The command runs `bun run check` and then [gh-pages](https://github.com/tschaub/gh-pages). gh-pages commits the contents of `website/build/client` and a `.nojekyll` file to the `gh-pages` branch of the `origin` remote and pushes it. It does not change `main`.

The first time, enable the site in the repository on GitHub: Settings, Pages, Build and deployment, Source: Deploy from a branch, Branch: `gh-pages`, folder `/ (root)`. GitHub Pages on a free account needs a public repository. GitHub needs about a minute to publish each push.

## Host behavior

- React Router prerenders each page to `<page>/index.html`. With a base path, it writes them to `build/client/<repository>/`; `buildEnd` in [react-router.config.ts](../website/react-router.config.ts) moves them to `build/client/`, which GitHub serves as the base path.
- GitHub Pages redirects `/<repository>/goals` to `/<repository>/goals/`. Internal links use the trailing slash to avoid the redirect.
- The catch-all route `routes/not-found.tsx` is prerendered as `404.html`. GitHub Pages returns it with HTTP 404 for unknown paths, and the browser renders the same page.
- GitHub Pages sets its own cache headers (about 10 minutes). After a publish, a reload can show the old version for a short time.

## After a deploy

Open each of the five pages, the WhatsApp link, and an unknown path. To check the link preview, send the address in a messenger. Messengers cache previews, so a changed `og.jpg` can appear later.

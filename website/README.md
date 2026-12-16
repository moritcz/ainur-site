# Website

React Router Framework Mode renders all pages at build time. Scripts and dependencies are in [package.json](package.json).

Run `bun run dev` from the root. The development server uses port 4321 and the base path of the published address, for example `http://localhost:4321/ainur-site/`.

## Pages and content

Register routes in [src/routes.ts](src/routes.ts) and the navigation order in [src/lib/site.ts](src/lib/site.ts). Route modules are in `src/routes`. Page sections are in `src/components/site`. Page text is in `src/content`. The root document is [src/root.tsx](src/root.tsx); it sets `lang="kk"`. Route modules render React 19 `title`, `meta`, and `link` elements, so metadata is in the initial HTML.

[react-router.config.ts](react-router.config.ts) sets `ssr: false` and prerenders every page and the 404 page. Builds produce static files in `build/client`. No production server is necessary. Refer to files in `public/` through `assetUrl` in [src/lib/site.ts](src/lib/site.ts), never with an absolute path, so that they keep the base path.

The illustrations in `src/components/site/Illustrations.tsx` are inline SVG. They show no people. `public/images/mascots` holds the mascots from the owner's grammar presentation. The GIF files are animated; the PNG files are their first frames for visitors who prefer reduced motion. `public/og.jpg` is the link preview image (1200 × 630). Keep it under 300 KB, so that messengers show it. Make it again when the name or the main text changes.

## Configuration and UI

[.env.example](.env.example) documents `VITE_WEBSITE_URL`. [.env.production](.env.production) holds the published value. [site.config.ts](site.config.ts) takes the base path from it.

[UI](../docs/UI.md) explains the design tokens and fonts. Noto Sans KR shows Korean text; it loads only the character ranges that a page uses.

Use `bun run --cwd website ui:add -- <component>` to generate primitives with the pinned shadcn CLI. Keep product compositions outside `src/components/ui`.

References: [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering).

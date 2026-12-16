# Testing

The website has no backend, no forms, and no user accounts. It has no automated tests, because no flow needs them under the policy in [AGENTS.md](../AGENTS.md#tests-and-checks).

## Checks

Run from the repository root:

```bash
bun run check
```

The command runs the type check, lint, and the production build. The build prerenders every page. A content or route error stops the build.

## Manual check

Run `bun run build` and `bun run preview`. The preview server uses the base path of the published address. Open each page with a trailing slash, for example `/ainur-site/goals/`. Without the slash, the preview server returns the home page, while GitHub Pages redirects to the slash. The preview server also returns the home page for unknown paths; GitHub Pages returns `404.html`. Check the layout at 375 px and 1280 px, keyboard access, the quiz on the portfolio page, and the WhatsApp link. The user performs the final visual check.

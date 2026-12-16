# Ainur — personal development portfolio

A static website in Kazakh for the exam project of the course «Жеке даму негіздері». It has five pages: self-analysis (SWOT), SMART goals, digital portfolio, roadmap, and the five-year outlook. The site is built from the [Vibe template](https://github.com/di-sukharev/vibe) and keeps only its `website` application.

## Quick start

Use the Bun version in [package.json](package.json). Run commands from the repository root.

```bash
bun install --frozen-lockfile
bun run dev
```

The development server opens on port 4321, under the base path of the published address (`/ainur-site/`). `bun run check` runs the type check, lint, and the production build. `bun run preview` serves the last build.

## Content

All page text is in `website/src/content`. Pages and sections read it from there, so text changes do not need component changes. Keep the text in Kazakh and keep amounts with no-break spaces (`15 000 ₸`) so that they do not wrap.

To show a personal photo in the first screen, put the file in `website/public/images/` and set `profile.photo` in `website/src/content/profile.ts`. The comment above that field shows the format. Do not publish photos of other people.

Publish only the personal data that the owner approved. The regulation forbids the IIN, the home address, and identity document numbers.

## Deployment

The site is published on GitHub Pages. [Deployment](docs/DEPLOYMENT.md) gives the procedure. [AGENTS.md](AGENTS.md) defines the working rules. [UI](docs/UI.md) explains the design tokens and fonts.

## License

Apache License 2.0. Keep [LICENSE](LICENSE) and [NOTICE](NOTICE). Preserve the attribution to Dima Sukharev, his GitHub account, and the source repository.

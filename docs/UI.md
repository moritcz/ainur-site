# UI

[AGENTS.md](../AGENTS.md#ui) defines component boundaries. Use the existing components and design tokens before adding a new pattern.

## Theme tokens

The design follows the example sites of the course: warm rice-paper background, ink text, Korean celadon green, and cherry blossom pink for small marks. Edit the tokens in `website/src/styles/global.css`. `:root` holds the light page tokens. `.dark` holds the deep celadon tokens of the header and page heroes; a region inside `.dark` uses them. Keep normal text at WCAG AA contrast (4.5:1) in both sets.

Headings use Playfair (`font-serif`), body text uses Inter, and Korean text uses Noto Sans KR. Do not switch headings to Playfair Display: it has no ә, ғ, қ, ң, ө, ү, or һ.

## Components and layout

Product components own their visual styles. Their props describe data, state, and actions. Parents control placement through layout wrappers. Do not forward `className`, `style`, or unrestricted DOM props into product components.

Use theme tokens for colors, fonts, and radius. Use the Tailwind spacing scale.

Use `bun run --cwd website ui:add -- <component>` to add or update generated primitives. The script runs a pinned shadcn CLI version through `bunx`, so component updates are reproducible and the CLI dependency tree stays out of the project. `website/src/styles/global.css` contains the ejected `shadcn/tailwind.css`. Update that section only together with the pinned CLI version. Keep product compositions outside `src/components/ui`.

The website uses the `base-vega` registry and Base UI. Use the `render` prop for component composition. Do not add Radix UI or Vaul wrappers. Import `cn` from the `cn` package. Keep application-specific variants and sizing in product compositions, so registry updates do not remove them. Use `lucide-react` icons.

Review registry updates before overwriting primitives. Preserve the calendar day-button focus ref; DayPicker needs it for keyboard navigation.

Product compositions are in `website/src/components/site`. The site uses the dark theme only.

## States and accessibility

Keep layouts usable at 375 px and 1280 px. Actions need keyboard access and visible focus. Respect reduced motion. Do not invent sample metrics when data is unavailable. The user performs the final visual check.

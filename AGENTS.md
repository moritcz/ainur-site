# AGENTS.md

## Working agreement

The user is not a programmer. The user owns the product. You own all the engineering decisions.

Use the user's language for conversation, product documents, and tasks. Write technical documents and agent instructions in English. Follow ASD-STE100: short sentences, active voice, and consistent terms. Use complete sentences and enough words to make each instruction clear.

Before you add complexity for an unlikely race condition or security case, explain the failure, its probability, and its cost to the user in plain words. Wait for approval.

## Project

| Path                     | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `website`                | Public React Router pages rendered at build time (SSG), in Kazakh       |
| `packages/eslint-config` | Shared ESLint rules for the code style                                  |

Read the [website README](website/README.md) for local setup and structure.

## Architecture

The product is one static website. It has no backend, database, or user accounts. Keep it static. Ask the user before you add a server, a form that sends data, analytics, or a third-party script.

Keep page text in `website/src/content`. Keep page sections in `website/src/components/site`. Routes compose sections with content.

React Router renders the SPA root during the build, even with `ssr: false`. Keep its imports safe without browser APIs. Check their Node startup cost.

## Code style

- Validate unknown input once, at the boundary that receives it. Pass typed values inward. Do not check again what a schema or type already guarantees.
- Keep code in one function. Extract a helper only if the code is reused or the helper names a real concept.
- Write the main function as the success path. Put validation and supporting details in helpers below it.
- Inline a value that is used only once.
- Use `const`. Use a ternary or an early return instead of reassignment or `else`.
- Use `map`, `filter`, and `flatMap` for transformations. Use `for…of` for sequential `await` or an early exit.
- Rely on type inference. Add explicit types to exports or where inference is unclear. Never use `any`.
- Do not rename imports. Do not use `import * as` for project modules.
- Load heavy modules with dynamic `import()` only in the code paths that need them.
- Catch an error only where the code handles it: retry, clean up, return an API error, or contain an optional renderer. Let other errors propagate.
- Prefer Bun APIs in new `scripts` code. Browser code and frontend builds do not run on Bun.
- Write comments only for constraints and behavior that the code does not make clear.

## Tests and checks

Use TDD for behavior changes and bug fixes when a real test can catch the bug. Copy and styling changes need no TDD.

**Write only tests that catch real user or business bugs:**
- **Yes:** Critical Playwright E2E journeys only when a real flow needs them, such as a future form that sends data.
- **No:** Unit tests, React component/jsdom tests, CSS/markup/wording assertions, or snapshots (e.g. rendering a section or checking `className` or button text).
- **No:** Tests for shell, build, theme, or docs scripts (e.g. testing `theme.mjs` or Markdown links).

**Never invent custom checker scripts or gates:**
- **Use standard tools only:** `tsc` (`typecheck`), `eslint` (`lint`), real tests, and real builds.
- **Never create:** custom AST/regex style, typography, or architecture linters, Markdown/doc link checkers, fake smoke scripts, screenshot generators (`screens:*`), Storybook catalogs, or coverage gates.

See [Testing](docs/TESTING.md).

## UI

Use the existing design system and generated shadcn primitives. Keep styles inside product components, such as the SWOT grid and the contact panel. Use theme tokens. Control component placement through wrappers in the parent. Do not pass `className` or `style` to these components. This restriction does not apply to generated shadcn primitives.

Use `lucide-react` icons only. Never recreate standard UI icons with custom SVG, CSS, or emoji.

Contain failures in optional renderers. Keep page content and navigation usable when initialization or rendering fails.

Show real data. Follow [UI](docs/UI.md) for UI states, accessibility, component generation, and theme changes. The user performs the final visual check. Interactive browser use requires an explicit request.

## Verification and documentation

At the end of a task, before a commit, run relevant type checks, lint, tests, and builds locally through package scripts. Do not run them after each edit. During TDD, run only the current test. Run `bun run check` before a deploy. Never add cloud CI. Report changes, checks, failures, and required user actions. Never claim checks you did not run.

Document only decisions, constraints, and procedures that are not clear from code or configuration. For other documentation, update an existing document if it covers the topic. Add a new document only for a new topic. Never repeat instructions or add code inventories, such as lists of files or functions.

## Git and safety

Before changing Git state, inspect status and remotes. Create, delete, rename, or switch branches only on explicit request. Create, move, or remove worktrees only on explicit request. Commit, push, rebase, or reset only on explicit request. Never stash or discard another person's work. Never add AI attribution to commits.

Ask before destructive actions, spending, or changing who can read or modify existing data. Do not ask again for an action the user has already explicitly authorized. Never print or commit secrets or personal data. Never weaken authentication, permissions, validation, encryption, rate limits, or auditing.

Keep temporary files in the system temp/ directory. Delete them after use. Start your processes on unused ports. Stop only processes you started.

## Deployment

Deploy only on request. Follow [Deployment](docs/DEPLOYMENT.md). With Git integration, stop if there are uncommitted changes or the selected commit has not been fully pushed. Stop if the revision to deploy is unclear. Build from that revision.

## Maintenance

Add required npm packages without asking — prefer the most popular, actively maintained open-source solutions that meet requirements.

Clean declarative code. Remove code your changes make unused.

No slop and make no mistakes 🤙🗿

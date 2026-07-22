# AGENTS.md

## Overview

Shop 502 Cart TUI: proof-of-concept text UI (Node.js, ESM) that lets an anonymous shopper
manage a shopping cart from the terminal. Core logic lives in `src/cart.js` (pure `Cart`
class), input parsing in `src/cli.js`, and the interactive loop in `src/tui.js` (built on
`node:readline`, streams injected as params for testability). Entry point: `bin/shop502.js`.

## Commands

- `npm install` — install dependencies.
- `npm start` — run the TUI interactively (`node bin/shop502.js`).
- `npm test` — run the full test suite with coverage (must stay ≥80%; enforced via
  `vitest.config.js` thresholds).
- `npm run test:watch` — watch mode while developing.
- `npx pkg bin/shop502.js --target node22-<platform>-x64 --output dist/shop502` — build a
  standalone binary (same command CI runs on merge to `main`).

## Code style

- Plain JavaScript (ESM, `type: module`), no TypeScript, no build step for running the app.
- Prefer pure functions; the only class is `Cart`. Avoid classes/abstractions elsewhere.
- Model failure as return values (`{ ok: false, reason }`), not thrown exceptions, for
  expected cases like removing a product not in the cart.
- Keep `tui.js` free of business logic — it only orchestrates `cart.js` + `cli.js` and
  formats messages.

## Testing

- Framework: Vitest. Every new behavior needs a unit test in `test/` mirroring `src/`.
- `test/cart.test.js` and `test/cli.test.js` are unit tests; `test/tui.test.js` is an
  integration test that replays full conversations through `PassThrough` streams — extend it
  when the conversation flow changes instead of asserting on internals.
- Run `npm test` before opening a PR; CI re-runs it and fails the build under 80% coverage.

## Security standards

- Never use `eval` or `Function()` on user input.
- Treat every line from stdin as untrusted: validate/parse via `parseCommand` before touching
  `Cart` state; reject malformed input instead of coercing it.
- Run `npm audit` before adding dependencies; keep the dependency count minimal (POC scope).

## Workflow

- GitHub Flow: create a branch from `main` → commit → PR → review by a teammate who is not the
  author → merge after CI passes. Configure branch protection on `main` in GitHub before merging
  so direct pushes are blocked. CI runs tests on every PR and on push to `main`; CD builds and
  uploads the binary to GitHub Artifacts on merge to `main`.

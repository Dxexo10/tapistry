# Tapistry

![validate](https://github.com/Dxexo10/tapistry/actions/workflows/validate.yml/badge.svg)

*by Dxexo10 · v2.1.0*

Skill for AI agents that guides the design and build of **serious, minimalist,
tactilely satisfying** mobile interfaces: immediate press feedback, deliberate
haptics, gestures, restrained motion, non-generic art direction, navigation,
accessibility, performance and testing.

> Documentación completa en español: [README.md](README.md).

## Visual demo

Self-contained web prototype (no dependencies) applying Tapistry's tokens, touch
contract and patterns. Run it and open `http://127.0.0.1:4173/`:

```bash
node example/server.mjs
```

> Note: this is a visual prototype (HTML/CSS/JS), not a React Native app. The RN
> templates live in `skills/tapistry/assets/` and are not compiled in this repo.
> Screenshots reflect the current demo version (v2.0.0).

<p align="center">
  <img src="docs/screenshots/home-tinta.png" alt="Today screen, tinta-minimal preset" width="210" />
  <img src="docs/screenshots/onboarding.png" alt="Onboarding Carousel" width="210" />
  <img src="docs/screenshots/swipe-cards.png" alt="Swipe Cards" width="210" />
</p>
<p align="center">
  <img src="docs/screenshots/bottom-sheet.png" alt="Bottom sheet" width="210" />
  <img src="docs/screenshots/ajustes.png" alt="Settings" width="210" />
  <img src="docs/screenshots/sistema-tinta.png" alt="System tab with InlineAlert, FeatureCard and Accordion" width="210" />
</p>
<p align="center">
  <img src="docs/screenshots/subpagina-tinta.png" alt="Subpage with back, scrim and concentric radius" width="210" />
  <img src="docs/screenshots/home-papel.png" alt="papel-calido preset" width="210" />
  <img src="docs/screenshots/home-nocturno.png" alt="nocturno-suave preset" width="210" />
</p>

The **System** tab shows `InlineAlert`, `FeatureCard`, `Accordion`, a sticky header,
a bottom fade and a subpage with scrim and back. Direct views: `?view=home`,
`review`, `system`, `detail`, `settings`, `onboarding` or `sheet`; combine with a
preset: `home-papel`, `system-tinta`, `detail-tinta`.

## What's included

| Path | Content |
| --- | --- |
| `skills/tapistry/SKILL.md` | Work protocol, screen blueprint and Definition of Done |
| `skills/tapistry/references/` | Art direction, visual fundamentals, UX laws, design system and handoff, tokens, theme & system UI, touch, motion, components, screen & interaction patterns, charts, forms, keyboard, lists & collections, overlays, navigation, routing & deep links, auth & session, app lifecycle, accessibility, performance, data, analytics & observability, i18n/RTL, platform, notifications & permissions, permissions & capabilities, media & files, maps & location, widgets & extensions, security, QA & compatibility, build & release, testing, copy, sources, glossary, audit rubric, measured contrast and a minimal example |
| `skills/tapistry/presets/` | Optional visual presets (`tinta-minimal`, `papel-calido`, `nocturno-suave`) |
| `skills/tapistry/assets/` | Copyable TypeScript templates: `tokens.ts`, `haptics.ts`, `tactile-pressable.tsx`, `theme-provider.tsx`, `ejemplo-pantalla.tsx` |
| `skills/tapistry/scripts/` | Validation scripts: skill, links, snippet syntax and WCAG contrast |
| `example/` | Runnable visual demo + Playwright CLI smoke test |
| `docs/screenshots/` | Demo screenshots in all three presets |
| `ui-cheatsheet.md` / `performance-cheatsheet.md` | Quick reference cheatsheets |

> Note: the skill body is written in English, but file names, folders, and preset
> names stay in Spanish (e.g. `tacto.md`, `papel-calido`) as stable paths across releases.

## When to use it

- Build, refine or audit a complete mobile screen or flow with data, states,
  gestures, haptics and tests.
- Not for trivial single-component changes.

## Install

**Claude Code (plugin):**

```bash
/plugin marketplace add Dxexo10/tapistry
/plugin install tapistry@tapistry
```

**Cursor:** copy `skills/tapistry/` into `~/.cursor/skills/` (global) or
`.cursor/skills/` (project).

**Codex:** copy `skills/tapistry/` into `~/.codex/skills/` (global) or
`.codex/skills/` (project).

**Manual:** copy `skills/tapistry/` into your agent's skills folder (e.g.
`~/.claude/skills/`).

## Stack

Optimized for **React Native + Expo + TypeScript** (Reanimated, Gesture Handler,
FlashList, expo-haptics, RNTL, Maestro/Detox). The touch, token, accessibility and
pattern principles apply to any mobile platform; see "Scope and stack" in `SKILL.md`.

## Quick start

1. Read `skills/tapistry/SKILL.md` and the project's `PRODUCT.md`/tokens.
2. Copy `skills/tapistry/assets/` (or use your own tokens in `tokens.ts`).
3. Pick a preset in `skills/tapistry/presets/` only if the project has no identity
   of its own.
4. Build the screen following `references/patrones-de-pantalla.md` and the touch
   contract in `references/tacto.md`.
5. Verify with `scripts/` and the checklist in `SKILL.md`.

## Visual presets

`tinta-minimal` (default recommendation), `papel-calido` and `nocturno-suave`.
None is mandatory: the brief and project tokens win. Contrast for each preset is
measured in `skills/tapistry/references/contraste-medido.md`.

## Modes

- **Full** (default): real products.
- **Light**: single screen, no persistence or backend.

## Validate locally

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-snippets.mjs
node skills/tapistry/scripts/check-contrast.mjs --write   # regenerates measured contrast report
node --check example/app.js && node --check example/server.mjs
```

Template typecheck and demo smoke test (require Node 20+ and `npm`):

```bash
npm install
npm run typecheck            # tsc --noEmit over skills/tapistry/assets/
npx playwright install chromium
npm run smoke                # headless demo + smoke test assertions
```

Manual smoke test with `playwright-cli` (optional):

```bash
node example/server.mjs
# in another terminal:
playwright-cli open --browser=msedge http://127.0.0.1:4173/
playwright-cli run-code --filename=example/smoke-test.js
```

The skill, link and contrast validation scripts have no dependencies: Node 20+
only. `check-snippets.mjs` uses `@babel/parser` (a devDependency available after
`npm install`). CI runs them on every push and pull request, along with the
typecheck and the smoke test.

## License

MIT

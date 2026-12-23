# Tapistry

*by Dxexo10*

Skill for AI agents that guides the design and build of **serious, minimalist,
tactilely satisfying** mobile interfaces: immediate press feedback, deliberate
haptics, gestures, restrained motion, navigation, accessibility, performance and
testing.

> Documentación completa en español: [README.md](README.md).

## What's included

| Path | Content |
| --- | --- |
| `skills/tapistry/SKILL.md` | Work protocol, screen blueprint and Definition of Done |
| `skills/tapistry/references/` | Art direction, visual fundamentals, tokens, touch, motion, components, screen & interaction patterns, navigation, accessibility, performance, data, i18n/RTL, platform, notifications, security, testing, copy, sources, glossary and a minimal example |
| `skills/tapistry/presets/` | Optional visual presets (`tinta-minimal`, `papel-calido`, `nocturno-suave`) |
| `skills/tapistry/assets/` | Copyable TypeScript templates: `tokens.ts`, `haptics.ts`, `tactile-pressable.tsx`, `ejemplo-pantalla.tsx` |
| `skills/tapistry/scripts/` | Validation scripts: skill, links and WCAG contrast |
| `ui-cheatsheet.md` / `performance-cheatsheet.md` | Quick reference cheatsheets |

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

**Manual:** copy `skills/tapistry/` into your agent's skills folder (for example
`~/.claude/skills/` or `~/.commandcode/skills/`).

**Command Code:**

```bash
cmd skills add Dxexo10/tapistry --global
```

## Stack

Optimized for **React Native + Expo + TypeScript** (Reanimated, Gesture Handler,
FlashList, expo-haptics, RNTL, Maestro/Detox). The touch, token, accessibility and
pattern principles apply to any mobile platform; see "Alcance y stack" in `SKILL.md`.

## Validate locally

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-contrast.mjs --write   # regenerates measured contrast report
```

## License

MIT

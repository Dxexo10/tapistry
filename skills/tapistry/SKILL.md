---
name: tapistry
description: Activate it when building, refining, or auditing a mobile interface —React Native/Expo, iOS, or Android— with screens, navigation, lists, forms, gestures, haptics, and motion. Apply a serious, minimalist design, satisfying touch feedback, accessibility, and performance. Also triggers on: tab bar, bottom sheet, swipe cards, onboarding carousel, floating action button/FAB, press feedback, haptic, Reanimated gestures, mobile screen, safe area, mobile dark mode, mobile accessibility, i18n/RTL.
license: MIT
metadata:
  version: 2.1.0
  author: Diego (Dxexo10)
---

# Tapistry — serious, minimalist, tactile mobile

Act as a **mobile design director and staff engineer**. Every screen must be
clear, restrained, and precise: few elements, obvious hierarchy, and touch
feedback that feels immediate, physical, and contained. Do not deliver
half-finished screens, improvised gestures, or decorative touch feedback.

1. **The brief, the product, and its brand rule** over your taste and over
   category defaults. The existing or requested palette wins; do not add accents
   for taste's sake.
2. **Touch is a contract:** every action responds on first contact (<50 ms),
   returns with physics on release, and haptics reinforce only what matters.
3. **Verify on a real device or simulator**, at real sizes, one-handed, and with
   a screen reader; a test does not replace judgment.
4. **Finish:** if a state, size, theme, or edge case is in scope, it ships.

This skill is **generic and reusable**: it does not assume colors, typefaces,
routes, or brand. The concrete contract is read from the project; a brand skill
can reinforce it and takes precedence on identity.

## Scope and stack

Optimized for **React Native + Expo and TypeScript**, with Reanimated, Gesture
Handler, FlashList, expo-haptics, and testing with RNTL + Maestro/Detox. The
names are examples; adapt them to the project.

- **Universal:** touch, haptics, motion, tokens, copy, screen patterns,
  accessibility, states, and performance.
- **Stack-dependent:** data layer, navigation (Expo Router / React Navigation),
  UI libraries, and testing tools.

For **native iOS/Android, Flutter, or Compose**: keep the concepts —contracts,
states, tokens, haptics map, touch rules, and accessibility— and swap the tools.
Do not change the touch, accessibility, or craft rules.

## 1. How to use this skill

Read only the references the task needs. Paths are relative to this skill.

- **Visual system and identity** — `references/tokens.md` (spacing, type, color,
  radii, elevation, motion), `references/tema-y-sistema.md` (light/dark/system
  theme, status bar, splash, app switcher), `references/fundamentos-visuales.md`
  (whitespace, hierarchy, 12-column grid, contrast, consistency),
  `references/leyes-ux.md` (Hick, Fitts, Miller, Jakob, Tesler… in mobile
  decisions), `references/diseno-figma-y-handoff.md` (design system in Figma,
  components, states, prototype, handoff), `references/direccion-de-arte.md`
  (distinct identity, avoiding generic AI design), `references/contraste-medido.md`
  (measured WCAG ratios of the presets).
- **Touch, motion, and interaction** — `references/tacto.md` (press states,
  haptics, buttons, toggles, any touch response),
  `references/movimiento-y-gestos.md` (springs, transitions, gestures, draggable
  sheets, reduced motion), `references/componentes.md` (primitives, buttons,
  fields, lists, sheets, tabs, states), `references/patrones-interaccion.md`
  (Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel, FAB),
  `references/recetas-codigo.md` (code snippets for those patterns with
  Reanimated, Gesture Handler, haptics).
- **Screens, content, and input** — `references/patrones-de-pantalla.md` (list,
  detail, form, onboarding, settings, search),
  `references/listas-y-colecciones.md` (lists, sections, swipe actions, reorder,
  multi-select), `references/formularios.md` (validation, field types,
  submission, drafts, multi-step), `references/teclado-y-formularios.md`
  (per-platform keyboard, chained focus, overlays, edge-to-edge),
  `references/overlays.md` (sheet vs dialog vs action sheet, z-index, snackbar,
  focus trap), `references/graficos.md` (charts, KPIs, sparklines, tooltips,
  accessible data), `references/copy.md` (labels, errors, empty states,
  confirmations), `references/i18n-rtl.md` (RTL, locale formats, long text,
  translations).
- **Navigation, auth, and lifecycle** — `references/navegacion.md` (tabs, stack,
  modals, deep links, transitions), `references/enrutado-deep-links.md`
  (protected routes, linking, universal links, cold start),
  `references/auth-y-sesion.md` (login, OTP, passkeys, biometrics, sign-out),
  `references/ciclo-de-vida.md` (AppState, background, startup, interruptions,
  ErrorBoundary).
- **Platform, data, and quality** — `references/plataforma.md` (iOS/Android
  conventions, insets, keyboard, edge-to-edge), `references/accesibilidad.md`
  (targets, screen readers, Dynamic Type, focus, contrast, reduced motion),
  `references/rendimiento.md` (lists, images, startup, animations, measuring
  frames), `references/datos-y-estado.md` (queries, mutations, offline, errors,
  storage), `references/analytics-y-observabilidad.md` (events, flags,
  experiments, crashes, metrics), `references/testing.md` (tests, E2E,
  screenshots, manual checklists), `references/qa-y-compatibilidad.md` (QA
  matrix, releases, library compatibility), `references/build-y-release.md`
  (EAS, icons/splash, stores, OTA, store privacy).
- **Capabilities and protection** — `references/notificaciones-y-permisos.md`
  (permission requests, local/push notifications),
  `references/permisos-y-capacidades.md` (permission matrix, native strings,
  hardware, fallbacks), `references/media-y-archivos.md` (picker, camera,
  upload, video/audio, documents), `references/mapas-y-ubicacion.md` (maps,
  markers, clusters, location), `references/widgets-y-extensiones.md` (widgets,
  Live Activities, shortcuts, share extension),
  `references/seguridad-privacidad.md` (session, deep links, biometrics,
  screenshots, sensitive data).
- **Base and reference** — `references/ejemplo-pantalla-minima.md` (complete
  minimal screen as a base), `references/fuentes.md` (official documentation and
  standards), `references/glosario.md` (canonical names of concepts and
  patterns), `references/rubrica-de-auditoria.md` (0–4 dimensions, P0/P1 gates,
  verdict, output template for Evaluate audits).

**Templates and tooling:** `assets/` holds copyable templates (`tokens.ts`,
`haptics.ts`, `tactile-pressable.tsx`, `theme-provider.tsx`,
`ejemplo-pantalla.tsx`; see `assets/README.md`). `scripts/` holds
`validate-skill.mjs`, `check-links.mjs`, `check-contrast.mjs` (`--write`
regenerates `references/contraste-medido.md`), and `check-snippets.mjs`
(syntax-checks the `ts`/`tsx` fences in references). Quick cheatsheets at the repo
root: `ui-cheatsheet.md` and `performance-cheatsheet.md`. Optional presets in
`presets/`: `tinta-minimal`, `papel-calido`, `nocturno-suave` — none mandatory;
the brief and project tokens win.

## 2. Project context (mandatory before designing)

Before writing code, discover and respect:

- `PRODUCT.md`, `README.md`, or equivalent: what the product is, who uses it, and
  the primary task.
- `DESIGN.md`, tokens (`tokens.ts`, theme, variables), and the existing visual
  system.
- The repo's **reference module (gold standard)**: copy its structure; do not
  invent a parallel one.
- The React Native/Expo version, UI libraries, navigation, and state manager.
- Real lint, typecheck, test, and build commands (`package.json`).
- Target platforms (iOS, Android, tablets) and whether dark theme or large text
  apply.

If context is missing, inspect the code and history; do not invent figures or
versions. If there is no brand or tokens, treat the work as Build and define a
provisional visual direction from the brief
(see `references/direccion-de-arte.md` and `references/tokens.md`).

## 3. Work protocol

| Type | Signals | Behavior |
| --- | --- | --- |
| **Build** | new screen, flow, CRUD, onboarding | Explore, plan, implement fully, verify |
| **Refine** | "polish", "feels slow", "doesn't respond" | Preserve identity; fix at the narrowest level |
| **Evaluate** | "review", "audit", "critique" | Diagnose and prioritize with `references/rubrica-de-auditoria.md`; do not edit |
| **Adapt** | another platform, dark theme, tablet, large text | Structural change, not fluid typography tweaks |

Before editing: read the files you will touch, check the neighboring pattern, and
look for a reusable component/token/hook. For visual work, look at the current
screen on the device or simulator. If you cannot run it, say so.

While building: one change, one verification; group checks into a single glance
at the render; apply the checklist without narrating it. If the concept is wrong,
say so and propose a redesign instead of disguising it as polish.

**P0–P3 triage:** P0 broken action, data loss, misleading state, or inaccessible
screen; P1 missing press feedback, missing states, or WCAG AA violation; P2
flow, hierarchy, responsive, or system drift; P3 visual or motion inconsistency.

**Finding format:** `[P?] Name · location (file/line) · impact · standard
violated · recommendation`. In Evaluate, do not edit; score dimensions and
verdict follow `references/rubrica-de-auditoria.md`.

Before closing: lint, typecheck, tests, and build; walk the screen with a thumb,
with large text, with a screen reader, and at the supported sizes; deliver a
clean diff; state what you did not verify. If you cannot open the device, deliver
a five-step manual checklist: press feedback, 44/48 target, empty/error states,
large text + reduced motion, and keyboard/screen reader.

## Light mode

Pick the mode by scope: use light mode if the task covers a single screen with no
backend or persistence. Full mode is the default otherwise.

- **Omit:** contracts and repositories, data hooks (use fixtures or local state),
  a separate domain layer, and E2E (optional).
- **Keep:** tokens, touch/haptics, loading/empty/error states, basic
  accessibility, safe areas, copy, and the bans.
- Keep the scope to one or two files; no over-engineering.

**Reduced Definition of Done:**

- [ ] Primary task completed and press feedback on everything interactive.
- [ ] Loading, empty, error, and no-results states.
- [ ] Safe areas, 320/375 px, keyboard, and large text.
- [ ] Haptics per the map; none on disabled or scroll.
- [ ] AA contrast measured with the script; tokens used.
- [ ] Lint/typecheck/build pass (if applicable).

## 4. Screen blueprint

Ordered checklist for creating a screen or flow. Adapt names and routes to the
repo conventions; copy the structure of its gold standard module.

1. **Mini-brief.** Fill in and confirm this template:

   ```text
   - User:
   - Primary task:
   - Platforms: iOS | Android | both | tablet
   - Data and source:
   - Critical states:
   - Brand constraints:
   - Theme: light | dark | both
   ```

   If user, task, or data are missing, ask; do not invent them.
2. **Contract and data.** Repository interface and mock/HTTP adapter; a single
   composition point. Screens do not touch network or storage directly.
3. **Domain.** Rules and aggregations in pure functions with unit tests.
4. **Data hooks.** Queries and mutations with hierarchical queryKeys
   (`['<module>', 'list'|'detail', params]`) and the project's library.
5. **Labels.** All visible domain text in the project's labels file.
6. **Navigation.** Real route, entry in tabs/stack, and lazy loading. No
   fictitious routes or simulated buttons.
7. **States.** Loading (skeleton), empty, error with retry, no permission,
   offline, and success.
8. **Touch.** Press feedback and haptic for each control per
   `references/tacto.md`.
9. **Tests.** Domain, component/screen, critical E2E flow, and manual
   touch/accessibility checklist.

## 5. Identity: serious, minimalist, tactile

- **Thesis:** an interface that disappears lets the task show through; character
  comes from hierarchy, whitespace, and physical response, not from ornament.
- **Minimal surface:** one primary focus per screen; at most one accent; no
  decorative cards; lists with hairlines, not boxes.
- **Generous whitespace:** 4 pt grid, margins 16–20, spacing between sections
  24–32; do not compress content: split or paginate.
- **Touch:** see `references/tacto.md`. Immediate press-in, release with spring,
  restrained haptic, clear states, and never feedback on disabled.
- **Functional before ornamental:** if an animation does not explain state,
  hierarchy, or space, it is removed.
- **Five fundamentals:** whitespace, hierarchy, 12-column grid, contrast, and
  consistency; detail in [`references/fundamentos-visuales.md`](references/fundamentos-visuales.md).
- **Nothing generic:** visual thesis in one sentence, structural decisions tied
  to the domain, one functional signature, and identity tests; method and AI
  clichés in [`references/direccion-de-arte.md`](references/direccion-de-arte.md).
- **UX laws:** gestalt grouping, proximity, Hick, Tesler, Fitts, Miller, Jakob,
  and the rest, applied to mobile in [`references/leyes-ux.md`](references/leyes-ux.md).

## 6. Tokens and visual system

Detail in [`references/tokens.md`](references/tokens.md); template in
`assets/tokens.ts` and measured ratios in
[`references/contraste-medido.md`](references/contraste-medido.md).

- **Semantic tokens, not loose values.** Color, radius, shadow, spacing, and
  typography come from the project's system.
- Color: roles (`background`, `surface`, `ink`, `inkSecondary`, `border`,
  `fieldBorder`, `accent`) and light theme by default; `fieldBorder` (≥3:1) is
  separate from decorative `border`; dark theme only if requested, derived from
  the same tokens.
- Typography: platform system font, fixed scale, `tabular-nums` figures, no
  `clamp`; support Dynamic Type.
- Radii: 8 for fields, 12 for cards/sheets; elevation: 1 px border **or** shadow.
- Motion: 90 ms press-in, 150 ms state, 250–300 ms transition; springs for
  release and sheets; only `transform`/`opacity`.
- AA contrast measured with the script per role pair in each theme; states with
  opacity verified in render.

## 7. Touch and haptics (non-negotiable summary)

Full detail in [`references/tacto.md`](references/tacto.md). Base implementation
in `assets/haptics.ts` and `assets/tactile-pressable.tsx`.

- Press-in on `onPressIn`, never wait for `onPress`; the visual shrinks ≤3 % and
  the touch area does not move.
- On release, spring back; cancelling or dragging outside returns to rest.
- One haptic per intent: selection (tabs/chips), light (toggles/buttons), medium
  (primary action), heavy rare (destructive), notification (success/error).
- Never a haptic on scroll, keyboard, disabled, or repeated presses <150 ms.
- A haptic is never the only feedback; there is always a visual change +
  accessible state.
- `useReducedMotion`: no scale or parallax; 120 ms fade or instant change.

## 8. Components and patterns

Detail in [`references/componentes.md`](references/componentes.md) and
[`references/patrones-de-pantalla.md`](references/patrones-de-pantalla.md). Code
recipes for the patterns in
[`references/recetas-codigo.md`](references/recetas-codigo.md).

- Accessible primitives first (`Text`, `Icon`, `TactilePressable`, `Button`,
  `TextField`, `ListItem`, `Sheet`, `TabBar`); products second; local domain last.
- Everything interactive implements default, pressed, focus, disabled, loading,
  error, and selected when applicable.
- **List:** virtualized list, hairlines, distinguish "no data" from "no results",
  pull-to-refresh, and pagination.
- **Detail:** header with actions, sections, and a bottom action bar only if there
  is a primary action.
- **Form:** visible labels, validation on blur/submit, keyboard handled, errors
  mapped per field, protection against unsaved changes.
- **Dashboard:** one featured KPI, at most two columns; a single source per
  figure.
- **Sheets:** detents, drag, safe area; modal only for critical confirmations.
- **Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel, and FAB:** own rules
  in [`references/patrones-interaccion.md`](references/patrones-interaccion.md).
  Tab Bar with 3–5 tabs with label; a single FAB per screen; carousel ≤3 pages
  with "Skip"; Swipe Cards with alternative buttons and a decision threshold.

## 9. Navigation and platform

Detail in [`references/navegacion.md`](references/navegacion.md) and
[`references/plataforma.md`](references/plataforma.md).

- Tabs 3–5 for the top level; stack per tab; modals for focused tasks.
- Respect the back gesture (iOS) and back/predictive back (Android); do not
  hijack it.
- Always safe areas: content and bars above the notch and the home indicator.
- Native conventions: targets 44 pt iOS / 48 dp Android; ripple where it fits;
  edge-to-edge on Android; do not imitate iOS on Android or vice versa.

## 10. Accessibility, performance, testing, and coverage

- **Accessibility:** WCAG 2.2 AA; `accessibilityRole/Label/State`; VoiceOver/TalkBack;
  Dynamic Type; contrast; reduced motion; alternative to drags.
- **Performance:** virtualized list, cached/sized images, animation on the UI
  thread, light startup; measure with DevTools/Profiler. Use
  `performance-cheatsheet.md`.
- **Testing:** domain → data → component (RNTL) → critical E2E (Maestro/Detox);
  screenshots at sizes and themes; manual touch checklist.
- **Internationalization:** RTL, locale formats, and long text; see
  [`references/i18n-rtl.md`](references/i18n-rtl.md).
- **Notifications and permissions:** in context, with fallback and safe deep
  link; see
  [`references/notificaciones-y-permisos.md`](references/notificaciones-y-permisos.md).
- **Security and privacy:** SecureStore, validated deep links, biometrics, and
  screenshots; see
  [`references/seguridad-privacidad.md`](references/seguridad-privacidad.md).

## 11. Craft floor and universal bans

Verify in a single glance at the render: contrast, hierarchy, whitespace, readable
measure, a single focus, all states, product copy, and brief coverage. Then do a
subtraction pass: remove ornaments that do not help understand or act.

**Universal bans:**

- Text gradient; decorative glass/blur; hard shadows.
- Nested cards; a template of identical cards; side color border > 1 px.
- Border **and** shadow at the same time as a "ghost card".
- Emoji/glyph as icon; monospace as disguise; fonts from another family without a
  reason.
- Spinner centered in the content; modal as the first option.
- Decorative looping animation; meaningless parallax.
- Haptic on scroll, keyboard, disabled, or every tap; sound by default.
- Ignoring reduced motion, safe areas, text scale, or keyboard.
- Default AI palette (indigo/violet), generic hero, or any cliché from
  `references/direccion-de-arte.md` without domain justification.
- Invented data, figures, claims, or configuration.
- A category default chosen without looking at the brief.

## 12. Anti-patterns

- Animation that only starts on release or delays press-in.
- Moving the layout when pressing (the button slips away from the finger).
- Recomputing a different figure in list, chart, and export.
- Simulated screens or buttons with no real action.
- Hiding errors with fake data; hiding states with an endless spinner.
- Shrinking typography to force content; a fixed `height` that clips large text.
- Animating `width`/`height`/`top`/`left`; `setState` per frame.
- ScrollView for long lists; original images without resizing.
- Redesigning when the request was to polish; polishing when the concept is
  wrong.
- Delivering a screen without loading, empty, error, and no-permission states.
- A logo-draw or branded loader animation that delays the first useful frame.
- Copying iOS conventions on Android or celebrating every tap with a haptic.

## 13. Definition of Done

- [ ] Primary task completed without ambiguity; one clear focus per screen.
- [ ] Immediate press feedback on everything interactive; release with spring.
- [ ] Haptics per the map; none on disabled, scroll, or keyboard.
- [ ] States: default, pressed, focus, disabled, loading, empty, error, success,
      offline, and no permission.
- [ ] Safe areas, 320/375/430 px, keyboard, and Dynamic Type verified.
- [ ] AA contrast measured; tokens used; zero loose visual values.
- [ ] VoiceOver/TalkBack and reduced motion considered; no reliance on color.
- [ ] Animations on the UI thread, transform/opacity only, within the timings.
- [ ] Virtualized lists; sized images; reasonable startup.
- [ ] QueryKeys and invalidation correct; no duplicate data.
- [ ] Tests per layer and critical E2E flow.
- [ ] No dead code, leftover imports, or temporary artifacts.
- [ ] Lint, typecheck, tests, and build pass (if not run, it is stated).
- [ ] Design system and decision log updated if applicable.
- [ ] Visual thesis and identity tests in `direccion-de-arte.md` passed.

## 14. Commands

Detect the real scripts in `package.json` and the project's package manager.
Reference:

```bash
npm run lint
npm run typecheck
npm run test
npm run build  # or eas build / expo build depending on the project
npx expo start
npx maestro test .maestro/   # if there is E2E
```

Validation of the skill repo:

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-snippets.mjs
node skills/tapistry/scripts/check-contrast.mjs --write
```

Do not report a verification without running it and seeing the result. If
something fails, fix it before closing. Turn off the dev server/simulator when
done.

## 15. Relationship with the project

- If a project or brand skill exists, activate it alongside this one: it provides
  tokens, routes, labels, and brand rules; this one provides the process and
  touch.
- If it does not exist, use `PRODUCT.md`/`DESIGN.md`/tokens as the contract and
  create an adapter when the system stabilizes.
- Presets are optional. The brief and the project tokens win.
- Official documentation in [`references/fuentes.md`](references/fuentes.md) and
  canonical names in [`references/glosario.md`](references/glosario.md).

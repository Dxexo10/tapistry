# Design system, prototyping and handoff

This reference covers the stretch between the idea and the code: how to build the visual
system in a design tool, how to prototype states and interactions
before coding and how to hand it off to real components without losing the tokens,
states or accessibility. The visual system in code is in
[`tokens.md`](tokens.md), [`componentes.md`](componentes.md) and
[`fundamentos-visuales.md`](fundamentos-visuales.md).

## File and organization

- Separate the design tool (Figma or equivalent) into two zones: **design
  system** (tokens, styles, components, icons, examples) on one side and **flows**
  (screens and prototypes) on the other.
- Name layers, frames, components and variants with the product's semantic name;
  a layer called `Rectangle 24` helps neither anyone else nor you three months from now.
- Group the system by categories: basics (buttons, fields, accordions, alerts),
  icons (UI/navigation), etc.
- Add a short description to every token, component and variant: what it is for and
  when to use it. The file must be understandable without its author.
- Document non-obvious decisions in the project (`DESIGN.md`/decisions), not
  only in the tool; code and design must tell the same story.
- A repeated component is created once and instanced; do not duplicate whole screens
  or make "components" that are an entire screen.

## Styles and tokens in design

- **Text styles** for the whole scale (`display`, `title`, `headline`, `body`,
  `bodySm`, `label`, `caption`) with weight and line-height consistent with `tokens.md`;
  no loose sizes per screen.
- **Color styles** with semantic names (`background`, `surface`, `ink`,
  `inkSecondary`, `inkTertiary`, `border`, `fieldBorder`, `accent`, `accentInk`,
  `danger`, `success`, `warning`, `focus`) and a usage note; do not use raw hex
  in components.
- Light and dark themes derived from the same roles; not an automatic inversion.
  Keep the light and dark icon/background variants in the system (see
  `tema-y-sistema.md`).
- Spacing, radii, borders and shadows come from the 4 pt scale and the tokens;
  the design must not invent values that later do not exist in code.
- Check contrast in the tool by the same criterion as in code (4.5:1 text,
  3:1 UI); the skill's contrast script measures the roles, not the eye.

## Components: variants, properties and instances

- Build every component with **auto layout** (flex in code): direction,
  padding, gap, `fill container`, `hug contents`, wrap and minimum height; avoid fixed widths
  and heights except for icons or decorative elements.
- Expose **component properties** for whatever changes by use: text, left/right
  icon (swap and visibility), type, state. Do not force yourself to
  "detach" the instance to edit a child.
- Model **states as variants**, not as copies: `default`/`pressed`,
  `collapsed`/`expanded`, `active`/`inactive`, `success`/`warning`/`error`/`info`,
  `light`/`dark`. Keep a stable property order (type, state, size).
- **Nested instances**: a button inside a card or inside a navigation
  bar; expose the child's properties that the parent needs (button
  text, icon, color) and document what is inherited.
- In navigation, model a single bar with an active-section variant
  (`dashboard`/`lista`/`conectar`/`aprender` or the product's own) instead of a different
  bar per screen; in code, a component with `activeTab` and a real
  navigator.
- Use `wrap` for chips/filters and `fill container` for blocks that must grow;
  test with long texts and with widths of 320/375/430 before considering it done.
- Minimum height prevents a component from jumping when the icon is missing or changes;
  if the icon is optional, its absence must not move the layout.

## Prototyping interactions

- Prototype **real states and interactions**, not just links between screens:
  pressed, focus, expand/collapse, selection, error and navigation transition.
- Before prototyping, decide the navigation hierarchy (tabs, stack, sheet,
  full screen) with `navegacion.md`; do not turn every screen into a modal.
- Standard transitions: subpage entrance with direction (push/slide) and scrim
  if the previous screen stays behind; sheet with drag; accordion that pushes the
  content; no decorative looping animations.
- If the tool matches layers by name and animates things you do not want, change
  the name of the layers unrelated to the motion or disable that animation on that
  link; document the reason. Do not change the app's real behavior because of a
  tool limitation.
- Check the prototype in **device mode** (with the safe area overlay if
  available) and, better, on a real phone: targets, scroll, keyboard, safe area
  and back button.
- The prototype is not the app: the status/notch/bottom-indicator chrome only serves
  to present screenshots; in code the operating system provides it. That is why the
  presentation frame never uses fixed values as real design.
- Reduced motion and screen readers: in the prototype, leave at least one path with no
  complex animation and check that states do not depend on color alone.

## Handoff to code

- Before implementing, write the **state matrix** for each component
  (`default`, `pressed`, `focus`, `disabled`, `loading`, `error`, `selected`,
  `expanded`...) and which visual variant corresponds to each; whatever is not in design is
  decided before coding.
- Translate the component into an explicit code API: props (`label`, `icon`,
  `loading`, `selected`, `disabled`, `onPress`, `accessibilityLabel`...) and tokens,
  not magic values copied from the design file.
- Reuse the project's design system component if it already exists; if the
  design proposes a new variant, document it in the system before using it.
- Cover the states that design usually omits: empty, loading, error, permission denied,
  offline, large text and reduced motion (see `patrones-de-pantalla.md`).
- Check the correspondence in code with tests (RNTL) and on device; "it looks the same
  in Figma" is not an interaction verification.
- Do not copy a specific aesthetic from a tutorial or a known app: copy
  principles, hierarchy and conventions; identity comes from the brief and from
  `direccion-de-arte.md`.

## What to avoid

- Loose styles and repeated hex colors in components; components with no state
  variants.
- Fixed-width components that break on small screens or with large text.
- Separate instances (no component) that diverge with every change.
- Prototyping only the happy path and forgetting error, empty, loading and keyboard.
- Animating layers by inertia when changing screens; long transitions or bounces.
- Designing the fake chrome as if it were real UI or copying third-party screens.

## Checklist

- [ ] Organized file: design system separate from flows; layers and variants
      with semantic names and a usage description.
- [ ] Text/color styles and tokens synchronized with `tokens.md`; light/dark.
- [ ] Components with auto layout (`fill`, `hug`, `wrap`, minimum height), exposed
      properties and state variants; nested instances documented.
- [ ] Bar/navigation modeled once with an active-state variant.
- [ ] Prototype tested on device/mirror: pressed, focus, expand, error,
      subpage with scrim and back.
- [ ] No unwanted animations from layer name matching; transitions and reduced
      motion defined.
- [ ] State matrix and props API written before coding; tokens and
      components reused.
- [ ] Empty/loading/error/permission denied/offline states and large text included in the
      design.
- [ ] System chrome (status bar/indicator) not turned into invented fixed UI.
- [ ] No copying of identity or third-party screens; only principles and
      conventions.

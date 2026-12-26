# Art direction: design with character, not with a template

Goal: make the interface feel like it belongs to **this product**, not to a template
catalog nor to the average of what AIs usually generate. Character comes from
structural decisions (composition, hierarchy, typography, feel), not from
decorating a generic screen.

## Why an interface comes out generic

- The category default is chosen without reading the brief: a grid of identical cards,
  everything centered, hero + features + CTA.
- "AI" palette: indigo/violet in a gradient, dark blue with cyan neon, or cream
  with terracotta for no domain reason.
- Typography by inertia (Inter/SF by default) without deciding contrast or scale.
- Adornments that communicate nothing: glass/blur, gradients, large shadows, animated
  borders, emojis as icons.
- Too many patterns at once: pills, cards, floating tabs, badges, FAB, all
  with the same weight.
- The same composition recipe repeated on every screen.
- Generic promotional copy ("Seamless", "Effortless", "Power up your...") and invented
  data.
- Copying a reference for its silhouette, not for its principle.

## Method: deconstruct, decide, build

1. **Read the brief and the materials.** Product, user, task, domain, brand
   (if one exists), supplied references. Detect the user's real vocabulary.
2. **Write the visual thesis in one sentence.** Combine character + way of working:
   "A field notebook: editorial hierarchy, warm paper, a single bronze accent
   and a brief, dry response to touch." If the sentence could apply to any
   app, it is not a thesis yet.
3. **Choose 3 structural decisions** tied to the domain: primary composition,
   navigation strategy and type system. Color is not a structural decision; it is a
   consequence.
4. **Define the signature.** A recognizable, functional detail that only this product
   has: a treatment for figures, a geometry, a touch gesture, a way of
   grouping lists. It must serve the task, not decorate.
5. **Fix tokens and contracts** (color, type, space, radius, elevation, motion,
   haptics) from `tokens.md` and `tacto.md`, not on the fly.
6. **Build and run the tests** below before shipping.

Do not turn this into an approval phase if the brief is clear: state the thesis
in 3–5 lines and continue. Ask only if a piece of data is missing that would change the result.

## Deconstruct references without copying

When the user supplies a screenshot, an app or a brand:

- Name **which principle** produces its character: editorial alignment, extreme
  scale contrast, controlled density, functional color, restrained motion,
  typography with unusual hierarchy, etc.
- Keep the principle and adapt the form to the current domain; never duplicate
  layout, palette, logos, icons or copy from the reference.
- Write one line: "I take principle Y from reference X; I apply it to this
  product as Z".
- If two references contradict each other, choose one intention, do not mix resources from
  both.

## Identity tests

Before delivering, run these four tests (if one fails, adjust a structural
decision):

1. **Transfer test:** would the same navigation, composition and hierarchy
   work unchanged for another product? If yes, anchor at least one decision to the
   domain, the content or the task.
2. **Brand-free test:** remove the logo and the color. Do the information organization and
   the interaction patterns still have intention? If not, it is a template
   with different skin.
3. **Task test:** does the visual focus help decide, understand or complete
   the primary action? If it only decorates, discard it.
4. **Usage test:** does the visual signature stay legible, accessible and comfortable
   during real use, with one hand, in sunlight and with large text? If not, tone it down.

## Touch and motion signature

Feel is part of the identity, not an extra:

- Define a coherent **physics of your own**: press scale (0.97), exit spring
  and a consistent haptics map across the whole app (`tacto.md`).
- At most one **authored moment** per screen (e.g. a brief editorial
  entrance); the rest of the motion is functional and silent.
- The haptic has a signature: which actions vibrate and how strongly; never on scroll,
  disabled states or keyboard.
- Reduced motion and screen readers keep the character through hierarchy and space, not through
  animation.

## Typography with a decision

- Use the system font for product/utility unless the brand justifies
  a custom family; if you use display, limit it to headings and figures.
- One pair at most (sans + serif or a single family with weight contrast).
- Hierarchy through size, weight and space; not through three weights and four colors.
- Figures with `tabular-nums`, aligned in tables/lists; define the treatment for
  prominent numbers and repeat it.
- Avoid decorative all-caps, arbitrary tracking and 3-line headings in body copy.
- Test with Dynamic Type: the hierarchy must survive without clipping content.

## Color with a reason

- Derive the accent from the domain and the brief; if there is no brand, justify the palette
  in one line. Do not use AI indigo/violet by default.
- Neutrals with a decided temperature (warm, cool, paper, graphite) and a single accent
  (≤10 % of surface).
- Color confirms hierarchy and state; it never creates them on its own.
- Measure AA contrast with `scripts/check-contrast.mjs`; do not estimate.
- A dark theme, if requested, is derived from the same semantic tokens.

## Composition and rhythm

- Prefer one clear decision per screen (editorial list, detail with a strong
  header, summary with a hero figure) instead of stacking uniform cards.
- Use the 12-column grid and whitespace as structure; alternate
  recipes between consecutive screens to give rhythm.
- Lists with hairlines and well-aligned rows before cards with shadows.
- One visual anchor per screen; do not compete with yourself.
- The empty state/form/dashboard inherits the same thesis; it is not an annex.

## Catalog of clichés to avoid (and what to do instead)

| Cliché | Instead |
| --- | --- |
| "AI" indigo/violet gradient | An accent derived from the domain, measured, flat |
| Decorative glassmorphism/blur | Opaque surfaces with a border or a single elevation |
| Grid of identical cards with shadow | Rows with hairlines, sections and space |
| Everything centered, hero + 3 features | Asymmetric editorial composition or a functional list |
| Emoji as an icon | Icons from one family, consistent stroke and size |
| Text gradient / animated borders | Emphasis through size, weight and solid color |
| Sparkline or decorative ring with no data | A chart with real data, unit and source, or nothing |
| Floating tabs/pill nav for fashion | Native Tab Bar if there are 3–5 real sections |
| Too many pills and badges | Labels when they distinguish state or category |
| Generic copy and claims with no evidence | Concrete verbs, verifiable data or silence |
| Animation everywhere | One authored moment; the rest responds to touch |
| Neobrutalism / "retro" look adopted for fashion | The decision the domain asks for, without a costume |

## Anti-generic checklist

- [ ] A visual thesis written in one sentence exists and holds up the screen.
- [ ] At least one structural decision (composition, navigation, type or feel)
      comes from the domain and not from the default.
- [ ] It passes the transfer, brand-free, task and usage tests.
- [ ] There is a recognizable functional signature (and only one).
- [ ] Color has a domain reason and is measured; there is no AI palette.
- [ ] Typography has a decided hierarchy and survives Dynamic Type.
- [ ] No cliché from the table appears without justification; adornments that
      communicate nothing were removed.
- [ ] The feel (press, spring, haptics) is consistent with the identity.
- [ ] No two consecutive screens repeat the same composition recipe.

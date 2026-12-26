# Components and primitives

Minimum inventory and rules. The names are for reference; adapt them to the project
and reuse what already exists. To reduce options, highlight a single focus or
group controls, see [`leyes-ux.md`](leyes-ux.md); to model variants,
properties and instances in the design tool, see
[`diseno-figma-y-handoff.md`](diseno-figma-y-handoff.md). Interaction patterns (Tab Bar, Bottom sheet,
Swipe Cards, Onboarding Carousel and FAB) have their own rules in
[`patrones-interaccion.md`](patrones-interaccion.md).

## Layers

```text
features/**          screens, domain components, hooks
components/ui/**     primitives: Text, Icon, Button, TextField, ListItem...
components/shared/** shared product pieces
domain/**            models and pure rules
data/**              contracts + mock/HTTP adapters
lib/**               tokens, labels, formats, utilities
app/**               router, providers, layout
```

- Accessible primitives first; product components after; local domain at the
  end. Don't create a parallel component if the repo already has the pattern.
- Each primitive exposes `accessibilityLabel`/states when appropriate and `testID`
  when the project uses it.

## Minimum inventory

| Component | Notes |
| --- | --- |
| `Text` | Variants of the type scale; `tabular-nums` for figures |
| `Icon` | Same family, 24 pt, consistent stroke; decorative `aria-hidden` |
| `TactilePressable` | Base with press feedback + haptic (see `tacto.md`) |
| `Button` | Variants: primary, secondary, ghost, destructive |
| `IconButton` | 44/48 area; `hitSlop` if the glyph is smaller |
| `Avatar` | Initials or image; same size in list and detail |
| `FeatureCard` | Icon/image + title + text + action; reuses Button link |
| `Progress` | Determinate if progress is known; indeterminate if not |
| `FAB` | Single primary action; rules in [`patrones-interaccion.md`](patrones-interaccion.md) |
| `TextField` / `TextArea` | Visible label, error, help, states |
| `SearchBar` | Focus, clear, cancel and debounce |
| `DatePicker` / `TimePicker` | Native or consistent sheet; never free text without format |
| `Select` / `Picker` | Native sheet or list with search |
| `Switch` / `Checkbox` / `Radio` | State + label + toggle haptic; whole row tappable |
| `SegmentedControl` / `Chip` | Selection with `selection` haptic; wrap if there are many |
| `Accordion` | Collapsed/expanded, rotating arrow, content that pushes |
| `InlineAlert` | In-context notice: info/success/warning/error with icon + text |
| `ListItem` | 56 pt minimum, leading/trailing, hairline |
| `EmptyState` | What is empty + why + concrete action |
| `ErrorState` | What failed + retry; no fake data |
| `Divider` | 1 px hairline; not a box |
| `Badge` | Textual state, not color alone |
| `Tooltip` | Brief contextual help; not for actions or critical data |
| `Skeleton` | Matches the final layout; reduced motion |
| `Sheet` | Detents, handle, drag, safe area |
| `Dialog` | Critical confirmation only |
| `Snackbar` / `Toast` | ONE visible, 4 s auto-dismiss, announced |
| `TabBar` | 3–5 tabs; icon + label; clear active state |
| `Header` | Title, back, actions; correct insets |

## Rules per component

**Button**

- Variants: `primary` (filled accent, `medium` haptic), `secondary` (surface
  with border, `light`), `ghost` (text/icon only, `light`), `destructive` (danger +
  confirmation, `heavy` on confirm; rare).
- Minimum heights 44 pt iOS / 48 dp Android; horizontal padding 16–20.
- `loading` disables, shows a spinner in place of the icon and keeps the width.
- Label with a concrete verb; no forced uppercase if it isn't the product's style.
- One primary per visible block.

**IconButton**

- Touch area 44/48 even if the icon measures 20–24; `hitSlop` not visible.
- Always `accessibilityLabel` (the icon alone doesn't communicate).
- `light` haptic; pressed state like any control.

**TextField**

- Label **always visible** above (not just a placeholder).
- Minimum height 44/48, inner padding 12–14, radius 8.
- Props: correct `keyboardType`, `inputMode`, `autoComplete`/`textContentType`,
  `returnKeyType`, `autoCapitalize`; `clearButtonMode` if applicable.
- Validation on leaving the field and on submit; error below the field with text +
  icon; announce to the screen reader.
- Visible focus (2–3 px ring); `accessibilityLabel` includes the label.
- On error don't change the height; reserve space if the message can appear.

**Switch / checkbox / radio**

- Full touch area of the row; label on the left.
- The row checkbox is a full target: horizontal/vertical padding of the
  row (min 44/48), not just the little square. The selected state is distinguished by
  fill + icon/indicator, not by color alone.
- Immediate state change + `light` haptic (not `selection` if it's a toggle).
- `accessibilityRole="switch"` / `"checkbox"` and `accessibilityState={{ checked }}`.
- Don't use a switch for actions that require confirmation or later saving without
  saying so (save instantly or show a "saving" state).

**Accordion**

- Header = full touch target with title; `accessibilityRole="button"` (or
  `header` + control) and `accessibilityState={{ expanded }}`; toggles on tap.
- Visual state: arrow/indicator rotates or changes shape without moving its dimensions
  or the layout; hidden content doesn't receive focus and isn't read (`display`/`height`
  animated or controlled mount).
- Expanding pushes the following content; don't use overlays or change the width.
- One open at a time if the domain requires it (accordion) or several independent ones;
  don't mix both behaviors without saying so.
- Contained animation (150–250 ms, `transform`/`clip`/height depending on platform);
  reduced motion → instant change or 120 ms fade. No bounces.
- Content can be text/labels; if it's long, internal scroll only if the
  container bounds it. Never nest accordions without need.

**InlineAlert**

- Notice within the flow (not floating): icon + text + optional action; variants
  `info`, `success`, `warning`, `error` with a semantic role (not color alone) and an
  `accessibilityRole="alert"` when it appears dynamically.
- Tone and text must match: an error icon with an optimistic message is a content
  error. Keep a minimum height so the optional icon doesn't shift the layout.
- System padding and radius; text with AA contrast on the variant's surface
  (measure the pair in light/dark). Don't use a snackbar for a persistent notice
  that must stay on screen.
- Don't stack several `InlineAlert`s in a row: group or summarize; in form
  errors, besides the alert use the corresponding field error.

**FeatureCard**

- Optional icon/illustration + title + brief text + action (often a `Button`
  link or chevron); one primary focus per card.
- Reuse the system Button for the action (not an ad-hoc button); the whole block
  can be tappable only if the entire card navigates; if there's an action inside,
  avoid an ambiguous nested tap.
- Use the system surface/border, with no decorative shadows or nested cards;
  text that doesn't fit is truncated with an alternative or expanded in detail.
- Coherent `accessibilityLabel`/role if the whole card is a button; title as
  header if applicable.

**ListItem**

- Minimum height 56; optional leading (avatar/icon), title, optional subtitle,
  trailing (value/chevron/action).
- The separator hairline is inset to the text, not edge to edge if there's a leading.
- Press state with `light` if it opens navigation; in settings rows the haptic goes
  when changing the value, not on every tap of the container.
- Don't turn rows into cards with a shadow.

**Chip / SegmentedControl**

- Selection with `selection` haptic; selected state by fill/indicator +
  `accessibilityState={{ selected }}`.
- A chip removes a filter with a tap on its X (area 44/48 even if the visible part is smaller).
- SegmentedControl: 2–4 options; if there are more, use a sheet/list.

**Sheet**

- Fixed detents; clear drag and close; visual handle.
- Header: title + close; scrollable content; bottom safe area.
- Blocks the background and prevents the back screen from scrolling.
- `accessibilityViewIsModal` on iOS; on Android focus the first element of the sheet.
- Preferable to a full-screen modal for short tasks.

**Dialog**

- Only for critical or destructive confirmations; not as a form modal.
- Title, brief explanation, cancel action and destructive action.
- Destructive action with `heavy` haptic on confirm and, if possible, an undo alternative.

**Badge**

- Communicates state or category with visible text; never color or shape alone.
- AA contrast in its text; if it's a counter, max. 2 digits or "99+".
- Doesn't replace a title or decorate every row; use it where it distinguishes a real state.
- `accessibilityLabel` that includes the state ("3 unread", "Active").

**Tooltip**

- Only for brief and non-critical contextual help (icon without a visible label, help
  for a control); never for actions, errors or information that is strictly necessary.
- Appears after a long press or a tap on the help icon (not on hover, which doesn't exist
  on touch); dismissed by tapping outside or after ~4 s.
- One Tooltip visible at a time; anchored near the control without covering the content
  it explains; respects RTL and safe area.
- On mobile, if it's 2+ sentences of text or has an action, use Sheet/Dialog instead.
- Announce the content to the screen reader and always keep `accessibilityLabel` on the
  control that triggers it.

**Skeleton**

- Reproduces the real layout (size and rhythm), not a generic block.
- Soft 1.5 s pulse or a left-to-right shimmer sweep (~1.4 s, soft light strip): both
  are load feedback, not decoration; static under reduced motion and no centered
  spinners.
- The shimmer belongs to the loading state: remove it as soon as content arrives,
  animate only `transform`/`opacity`, and run one sweep per skeleton region, not one
  per row.
- Never a logo-draw or branded loader animation that delays the first useful frame;
  the brand belongs in the splash (see `tema-y-sistema.md`), not as a loading gate.

**Snackbar / Toast**

- One at a time; appears over the bottom safe area; ~4 s auto-dismiss (persistent
  errors until dismissed).
- Contains the message and optionally an action ("Undo").
- Announces with `AccessibilityInfo.announceForAccessibility` (iOS/Android) or an
  equivalent live region.
- Don't use it for form errors (those go to the field).

**TabBar**

- 3–5 tabs max; icon + label; active state by text/icon color + indicator.
- `selection` haptic when changing tab; not on re-tapping the selected one.
- Bottom safe area; doesn't float over content without insets.
- Keeps state and scroll of each tab.

**Text**

- Fixed type scale from `tokens.md`; one `Text` component with variants
  (`display`, `title`, `headline`, `body`, `bodySm`, `label`, `caption`) and tone
  (`ink`, `inkSecondary`, `danger`).
- Figures with `tabular-nums`; `allowFontScaling` on; no fixed heights that cut
  large text.
- Don't use decorative `Text` without intent: maximum emphasis is 3 levels per
  screen.

**EmptyState / ErrorState**

- `EmptyState`: what is empty, why/what it's for and a concrete action; not a
  bare "No data". Distinguish "no data" from "no results" (with clearing
  filters/search).
- `ErrorState`: what failed and how to recover + a "Retry" button; keeps what the
  user had already written/loaded; never fill with fake data.
- Optional, restrained illustration/icon; don't compete with the action; the state must
  be accessible with `accessibilityRole="text"`/header and announced if it's dynamic.
- Skeleton during initial load; the empty state is not an eternal spinner.

**SearchBar**

- Focus on tap with the correct keyboard (`inputMode="search"`, `returnKeyType="search"`);
  decorative magnifier icon and clear button with a label.
- Debounce (250–350 ms) and cancel stale requests; don't search on every keystroke.
- "Cancel" when there's focus/query; clear and return focus coherently.
- `keyboardDismissMode` and `keyboardShouldPersistTaps="handled"` on the results
  list; search-in-progress state and an actionable no-results state.

**DatePicker / TimePicker**

- Prefer the native picker (iOS wheel/calendar, Android date/time) or a sheet
  consistent with the system; not a free-text field without format.
- Show the local format and time zone when it matters; validate minimum/maximum date
  and range.
- Change with `selection`/`light` haptic and accessible state; don't close without confirming
  if the flow requires it ("Apply"/"Done").
- In forms, allow clearing if the field is optional and be clear with
  "Today"/"Now".

**Avatar / Progress**

- `Avatar`: initials or image with fallback; same size in list/detail; descriptive
  alt if it's info, decorative if it's ornament.
- `Progress`: determinate only if progress is known; indeterminate with an accessible
  label ("Loading data"); don't use a centered spinner without text if it blocks the
  screen.
- Don't inflate fake progress bars or decorative loading animations.

**Header**

- Respect the platform convention; title, back, actions on the right.
- Status bar insets; don't place actions under the notch.
- Long counts and titles with elegant truncation; accessibility of the back button.

## Mandatory states

Every interactive element: **default, pressed, focus, disabled, loading, error, selected**
(when applicable). Every data: **loading, empty, error, no-results, offline,
permission denied** (as applicable).

## Bans

- Nested cards or a grid of identical cards.
- Border + shadow at the same time; colored side border >1 px.
- Emoji or glyph as an icon; icons from mixed families.
- Spinner in the middle of the content; modal as the first option.
- Text that appears only as a placeholder; labels that disappear when typing.

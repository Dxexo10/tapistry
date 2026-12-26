# Glossary

Canonical names used throughout the skill (they are kept in English to avoid
ambiguity and maintain consistency).

## Visual design

| Canonical term | Meaning in this skill |
| --- | --- |
| **Whitespace** | Active white space that groups, separates and gives breathing room |
| **Hierarchy** | Reading order and emphasis; one primary focus per screen |
| **12-column grid** | 12-column grid with consistent margins and gutter |
| **Contrast** | Tonal difference (WCAG) and hierarchy difference (size/weight/space) |
| **Consistency** | Same tokens, components, touch, motion and copy across the app |
| **Design system** | Tokens + components + documented project rules |
| **Token** | Semantic value (color, space, radius, motion) instead of a loose value |
| **Elevation** | Shadow/border level; border **or** shadow, never both at once |
| **Dynamic Type** | System text scaling; the layout must support it |
| **Reduced motion** | User preference to remove non-essential movement |
| **Handoff** | Passing tokens, components and states from design to code and tests |
| **Prototype** | Navigable model to validate interactions before coding |

## UX laws

| Canonical term | Meaning in this skill |
| --- | --- |
| **Prägnanz** (Gestalt) | The brain simplifies stimuli; design for interpretation with the least effort |
| **Hick** | More options/complexity lengthen the decision; limit and prioritize options |
| **Tesler** | Irreducible complexity moves to the system/defaults, it is not hidden by breaking functionality |
| **Proximity** (Gestalt) | Nearby items are perceived as a group; distance groups and separates |
| **Serial position** | The first and last items in a series are remembered best |
| **Fitts** | The time/error to reach a target depends on its size and distance |
| **Parkinson** | The task expands to fill the available time; shorten steps and waits |
| **Isolation** (Von Restorff) | Highlight the element that differs from the rest; a single focus per screen |
| **Pareto** (80/20) | ~20% of causes generate ~80% of results; prioritize that 20% |
| **Zeigarnik** | Incomplete tasks are remembered and motivate completion |
| **Miller** | Working memory handles ~5–7 chunks; group and chunk |
| **Jakob** | Users prefer the familiar: platform conventions and known patterns |

Details and mobile application in [`leyes-ux.md`](leyes-ux.md).

## Components and patterns

| Canonical term | Meaning in this skill |
| --- | --- |
| **Tab Bar** | Bottom top-level navigation bar, 3–5 tabs |
| **Bottom sheet** | Slide-up bottom panel for short/contextual tasks |
| **Swipe Cards** | Deck of draggable cards to decide one at a time |
| **Onboarding Carousel** | Brief orientation carousel on first use |
| **Floating Action Button (FAB)** | Floating button for a single primary action |
| **Snackbar** | Brief bottom notice with optional action (e.g. Undo) |
| **Toast** | Synonym for Snackbar; non-blocking, auto-dismiss notice |
| **Dialog** | Critical confirmation; it is not a form container |
| **Badge** | Brief status or category label, with text in addition to color |
| **Tooltip** | Brief contextual help; never for actions or critical data |
| **Skeleton** | Placeholder with the shape of the final content during loading |
| **Accordion** | Collapsible section that expands content and pushes what follows |
| **InlineAlert** | Non-floating contextual notice with info/success/warning/error variants |
| **Feature card** | Card with icon/image, title, text and action |
| **List item** | List row with minimum height and separator |

## Touch and motion

| Canonical term | Meaning in this skill |
| --- | --- |
| **Press-in** | State on first contact (90 ms, scale 0.97, opacity 0.92) |
| **Press-out** | Release/cancel; return with spring |
| **Press state** | Combined pressed/pressed-out set of a control |
| **Haptic feedback** | Discreet vibration according to the map in `tacto.md` |
| **Selection haptic** | Haptic for tab, chip, segment or picker |
| **Spring** | Physical animation for releasing controls and sheets |
| **Moment** | A single authored movement gesture per screen at most |

## Accessibility and platform

| Canonical term | Meaning in this skill |
| --- | --- |
| **Touch target** | Real touch area: ≥44 pt iOS / ≥48 dp Android |
| **Hit slop** | Invisible enlargement of the touch area on small icons |
| **Safe area** | Area free of notch, home indicator and system bars |
| **Insets** | Margins that compensate for the bars/system (useSafeAreaInsets) |
| **VoiceOver / TalkBack** | Screen readers for iOS and Android |
| **RTL** | Right-to-left direction (Arabic, Hebrew) |
| **Edge-to-edge** | Content under the system bars on modern Android |

## Writing in this repo

- **Tab Bar** (two words, capitalized) · **Bottom sheet** (lowercase "sheet") ·
  **Swipe Cards** · **Onboarding Carousel** · **Floating Action Button (FAB)**.
- In prose: **press state**, **haptic feedback**, **reduced motion**, **safe area**.
- Do not use "bottom-sheet", "tabbar", "swipe card" in singular when naming the
  pattern; keep the table above as the reference.
- The body is written in English, but **file names, folders, and preset names stay
  in Spanish** (`tacto.md`, `papel-calido`, …) as stable paths across releases;
  they are identifiers, not prose, and are never translated.

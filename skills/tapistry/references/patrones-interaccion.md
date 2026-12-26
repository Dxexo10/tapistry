# Mobile interaction patterns

Rules specific to touch, gesture, motion and accessibility for five patterns
that appear in almost every mobile app. They build on `tokens.md` and `tacto.md`.

| Pattern | What it's for | Key gesture | Key haptic | Accessible alternative |
| --- | --- | --- | --- | --- |
| Tab Bar | Top-level navigation | Tap | `selection` on change | Tabs with label/state |
| Bottom sheet | Short, contextual task | Drag + tap | None continuous; `light` on drop | Close button |
| Swipe Cards | Decide one by one over a deck | Horizontal pan | `medium` on decision | Accept/reject buttons |
| Onboarding Carousel | Brief orientation on first use | Page swipe | `selection` per page | Next/back buttons |
| Floating Action Button | Single primary action of the screen | Tap (or expand) | `medium` | Button with label |

---

## 01. Tab Bar

**Purpose:** main navigation between 3–5 top-level sections. It's not
an action bar or a settings menu.

### Anatomy

- 3–5 tabs. Each tab: 24 icon + short label (always visible, not only the active one).
- Height with bottom safe area; the touch area fills the full height of the bar.
- Active state: text/icon color + indicator or weight; inactive in `inkSecondary`.
- Optional count Badge, text not color alone; max. 2 digits or "99+".
- Background: system surface; no heavy shadow; thin separator or elevation
  0. On iOS it can be translucent/material if the project uses it.

### Interaction and touch

- Tap changes tab immediately (no wait animation).
- `selection` haptic **only** when changing section; re-tapping the active tab doesn't vibrate.
- Re-tapping the active tab: optionally scrolls its list to top (standard
  pattern); doesn't trigger a haptic.
- 90 ms press state via `TactilePressable`/equivalent; no ripple on iOS.
- Long press: only if there's a known action (e.g. quick menu); never by default.

### Motion

- Tab change: instant or the platform's native transition; don't use heavy custom
  slides.
- Active indicator: opacity/color change 150 ms; no bounce animations.
- Hiding the bar on scroll only in deep content (iOS), never at the root
  level; if it hides, it comes back on scroll up. Reduced motion: no parallax.

### Platform and accessibility

- iOS: bottom tab bar, respects safe area and swipe-back within each tab.
- Android: Material 3 `NavigationBar`, edge-to-edge with correct insets.
- `tab` role, `tablist` container if applicable, `accessibilityState={{ selected }}`;
  label with the section name.
- Active/inactive contrast ≥4.5:1 for the label; icon ≥3:1.
- State and scroll of each tab are preserved when switching.

### Avoid

- More than 5 tabs; tabs with icons without labels; a primary action as a tab.
- No active indicator; haptic on every tap; bar covering content without inset.
- Re-creating the whole navigator on tab change.

---

## 02. Bottom sheet

**Purpose:** short, contextual and optional task from the current screen (filters,
selector, quick detail, light confirmation). It's not the first option for
long forms or deep navigation.

### Anatomy

- Backdrop with scrim (≤30% opacity) that blocks background interaction.
- Visible handle + header with title and accessible close button.
- Detents: e.g. `40%` and `90%`, or a fixed height; no more than two per sheet.
- Its own scrollable content; optional footer with primary action and safe area.
- Top radii 12–16; shadow/elevation only on the sheet, not on its children.

### Gestures and touch

- Drag from the handle/header (or the whole surface if there's no conflicting
  scroll); close with velocity (fling) or when crossing the threshold; return with spring
  `{ damping: 20, stiffness: 260, mass: 0.8 }`.
- Tap on the backdrop closes, unless the sheet is running a critical action in progress
  (then disable closing or ask for confirmation).
- Close button and system gesture are **always** an alternative to dragging.
- Haptics: none continuous during the drag; optional `light` when settling on
  a detent; `medium` if it contains confirmation of a primary action.
- Reduced motion: appears/disappears with a 120 ms fade or instantly, no spring.

### Keyboard and states

- If there are inputs: the sheet rises with the keyboard
  (`KeyboardAvoidingView`/insets) without covering the field; the content scrolls.
- Loading with skeleton; error with retry; empty with a message and action.
- One active sheet only; never a sheet over a sheet.

### Accessibility

- `accessibilityViewIsModal` (iOS) / initial focus on the title or first control;
  focus trap inside; `Escape` closes; on close it returns focus to the trigger.
- Close button with `accessibilityLabel="Close"`; title as `header`.
- The drag gesture has an alternative (button/back); announces open/close.
- Targets 44/48; bottom safe area; contrast measured against the backdrop.

### Platform

- iOS: native detents or a sheet library; grabber and swipe-to-dismiss.
- Android: Material 3 bottom sheet; edge-to-edge insets; back closes the sheet.
- Avoid rebuilding the sheet on every render; keep its state stable.

### Avoid

- Nested sheets; sheet without header/close; drag as the only way out.
- Long forms that belong to a screen; infinite scroll inside the sheet.
- Keyboard covering the field; gaps that ignore the safe area.

---

## 03. Swipe Cards

**Purpose:** decide or classify items one by one over a deck (evaluate
options, triage, recommendations). Not for dense lists: those use a virtualized
list.

### Anatomy

- Visible deck of 2–3 cards (the next one peeks at the edge) + draggable top
  card.
- Alternate action row (reject / accept) always visible.
- Optional: progress counter ("2 of 8") and "Undo" after a decision.
- Each card: clear content with one focus; no internal scroll except justified cases.

### Gestures and motion

- `Pan` gesture on the top card with `GestureDetector`.
- Dominant horizontal axis; if the content has vertical scroll, let scroll win
  when the drag is clearly vertical (axis lock).
- Rotation derived from horizontal displacement, bounded to ±12°; interpolation
  with `useAnimatedStyle` on the UI thread.
- Decision threshold: ~30–35% of the width **or** fling velocity above the threshold;
  when triggered, throw the card out with spring/timing; if not, return with spring
  (`damping 18, stiffness 320, mass 0.7`).
- Haptics: `medium` when crossing the decision (or `light` if the flow is very fast);
  `light` on undo. None per pixel dragged.
- Reduced motion: no rotation or wide throw; short fade/slide transition
  and a button decision.

### States and performance

- After deciding: the card leaves the deck, the next one enters; if the deck empties,
  an empty state with an action ("Restart" or go back).
- Only the top card animates; the others static; optimized images.
- Don't re-render the whole deck on every frame; shared values for x/rotation.

### Accessibility (critical)

- The accept/reject buttons are the main path for screen readers; the swipe is a
  shortcut, not the only interaction (WCAG 2.5.7).
- Announce the card change and the position ("Card 2 of 8, [title]").
- Each action with `accessibilityRole="button"` and a label that includes the object.
- Focus after deciding: to the next button/card; don't lose focus into nothing.
- Button areas 44/48 even if the icons are smaller.

### Avoid

- Gesture show as the only control; no undo after destructive decisions.
- Threshold too sensitive or rotation on the JS thread.
- Cards with internal scroll that compete with the gesture; no final empty state.
- Animating shadows/blur on the cards; re-rendering the deck on every frame.

---

## 04. Onboarding Carousel

**Purpose:** orient on first use with 2–3 ideas; it's not a marketing wall.
It must be brief, optional and lead naturally to the first task.

### Anatomy

- 2–3 pages (3 max recommended); each one: short headline, one supporting sentence
  and a simple or native illustration/visual.
- Discreet page indicators (dots): 8–10 pt, active with color/width; they are not
  the only progress indicator.
- Primary action: "Next" and "Get started" on the last one; "Skip" always visible
  while it's not the last page.
- No permission is requested on open; it's requested in context with a brief explanation.

### Interaction and motion

- Horizontal pager with snap; simple swipe; the buttons update the state.
- `selection` haptic on page change; `medium` on the final action (Get started).
- Dots with width/opacity change 150 ms; no autoplay.
- Optional light parallax (≤16 px) and disabled with reduced motion.
- Reduced motion: 120 ms fade transition; no parallax or scale.
- Persist "onboarding completed" and never show it again (except on session reset).

### Accessibility

- Each page is an accessible group; announce "Step 2 of 3" on change.
- Buttons are the alternative to swipe; targets 44/48; clear labels.
- Decorative dots out of the reading order (`importantForAccessibility="no"`/
  `accessibilityElementsHidden`).
- Dynamic Type: text doesn't get cut; no fixed heights; the visual adapts.
- Measured contrast; skip doesn't compete visually with the primary CTA.

### Avoid

- Autoplay or continuous motion; more than 3–4 slides; no "Skip".
- Swipe as the only way to advance; re-showing after completion.
- Made-up promises, figures or testimonials; fake app screenshots.
- Asking for permissions or login before explaining their value.

---

## 05. Floating Action Button (FAB)

**Purpose:** a single primary action of the screen (usually "Create").
Not for filters, settings or secondary actions.

### Anatomy

- One FAB per screen. 56 dp container; 24 icon centered; extended version
  with a label when the action isn't obvious.
- Position: bottom-right corner, above the Tab Bar/safe area and with a
  16–24 margin; never overlapping a primary button on the same screen.
- Background with accent (single accent; doesn't compete with another FAB or with the header).
- If it expands a speed dial: 2–4 actions max, labeled, with an optional scrim
  and closing by tapping outside/Escape.

### Interaction and touch

- Tap: 90 ms press feedback (scale 0.97/opacity 0.92) + `medium` haptic (it's the
  primary action of the screen).
- Expand/collapse: icon crossfades or rotates 45° in 150 ms; children enter with
  30–50 ms stagger; `selection` haptic when a child is selected, not on open.
- Loading state: spinner in place of the icon, stable size, disabled while
  processing; result haptic at the end.
- Disabled: opacity 0.4, no press state or haptic.

### Motion and platform

- Enter/exit: scale 0.9→1 + 150 ms fade, no bounce; never animate the shadow.
- Hiding on scroll down and showing on scroll up is optional and only if it doesn't
  get in the way; reduced motion → simple fade.
- Android: Material 3 FAB (primary container) with edge-to-edge insets.
- iOS: it's not a mandatory HIG pattern; use it if the product needs it, with the
  same hierarchy and respecting the safe area.
- Reposition it above snackbars and the keyboard bar if they appear.

### Accessibility

- `accessibilityRole="button"` + `accessibilityLabel` with the concrete action
  ("Create project"), even if it's icon only.
- If it's a speed dial: `accessibilityState={{ expanded }}` on the trigger; each child
  with a label; logical focus order; `Escape` closes and returns focus to the FAB.
- Target ≥56 dp; icon/background contrast ≥3:1 (text ≥4.5:1).
- The FAB is not the only way to reach the action: the flow must also exist
  on the screen/empty state.

### Avoid

- More than one FAB per screen; FAB duplicating a visible primary button.
- FAB covering the Tab Bar, the last item of a list or a snackbar.
- Icon without an accessible label; speed dial with many options or submenus.
- Opening a modal directly from the FAB without a clear transition; no feedback on press.

---

## Common checklist for the five patterns

- [ ] Correct purpose: navigation (Tab Bar), contextual task (sheet), decision
      (Swipe Cards), orientation (Carousel), primary action (FAB).
- [ ] Immediate press feedback; haptic per the map; nothing on scroll/disabled.
- [ ] Gesture with a button/menu alternative and accessible close (Escape/back).
- [ ] Safe areas, keyboard and large text verified.
- [ ] Reduced motion implemented; no decorative animation.
- [ ] Roles, labels, states and focus announced to screen readers.
- [ ] Focus returned to the trigger when closing overlays.
- [ ] Performance: transform/opacity only, UI thread, no re-render per frame.
- [ ] Empty, error and loading states where applicable.

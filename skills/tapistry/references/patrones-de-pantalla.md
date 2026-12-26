# Mobile screen patterns

Rules per pattern. Concrete values (debounce, page size, virtualization
threshold) are defaults adjustable to the project. Apply the decisions on
options, grouping and progress from [`leyes-ux.md`](leyes-ux.md).

## List

- Virtualized list (FlashList/SectionList); never `ScrollView` for long lists.
- Rows of at least 56 pt; separator with a 1 px hairline; no cards with shadow.
- Fixed or sticky header; optional search and filters.
- **Filters:** in a sheet or as removable chips; state in navigation/local state.
  Search with 250–300 ms debounce.
- **Pagination:** infinite scroll with a threshold (~50 % of the list) or explicit
  pagination; keep the position when returning.
- **Pull-to-refresh** with native indicator; no haptic.
- Distinguish **"no data"** (initial empty) from **"no filter results"**; both
  with a message and a recovery action.
- Press feedback on the row if it navigates; `light` haptic.
- Swipe only for secondary actions; accessible alternative in a menu.
- Counters/titles with truncation; skeleton with the shape of the rows.

## Detail

- Header with back and actions (overflow if >2); title truncated elegantly.
- Sections with clear headings; don't put everything in one card.
- Opens as a push in the stack (with a real url/route if there is a deep link); not in a drawer.
- If there is a primary action, fixed bottom bar with safe area; content
  scrolls underneath without being covered.
- Preserve scroll when returning to the list; invalidate only what is necessary after mutations.
- Loading state with skeleton; error with retry; permission denied with explanation.

## Form

- Stack: React Hook Form + Zod (or project equivalents).
- Visible label above the field; placeholder only as an example, not as a label.
- Keyboard: `KeyboardAvoidingView`/`automaticallyAdjustKeyboardInsets`; correct
  `inputMode`, `autoComplete`, `textContentType`, `returnKeyType`; focus jumps to
  the next field.
- Validation on leaving the field and on submit; accessible error summary at the start
  if there are several.
- Errors mapped to their field (server included); text + icon, not just border.
- Submit button: full width on mobile, stable loading, disabled if there are no changes
  or while submitting.
- **Unsaved changes protection** on going back (confirmation).
- After submitting: navigate or show success with `notificationAsync(Success)`; don't close
  without visible confirmation.
- For a long form: split into short steps or sections; save progress if applicable.
- Closing the keyboard: tap outside without blocking scroll; don't lose data.

## Mobile dashboard

- One highlighted KPI + at most 4 data points in a 2-column grid; a single source per
  number (same pure function for list, chart and export).
- Simple charts (bars, short line, ring); axes with unit and readable label;
  accessible summary + alternative table.
- Don't stack cards; use dividers and hierarchy.
- Dashboard empty state with an action to create data.

## Onboarding and permissions

- At most 3 steps; each with one idea; can be skipped.
- Don't ask for permissions on open: ask for them in context when they are used, with a brief
  explanation.
- No fake data or invented numbers.
- Clear CTAs: "Get started", "Skip" (only if it doesn't break the task).

## Settings

- List grouped into sections with headings; thin separators; no cards.
- Toggle with immediate effect + `light` haptic; if it requires saving, say so.
- Destructive actions at the end, separated, in danger color and with confirmation.
- Row values on the right; chevron if it navigates.
- Open sub-screens in the stack; no drawers.

## Search

- Dedicated search screen or bar; automatic focus with keyboard open.
- 250–300 ms debounce; show results by category if applicable.
- Recent searches as chips; clear button; "no results" state with a suggestion.
- Don't dismiss the screen when tapping a result: navigate and keep the query when returning.

## Sheets and modals

- Sheet for short/optional tasks (filters, picker, quick detail).
- Full-screen modal only if it has its own route or a deep flow.
- No modal as the first option for a simple form.
- The sheet has a title, close, safe area and drag; don't nest sheets.

## Data states

| State | Pattern |
| --- | --- |
| Loading | Skeleton with real shape; no centered spinner |
| Initial empty | Understated icon, message, CTA to create |
| No results | Filter message + "Clear filters" |
| Error | Clear message + "Retry"; preserve data if refreshing |
| Permission denied | Explain what is missing and how to get it; no fake button |
| Offline | Discreet banner + cached data; retry on return |
| Success | Brief visual feedback + `Success` haptic; no toast if obvious |

## Pattern checklist

- [ ] Primary task reachable with one hand and with a clear focus.
- [ ] All states exist and are announced accessibly.
- [ ] Press feedback and haptics per `tacto.md`.
- [ ] Long scroll virtualized; position preserved when returning.
- [ ] Safe areas and keyboard handled.
- [ ] Large text and reduced motion verified.

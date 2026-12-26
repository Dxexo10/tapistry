# Lists and collections

The list is the most common screen in a mobile app. It must scroll at 60/120 fps,
keep its position, allow actions without hidden gestures and always say what
is happening. The performance foundation is in [`rendimiento.md`](rendimiento.md).

## Base list

- `FlashList` (recommended) or `FlatList`/`SectionList` if the project already uses them;
  **never** `ScrollView` for long collections.
- Stable `keyExtractor` with the real id; realistic `estimatedItemSize`; `getItemType`
  if there are row variants; memoized `renderItem` and no new closures per render.
- Row ≥56 pt with `ListItem` (`componentes.md`); inset divider; optional
  leading/trailing; truncated title with an accessible alternative.
- State: `loading` → skeleton with the shape of the rows; `empty` (no data) and
  `no-results` (no results after filtering) are distinct states with distinct
  actions; `error` with retry; `offline` with a discreet banner; background refresh
  without blocking the list.
- Native `RefreshControl` (`refreshControl`/`onRefresh`) with the system spinner;
  don't invent a homemade pull-to-refresh.
- Cursor pagination (`useInfiniteQuery` or equivalent) and scroll threshold;
  show a footer loader and page error, don't erase what is already loaded.
- Restore the scroll position when returning from detail and between tabs; don't lose it
  when refreshing or when changing filters unintentionally.

## Sections and headers

- `SectionList`/`FlashList` with sticky headers if the domain calls for it;
  header outside the `renderItem` that re-renders.
- Alphabetical index/jump list only when the list is long and the order is clear;
  alternative with search.
- Accessible section headers (`accessibilityRole="header"`), not decorative.

## Row actions and swipe

- Swipe actions only for secondary actions (pin/archive/delete); the primary action
  lives in the row or detail.
- Threshold ~1/3 of the width or velocity; `Light` haptic on opening and the action's
  on confirming (destructive with confirmation/`Undo`).
- Swipe button/action with an accessible alternative (menu, button in detail or
  `accessibilityActions`); never gestures as the only control.
- Don't stack swipe + long-press + tap with ambiguous meanings; document the
  hierarchy in the component.
- Destructive action: confirmation or snackbar with "Undo"; don't delete on the first
  gesture without recovery.

## Reordering and multiple selection

- Reorder with drag & drop: visible handle, `Light` when lifting and `Medium` when
  dropping, contained animation; accessible alternative (move up/down in a menu).
- Don't combine reorder with swipe actions on the same row unless the design is proven.
- **Multiple selection:** explicit edit mode or long-press with clear feedback;
  checkbox/selection indicator with `accessibilityState.selected`, action bar
  with a count ("3 selected"), cancel and "Select all".
- When leaving selection mode, clear the selection and don't apply hidden actions.
- The bulk action bar respects the safe area and doesn't cover the snackbar; see
  [`overlays.md`](overlays.md).

## Search, filters and order

- Search with focus, clear button, cancel and debounce; `keyboardDismissMode`.
- Active filters visible as removable chips with an accessible `X` (44/48); button
  "Clear filters" and empty state with an action.
- Search empty state: explain what to search for or how to clear, not a bare
  "No results".
- Keep search/filters when returning from detail or switching tab if the user
  expects it; if they reset, say so.
- Clear default order (date, name) and accessible order control; don't
  rely on icons without a label.

## Testing and checklist

- [ ] Virtualized list, stable `keyExtractor`, memoized rows.
- [ ] Skeleton with real shape, empty/no-results/error/offline distinct and with an action.
- [ ] Native pull-to-refresh, cursor pagination and without losing what is loaded.
- [ ] Swipe actions with threshold, accessible alternative and undo/confirmation.
- [ ] Reordering and multi-select with accessible states and action bar.
- [ ] Search with debounce, removable filters and a useful no-results state.
- [ ] Scroll position restored on return; tested with a long list and fast scroll
      on a real device.
- [ ] Row actions exposed with `accessibilityActions` when the gesture is
      complex.
